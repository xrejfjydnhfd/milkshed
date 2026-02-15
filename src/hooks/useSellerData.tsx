import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

export interface SellerProduct {
  id: string;
  name: string;
  description: string | null;
  category: string;
  price: number;
  unit: string | null;
  stock_quantity: number | null;
  is_active: boolean | null;
  is_subscription_available: boolean | null;
  image_url: string | null;
  seller_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface SellerOrder {
  id: string;
  order_number: string;
  customer_id: string;
  seller_id: string | null;
  status: string;
  total_amount: number;
  payment_status: string | null;
  payment_mode: string;
  delivery_address: string;
  delivery_phone: string | null;
  delivery_notes: string | null;
  delivery_partner_id: string | null;
  time_slot: string | null;
  delivery_charge: number | null;
  created_at: string;
  updated_at: string;
  delivered_at: string | null;
  items: OrderItem[];
  customer_name?: string;
  customer_email?: string;
}

export interface OrderItem {
  id: string;
  product_name: string;
  quantity: number;
  price: number;
}

export interface SellerSubscription {
  id: string;
  customer_id: string;
  seller_id: string | null;
  product_id: string | null;
  product_name: string;
  quantity: number;
  frequency: string;
  start_date: string;
  next_delivery_date: string | null;
  status: string | null;
  price_per_delivery: number;
  delivery_address: string;
  time_slot: string | null;
  customer_name?: string;
  customer_phone?: string;
}

export interface SellerStats {
  totalProducts: number;
  inStockProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  todayOrders: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalRevenue: number;
  todayRevenue: number;
  weekRevenue: number;
  monthRevenue: number;
  pendingPayout: number;
  activeSubscriptions: number;
  pendingSubscriptions: number;
  totalCustomers: number;
}

export const useSellerProducts = () => {
  const { user, profile } = useAuth();
  const [products, setProducts] = useState<SellerProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setProducts([]);
      setLoading(false);
      return;
    }
    fetchProducts();
  }, [user]);

  const fetchProducts = async () => {
    setLoading(true);
    // Get seller ID from sellers table
    const { data: seller } = await supabase
      .from('sellers')
      .select('id')
      .eq('user_id', user?.id)
      .maybeSingle();

    if (seller) {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('seller_id', seller.id)
        .order('created_at', { ascending: false });

      if (data && !error) {
        setProducts(data);
      }
    }
    setLoading(false);
  };

  const addProduct = async (product: Omit<SellerProduct, 'id' | 'created_at' | 'updated_at' | 'seller_id'>) => {
    const { data: seller } = await supabase
      .from('sellers')
      .select('id')
      .eq('user_id', user?.id)
      .maybeSingle();

    if (!seller) return { error: new Error('Seller not found') };

    const { data, error } = await supabase
      .from('products')
      .insert({ ...product, seller_id: seller.id })
      .select()
      .single();

    if (data && !error) {
      setProducts(prev => [data, ...prev]);
    }
    return { data, error };
  };

  const updateProduct = async (id: string, updates: Partial<SellerProduct>) => {
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (data && !error) {
      setProducts(prev => prev.map(p => p.id === id ? data : p));
    }
    return { data, error };
  };

  const deleteProduct = async (id: string) => {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (!error) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
    return { error };
  };

  return { products, loading, addProduct, updateProduct, deleteProduct, refetch: fetchProducts };
};

export const useSellerOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<SellerOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setOrders([]);
      setLoading(false);
      return;
    }
    fetchOrders();

    // Subscribe to real-time updates
    const channel = supabase
      .channel('seller-orders')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        () => {
          fetchOrders();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const fetchOrders = async () => {
    setLoading(true);
    const { data: seller } = await supabase
      .from('sellers')
      .select('id')
      .eq('user_id', user?.id)
      .maybeSingle();

    if (seller) {
      const { data: ordersData, error } = await supabase
        .from('orders')
        .select('*')
        .eq('seller_id', seller.id)
        .order('created_at', { ascending: false });

      if (ordersData && !error) {
        // Fetch order items for each order
        const ordersWithItems = await Promise.all(
          ordersData.map(async (order) => {
            const { data: items } = await supabase
              .from('order_items')
              .select('*')
              .eq('order_id', order.id);

            // Get customer name from profiles
            const { data: profile } = await supabase
              .from('profiles')
              .select('name, email, phone')
              .eq('user_id', order.customer_id)
              .maybeSingle();

            return {
              ...order,
              items: items || [],
              customer_name: profile?.name || 'Customer',
              customer_email: profile?.email,
              customer_phone: profile?.phone,
            };
          })
        );
        setOrders(ordersWithItems);
      }
    }
    setLoading(false);
  };

  const updateOrderStatus = async (orderId: string, status: string, deliveryPartnerId?: string) => {
    const updates: any = { status };
    if (deliveryPartnerId) {
      updates.delivery_partner_id = deliveryPartnerId;
    }
    if (status === 'delivered') {
      updates.delivered_at = new Date().toISOString();
    }

    const { error } = await supabase
      .from('orders')
      .update(updates)
      .eq('id', orderId);

    if (!error) {
      fetchOrders();
    }
    return { error };
  };

  return { orders, loading, updateOrderStatus, refetch: fetchOrders };
};

export const useSellerSubscriptions = () => {
  const { user } = useAuth();
  const [subscriptions, setSubscriptions] = useState<SellerSubscription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setSubscriptions([]);
      setLoading(false);
      return;
    }
    fetchSubscriptions();
  }, [user]);

  const fetchSubscriptions = async () => {
    setLoading(true);
    const { data: seller } = await supabase
      .from('sellers')
      .select('id')
      .eq('user_id', user?.id)
      .maybeSingle();

    if (seller) {
      const { data, error } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('seller_id', seller.id)
        .order('created_at', { ascending: false });

      if (data && !error) {
        // Get customer info for each subscription
        const subsWithCustomer = await Promise.all(
          data.map(async (sub) => {
            const { data: profile } = await supabase
              .from('profiles')
              .select('name, phone')
              .eq('user_id', sub.customer_id)
              .maybeSingle();

            return {
              ...sub,
              customer_name: profile?.name || 'Customer',
              customer_phone: profile?.phone,
            };
          })
        );
        setSubscriptions(subsWithCustomer);
      }
    }
    setLoading(false);
  };

  const updateSubscriptionStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from('subscriptions')
      .update({ status })
      .eq('id', id);

    if (!error) {
      fetchSubscriptions();
    }
    return { error };
  };

  return { subscriptions, loading, updateSubscriptionStatus, refetch: fetchSubscriptions };
};

export const useSellerStats = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<SellerStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setStats(null);
      setLoading(false);
      return;
    }
    fetchStats();
  }, [user]);

  const fetchStats = async () => {
    setLoading(true);
    const { data: seller } = await supabase
      .from('sellers')
      .select('id')
      .eq('user_id', user?.id)
      .maybeSingle();

    if (!seller) {
      setLoading(false);
      return;
    }

    // Fetch products
    const { data: products } = await supabase
      .from('products')
      .select('*')
      .eq('seller_id', seller.id);

    // Fetch orders
    const { data: orders } = await supabase
      .from('orders')
      .select('*')
      .eq('seller_id', seller.id);

    // Fetch subscriptions
    const { data: subscriptions } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('seller_id', seller.id);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const monthStart = new Date();
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);

    const productList = products || [];
    const orderList = orders || [];
    const subList = subscriptions || [];

    const todayOrders = orderList.filter(o => new Date(o.created_at) >= today);
    const completedOrders = orderList.filter(o => o.status === 'delivered');
    const pendingOrders = orderList.filter(o => ['pending', 'confirmed', 'preparing'].includes(o.status));
    const cancelledOrders = orderList.filter(o => o.status === 'cancelled');

    const totalRevenue = completedOrders.reduce((sum, o) => sum + o.total_amount, 0);
    const todayRevenue = completedOrders
      .filter(o => new Date(o.created_at) >= today)
      .reduce((sum, o) => sum + o.total_amount, 0);
    const weekRevenue = completedOrders
      .filter(o => new Date(o.created_at) >= weekAgo)
      .reduce((sum, o) => sum + o.total_amount, 0);
    const monthRevenue = completedOrders
      .filter(o => new Date(o.created_at) >= monthStart)
      .reduce((sum, o) => sum + o.total_amount, 0);

    // Get unique customer IDs
    const customerIds = new Set(orderList.map(o => o.customer_id));

    setStats({
      totalProducts: productList.length,
      inStockProducts: productList.filter(p => (p.stock_quantity || 0) >= 50).length,
      lowStockProducts: productList.filter(p => (p.stock_quantity || 0) > 0 && (p.stock_quantity || 0) < 50).length,
      outOfStockProducts: productList.filter(p => (p.stock_quantity || 0) === 0).length,
      todayOrders: todayOrders.length,
      pendingOrders: pendingOrders.length,
      completedOrders: completedOrders.length,
      cancelledOrders: cancelledOrders.length,
      totalRevenue,
      todayRevenue,
      weekRevenue,
      monthRevenue,
      pendingPayout: totalRevenue * 0.2, // 20% pending as example
      activeSubscriptions: subList.filter(s => s.status === 'active').length,
      pendingSubscriptions: subList.filter(s => s.status === 'pending').length,
      totalCustomers: customerIds.size,
    });
    setLoading(false);
  };

  return { stats, loading, refetch: fetchStats };
};

export const useDeliveryPartners = () => {
  const [partners, setPartners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPartners();
  }, []);

  const fetchPartners = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'delivery')
      .eq('is_online', true);

    if (data && !error) {
      setPartners(data);
    }
    setLoading(false);
  };

  return { partners, loading, refetch: fetchPartners };
};
