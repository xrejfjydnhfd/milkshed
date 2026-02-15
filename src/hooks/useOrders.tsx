import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';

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
}

interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  quantity: number;
  price: number;
  created_at: string;
}

export const useOrders = (role: 'customer' | 'seller' | 'delivery') => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, profile } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!user) return;

    fetchOrders();

    // Subscribe to real-time order updates
    const channel = supabase
      .channel('orders')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newOrder = payload.new as Order;
            // Check if this order belongs to the current user based on role
            if (shouldIncludeOrder(newOrder)) {
              setOrders((prev) => [newOrder, ...prev]);
            }
          } else if (payload.eventType === 'UPDATE') {
            setOrders((prev) =>
              prev.map((o) => (o.id === payload.new.id ? (payload.new as Order) : o))
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, role]);

  const shouldIncludeOrder = (order: Order): boolean => {
    if (!user) return false;
    
    switch (role) {
      case 'customer':
        return order.customer_id === user.id;
      case 'delivery':
        return order.delivery_partner_id === user.id;
      case 'seller':
        // Would need to check seller_id against user's seller record
        return true;
      default:
        return false;
    }
  };

  const fetchOrders = async () => {
    if (!user) return;

    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders((data as Order[]) || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: string, deliveryPartnerId?: string) => {
    try {
      const response = await supabase.functions.invoke('order-status-update', {
        body: { orderId, status, deliveryPartnerId },
      });

      if (response.error) throw response.error;

      toast({
        title: 'Status Updated',
        description: `Order status updated to ${status}`,
      });

      return { success: true };
    } catch (error) {
      console.error('Error updating order status:', error);
      toast({
        title: 'Error',
        description: 'Failed to update order status',
        variant: 'destructive',
      });
      return { success: false, error };
    }
  };

  const getOrderItems = async (orderId: string): Promise<OrderItem[]> => {
    const { data, error } = await supabase
      .from('order_items')
      .select('*')
      .eq('order_id', orderId);

    if (error) {
      console.error('Error fetching order items:', error);
      return [];
    }

    return (data as OrderItem[]) || [];
  };

  return {
    orders,
    loading,
    updateOrderStatus,
    getOrderItems,
    refetch: fetchOrders,
  };
};
