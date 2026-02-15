import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

interface Order {
  id: string;
  order_number: string;
  customer_id: string;
  seller_id: string | null;
  delivery_partner_id: string | null;
  status: string;
  total_amount: number;
  delivery_charge: number;
  payment_mode: string;
  payment_status: string;
  delivery_address: string;
  delivery_phone: string | null;
  delivery_notes: string | null;
  delivery_otp: string | null;
  time_slot: string | null;
  delivered_at: string | null;
  created_at: string;
  updated_at: string;
  customer_name?: string;
  customer_phone?: string;
  items?: OrderItem[];
  distance_km?: number;
}

interface OrderItem {
  id: string;
  product_name: string;
  quantity: number;
  price: number;
}

export const useLocationBasedOrders = (deliveryPartnerCity: string = 'Siwan') => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    pending: 0,
    completed: 0,
    cancelled: 0,
    todayEarnings: 0,
    totalCOD: 0,
    subscriptionOrders: 0
  });
  const { user, profile } = useAuth();

  useEffect(() => {
    if (!user) return;
    
    fetchOrders();
    
    // Real-time subscription
    const channel = supabase
      .channel('delivery-orders')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            // New order - check if it's in the delivery partner's area
            const newOrder = payload.new as Order;
            if (isInDeliveryArea(newOrder.delivery_address, deliveryPartnerCity)) {
              setOrders(prev => [newOrder, ...prev]);
              // Play notification sound
              playNotificationSound();
            }
          } else if (payload.eventType === 'UPDATE') {
            setOrders(prev => prev.map(o => o.id === payload.new.id ? payload.new as Order : o));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, deliveryPartnerCity]);

  const isInDeliveryArea = (address: string, city: string): boolean => {
    // Simple check - in production, use geocoding API
    return address.toLowerCase().includes(city.toLowerCase());
  };

  const playNotificationSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.2);
    } catch (e) {
      console.log('Audio not available');
    }
  };

  const fetchOrders = async () => {
    if (!user) return;
    setLoading(true);
    
    try {
      // Fetch orders assigned to this delivery partner OR orders in their area
      const { data: assignedOrders, error: assignedError } = await supabase
        .from('orders')
        .select('*')
        .eq('delivery_partner_id', user.id)
        .order('created_at', { ascending: false });

      // Also fetch unassigned orders in the area
      const { data: unassignedOrders, error: unassignedError } = await supabase
        .from('orders')
        .select('*')
        .is('delivery_partner_id', null)
        .in('status', ['confirmed', 'pending'])
        .order('created_at', { ascending: false });

      if (assignedError) throw assignedError;
      
      // Filter unassigned orders by delivery area
      const filteredUnassigned = (unassignedOrders || []).filter(order => 
        isInDeliveryArea(order.delivery_address, deliveryPartnerCity)
      );
      
      // Combine and deduplicate
      const allOrders = [...(assignedOrders || []), ...filteredUnassigned];
      const uniqueOrders = allOrders.filter((order, index, self) =>
        index === self.findIndex((o) => o.id === order.id)
      );

      // Fetch customer details and items for each order
      const ordersWithDetails = await Promise.all(
        uniqueOrders.map(async (order) => {
          // Get customer profile
          const { data: customerProfile } = await supabase
            .from('profiles')
            .select('name, phone')
            .eq('user_id', order.customer_id)
            .single();
          
          // Get order items
          const { data: items } = await supabase
            .from('order_items')
            .select('*')
            .eq('order_id', order.id);
          
          return {
            ...order,
            customer_name: customerProfile?.name || 'Customer',
            customer_phone: customerProfile?.phone || order.delivery_phone,
            items: items || []
          };
        })
      );

      setOrders(ordersWithDetails);
      
      // Calculate stats
      const today = new Date().toDateString();
      const todayOrders = ordersWithDetails.filter(o => 
        new Date(o.created_at).toDateString() === today
      );
      
      setStats({
        pending: ordersWithDetails.filter(o => ['pending', 'confirmed', 'out_for_delivery'].includes(o.status)).length,
        completed: ordersWithDetails.filter(o => o.status === 'delivered').length,
        cancelled: ordersWithDetails.filter(o => o.status === 'cancelled').length,
        todayEarnings: todayOrders.filter(o => o.status === 'delivered').reduce((sum, o) => sum + (o.delivery_charge || 0), 0),
        totalCOD: ordersWithDetails.filter(o => o.payment_mode === 'cod' && o.status !== 'delivered').reduce((sum, o) => sum + o.total_amount, 0),
        subscriptionOrders: 0 // Will be calculated from subscriptions table
      });
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const acceptOrder = async (orderId: string) => {
    if (!user) return { success: false };
    
    try {
      const { error } = await supabase
        .from('orders')
        .update({
          delivery_partner_id: user.id,
          status: 'out_for_delivery',
          updated_at: new Date().toISOString()
        })
        .eq('id', orderId);
      
      if (error) throw error;
      
      await fetchOrders();
      return { success: true };
    } catch (error) {
      console.error('Error accepting order:', error);
      return { success: false, error };
    }
  };

  const updateOrderStatus = async (orderId: string, status: string, additionalData?: Partial<Order>) => {
    try {
      const updateData: any = {
        status,
        updated_at: new Date().toISOString(),
        ...additionalData
      };
      
      if (status === 'delivered') {
        updateData.delivered_at = new Date().toISOString();
      }
      
      const { error } = await supabase
        .from('orders')
        .update(updateData)
        .eq('id', orderId);
      
      if (error) throw error;
      
      await fetchOrders();
      return { success: true };
    } catch (error) {
      console.error('Error updating order:', error);
      return { success: false, error };
    }
  };

  const verifyOTP = async (orderId: string, otp: string): Promise<boolean> => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return false;
    
    // In production, verify OTP from database
    // For demo, accept any 4-digit OTP
    if (otp.length === 4) {
      await updateOrderStatus(orderId, 'delivered');
      return true;
    }
    return false;
  };

  const cancelOrder = async (orderId: string, reason: string) => {
    return updateOrderStatus(orderId, 'cancelled', { delivery_notes: reason });
  };

  const getOrdersByStatus = (statuses: string[]) => {
    return orders.filter(o => statuses.includes(o.status));
  };

  const getPendingOrders = () => getOrdersByStatus(['pending', 'confirmed']);
  const getActiveOrders = () => getOrdersByStatus(['out_for_delivery']);
  const getCompletedOrders = () => getOrdersByStatus(['delivered']);
  const getCancelledOrders = () => getOrdersByStatus(['cancelled']);

  return {
    orders,
    loading,
    stats,
    acceptOrder,
    updateOrderStatus,
    verifyOTP,
    cancelOrder,
    getPendingOrders,
    getActiveOrders,
    getCompletedOrders,
    getCancelledOrders,
    refetch: fetchOrders
  };
};
