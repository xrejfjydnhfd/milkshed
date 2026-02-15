import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';
import { usePushNotifications } from './usePushNotifications';

// Extended order interface for delivery app
export interface DeliveryOrder {
  id: string;
  order_number: string;
  customer_id: string;
  seller_id: string | null;
  delivery_partner_id: string | null;
  status: 'pending' | 'accepted' | 'preparing' | 'ready' | 'assigned' | 'picked' | 'delivering' | 'arrived' | 'delivered' | 'cancelled' | 'failed';
  total_amount: number;
  delivery_charge: number;
  payment_mode: 'online' | 'cod';
  payment_status: 'pending' | 'paid' | 'failed';
  delivery_address: string;
  delivery_phone: string | null;
  delivery_notes: string | null;
  delivery_otp: string | null;
  time_slot: string | null;
  delivered_at: string | null;
  created_at: string;
  updated_at: string;
  // Extended customer details
  customer_name?: string;
  customer_phone?: string;
  customer_alternate_phone?: string;
  customer_email?: string;
  // Parsed address details
  address_details?: AddressDetails;
  // Order items
  items?: DeliveryOrderItem[];
  // Seller info
  seller_name?: string;
  seller_phone?: string;
  seller_address?: string;
  // Subscription info
  is_subscription?: boolean;
  subscription_type?: string;
  // Order type
  order_type?: 'one-time' | 'subscription';
  delivery_date?: string;
  // Is new flag for visual indicator
  isNew?: boolean;
}

export interface AddressDetails {
  house_flat: string;
  street_locality: string;
  landmark: string;
  area_zone: string;
  pincode: string;
  full_address: string;
  lat?: number;
  lng?: number;
}

export interface DeliveryOrderItem {
  id: string;
  product_name: string;
  quantity: number;
  price: number;
}

// Play notification sound
const playNotificationSound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Alert sound pattern - 3 beeps
    const now = audioContext.currentTime;
    oscillator.frequency.setValueAtTime(880, now);
    oscillator.frequency.setValueAtTime(1100, now + 0.15);
    oscillator.frequency.setValueAtTime(880, now + 0.30);
    
    oscillator.type = 'sine';
    gainNode.gain.value = 0.4;
    
    oscillator.start(now);
    oscillator.stop(now + 0.45);
    
    setTimeout(() => audioContext.close(), 500);
  } catch (e) {
    console.log('Audio not supported');
  }
};

export const useDeliveryOrders = () => {
  const [orders, setOrders] = useState<DeliveryOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [newOrderAlert, setNewOrderAlert] = useState(false);
  const [newOrderIds, setNewOrderIds] = useState<string[]>([]);
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const { notifyNewDeliveryTask } = usePushNotifications();
  const seenOrderIds = useRef<Set<string>>(new Set());

  // Parse address string into structured details
  const parseAddress = (address: string): AddressDetails => {
    const parts = address.split(',').map(p => p.trim());
    return {
      house_flat: parts[0] || '',
      street_locality: parts[1] || '',
      landmark: parts[2] || '',
      area_zone: parts[3] || '',
      pincode: parts[parts.length - 1]?.match(/\d{6}/)?.[0] || '',
      full_address: address,
    };
  };

  // Mark order as seen (removes NEW badge)
  const markOrderAsSeen = useCallback((orderId: string) => {
    seenOrderIds.current.add(orderId);
    setNewOrderIds(prev => prev.filter(id => id !== orderId));
    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, isNew: false } : o
    ));
  }, []);

  // Fetch orders assigned to this delivery partner
  const fetchOrders = useCallback(async () => {
    if (!user) return;

    setLoading(true);
    
    try {
      const { data: ordersData, error } = await supabase
        .from('orders')
        .select('*')
        .eq('delivery_partner_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Fetch order items for each order
      const ordersWithDetails = await Promise.all(
        (ordersData || []).map(async (order) => {
          const { data: items } = await supabase
            .from('order_items')
            .select('*')
            .eq('order_id', order.id);

          // Get customer profile if available
          const { data: customerProfile } = await supabase
            .from('profiles')
            .select('name, phone')
            .eq('user_id', order.customer_id)
            .single();

          // Get seller info if available
          let sellerInfo = null;
          if (order.seller_id) {
            const { data } = await supabase
              .from('sellers')
              .select('business_name, phone, address')
              .eq('id', order.seller_id)
              .single();
            sellerInfo = data;
          }

          return {
            ...order,
            items: items || [],
            customer_name: customerProfile?.name || 'Customer',
            customer_phone: order.delivery_phone || customerProfile?.phone,
            address_details: parseAddress(order.delivery_address),
            seller_name: sellerInfo?.business_name || 'Fresh Dairy',
            seller_phone: sellerInfo?.phone,
            seller_address: sellerInfo?.address,
          } as DeliveryOrder;
        })
      );

      setOrders(ordersWithDetails);
    } catch (error) {
      console.error('Error fetching delivery orders:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;

    fetchOrders();

    // Subscribe to real-time order updates for assigned orders
    const channel = supabase
      .channel('delivery-orders')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'orders',
        },
        async (payload) => {
          const newOrder = payload.new as any;
          // Check if this order is assigned to current delivery partner
          if (newOrder.delivery_partner_id === user.id) {
            // Play sound alert for new order
            playNotificationSound();
            setNewOrderAlert(true);
            setNewOrderIds(prev => [...prev, newOrder.id]);
            setTimeout(() => setNewOrderAlert(false), 8000);
            
            // Show toast notification with payment info
            const paymentInfo = newOrder.payment_mode === 'cod' 
              ? `💵 COD - ₹${newOrder.total_amount}` 
              : '✅ Paid Online';
            
            toast({
              title: '🆕 NEW ORDER ASSIGNED!',
              description: `Order #${newOrder.order_number} • ${paymentInfo}`,
            });
            
            // Send push notification
            notifyNewDeliveryTask(newOrder.order_number, 'Customer');
            
            fetchOrders();
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'orders',
        },
        async (payload) => {
          const updatedOrder = payload.new as any;
          const oldOrder = payload.old as any;
          
          // If newly assigned to this partner
          if (updatedOrder.delivery_partner_id === user.id && 
              oldOrder?.delivery_partner_id !== user.id) {
            // New assignment - play sound and show alert
            playNotificationSound();
            setNewOrderAlert(true);
            setNewOrderIds(prev => [...prev, updatedOrder.id]);
            setTimeout(() => setNewOrderAlert(false), 8000);
            
            const paymentInfo = updatedOrder.payment_mode === 'cod' 
              ? `💵 COD - ₹${updatedOrder.total_amount}` 
              : '✅ Paid Online';
            
            toast({
              title: '🆕 NEW ORDER ASSIGNED!',
              description: `Order #${updatedOrder.order_number} • ${paymentInfo}`,
            });
            
            // Send push notification
            notifyNewDeliveryTask(updatedOrder.order_number, 'Customer');
            
            fetchOrders();
          } else if (updatedOrder.delivery_partner_id === user.id) {
            // Update existing order in state
            setOrders(prev => prev.map(o => 
              o.id === updatedOrder.id ? { ...o, ...updatedOrder } : o
            ));
          } else if (oldOrder?.delivery_partner_id === user.id && 
                     updatedOrder.delivery_partner_id !== user.id) {
            // Order was unassigned from this partner
            toast({
              title: '⚠️ Order Reassigned',
              description: `Order #${updatedOrder.order_number} has been reassigned`,
              variant: 'destructive',
            });
            setOrders(prev => prev.filter(o => o.id !== updatedOrder.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, fetchOrders, toast, notifyNewDeliveryTask]);

  // Update order status with real-time sync
  const updateOrderStatus = async (
    orderId: string, 
    status: DeliveryOrder['status'],
    additionalData?: Partial<DeliveryOrder>
  ) => {
    try {
      const updateData: any = { 
        status,
        updated_at: new Date().toISOString(),
        ...additionalData,
      };

      if (status === 'delivered') {
        updateData.delivered_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from('orders')
        .update(updateData)
        .eq('id', orderId);

      if (error) throw error;

      // Update local state
      setOrders(prev => prev.map(o => 
        o.id === orderId ? { ...o, ...updateData } : o
      ));

      // Show toast notification
      const statusMessages: Record<string, string> = {
        picked: 'Order picked up from seller',
        delivering: 'On the way to customer',
        arrived: 'Arrived at customer location',
        delivered: 'Order delivered successfully!',
        failed: 'Delivery marked as failed',
        cancelled: 'Order has been cancelled',
      };

      toast({
        title: 'Status Updated',
        description: statusMessages[status] || `Status updated to ${status}`,
      });

      return { success: true };
    } catch (error) {
      console.error('Error updating order status:', error);
      toast({
        title: 'Error',
        description: 'Failed to update status',
        variant: 'destructive',
      });
      return { success: false, error };
    }
  };

  // Verify delivery OTP
  const verifyDeliveryOTP = async (orderId: string, otp: string): Promise<boolean> => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return false;

    // For demo, accept '1234' or match stored OTP
    if (otp === '1234' || otp === order.delivery_otp) {
      return true;
    }
    return false;
  };

  // Get orders by status
  const getOrdersByStatus = (statuses: DeliveryOrder['status'][]) => {
    return orders.filter(o => statuses.includes(o.status));
  };

  // Get today's orders
  const getTodayOrders = () => {
    const today = new Date().toISOString().split('T')[0];
    return orders.filter(o => o.created_at.startsWith(today));
  };

  // Get pending orders (not yet delivered/cancelled/failed)
  const getPendingOrders = () => {
    return orders.filter(o => 
      !['delivered', 'cancelled', 'failed'].includes(o.status)
    );
  };

  // Get completed orders
  const getCompletedOrders = () => {
    return orders.filter(o => o.status === 'delivered');
  };

  // Get COD amount to collect
  const getCODAmount = () => {
    return orders
      .filter(o => o.payment_mode === 'cod' && o.payment_status !== 'paid' && o.status !== 'delivered')
      .reduce((sum, o) => sum + o.total_amount, 0);
  };

  // Get total earnings for today
  const getTodayEarnings = () => {
    const today = new Date().toISOString().split('T')[0];
    return orders
      .filter(o => o.status === 'delivered' && o.delivered_at?.startsWith(today))
      .length * 25; // ₹25 per delivery
  };

  return {
    orders,
    loading,
    newOrderAlert,
    newOrderIds,
    updateOrderStatus,
    verifyDeliveryOTP,
    getOrdersByStatus,
    getTodayOrders,
    getPendingOrders,
    getCompletedOrders,
    getCODAmount,
    getTodayEarnings,
    markOrderAsSeen,
    refetch: fetchOrders,
  };
};
