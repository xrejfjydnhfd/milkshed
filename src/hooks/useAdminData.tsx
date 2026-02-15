import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface AdminStats {
  totalUsers: number;
  totalSellers: number;
  totalDeliveryBoys: number;
  totalOrders: number;
  todayOrders: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalRevenue: number;
  todayRevenue: number;
  weekRevenue: number;
  monthRevenue: number;
  activeSubscriptions: number;
  pendingSubscriptions: number;
  totalProducts: number;
  pendingWithdrawals: number;
}

export interface AdminUser {
  id: string;
  user_id: string | null;
  name: string;
  email: string | null;
  phone: string | null;
  role: string;
  is_verified: boolean | null;
  is_online: boolean | null;
  created_at: string;
  address: string | null;
  avatar_url: string | null;
}

export interface AdminSeller {
  id: string;
  user_id: string | null;
  business_name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  is_verified: boolean | null;
  is_active: boolean | null;
  rating: number | null;
  created_at: string;
  total_orders?: number;
  total_products?: number;
  total_revenue?: number;
}

export interface AdminDeliveryBoy {
  id: string;
  user_id: string | null;
  name: string;
  email: string | null;
  phone: string | null;
  vehicle_type: string | null;
  vehicle_number: string | null;
  is_verified: boolean | null;
  is_online: boolean | null;
  created_at: string;
  total_deliveries?: number;
  pending_deliveries?: number;
  earnings?: number;
}

export interface AdminOrder {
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
  created_at: string;
  delivered_at: string | null;
  customer_name?: string;
  seller_name?: string;
  delivery_partner_name?: string;
}

export const useAdminStats = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);

    // Fetch all profiles
    const { data: profiles } = await supabase.from('profiles').select('*');
    
    // Fetch sellers
    const { data: sellers } = await supabase.from('sellers').select('*');
    
    // Fetch orders
    const { data: orders } = await supabase.from('orders').select('*');
    
    // Fetch subscriptions
    const { data: subscriptions } = await supabase.from('subscriptions').select('*');
    
    // Fetch products
    const { data: products } = await supabase.from('products').select('*');

    const profileList = profiles || [];
    const sellerList = sellers || [];
    const orderList = orders || [];
    const subList = subscriptions || [];
    const productList = products || [];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const monthStart = new Date();
    monthStart.setDate(1);

    const customers = profileList.filter(p => p.role === 'customer');
    const deliveryBoys = profileList.filter(p => p.role === 'delivery');
    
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

    setStats({
      totalUsers: customers.length,
      totalSellers: sellerList.length,
      totalDeliveryBoys: deliveryBoys.length,
      totalOrders: orderList.length,
      todayOrders: todayOrders.length,
      pendingOrders: pendingOrders.length,
      completedOrders: completedOrders.length,
      cancelledOrders: cancelledOrders.length,
      totalRevenue,
      todayRevenue,
      weekRevenue,
      monthRevenue,
      activeSubscriptions: subList.filter(s => s.status === 'active').length,
      pendingSubscriptions: subList.filter(s => s.status === 'pending').length,
      totalProducts: productList.length,
      pendingWithdrawals: 0, // TODO: Add withdrawals table
    });
    setLoading(false);
  };

  return { stats, loading, refetch: fetchStats };
};

export const useAdminUsers = () => {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'customer')
      .order('created_at', { ascending: false });

    if (data && !error) {
      setUsers(data);
    }
    setLoading(false);
  };

  return { users, loading, refetch: fetchUsers };
};

export const useAdminSellers = () => {
  const [sellers, setSellers] = useState<AdminSeller[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSellers();
  }, []);

  const fetchSellers = async () => {
    const { data: sellersData, error } = await supabase
      .from('sellers')
      .select('*')
      .order('created_at', { ascending: false });

    if (sellersData && !error) {
      // Get order and product counts for each seller
      const enrichedSellers = await Promise.all(
        sellersData.map(async (seller) => {
          const { count: orderCount } = await supabase
            .from('orders')
            .select('*', { count: 'exact', head: true })
            .eq('seller_id', seller.id);
          
          const { count: productCount } = await supabase
            .from('products')
            .select('*', { count: 'exact', head: true })
            .eq('seller_id', seller.id);

          const { data: completedOrders } = await supabase
            .from('orders')
            .select('total_amount')
            .eq('seller_id', seller.id)
            .eq('status', 'delivered');

          const totalRevenue = completedOrders?.reduce((sum, o) => sum + o.total_amount, 0) || 0;

          return {
            ...seller,
            total_orders: orderCount || 0,
            total_products: productCount || 0,
            total_revenue: totalRevenue,
          };
        })
      );
      setSellers(enrichedSellers);
    }
    setLoading(false);
  };

  const addSeller = async (seller: { business_name: string; email?: string; phone?: string; address?: string }) => {
    const { data, error } = await supabase
      .from('sellers')
      .insert([seller])
      .select()
      .single();

    if (!error) fetchSellers();
    return { data, error };
  };

  const updateSeller = async (id: string, updates: Partial<AdminSeller>) => {
    const { error } = await supabase
      .from('sellers')
      .update(updates)
      .eq('id', id);

    if (!error) fetchSellers();
    return { error };
  };

  return { sellers, loading, addSeller, updateSeller, refetch: fetchSellers };
};

export const useAdminDeliveryBoys = () => {
  const [deliveryBoys, setDeliveryBoys] = useState<AdminDeliveryBoy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDeliveryBoys();
  }, []);

  const fetchDeliveryBoys = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'delivery')
      .order('created_at', { ascending: false });

    if (data && !error) {
      // Get delivery stats for each delivery boy
      const enrichedData = await Promise.all(
        data.map(async (boy) => {
          const { count: totalDeliveries } = await supabase
            .from('orders')
            .select('*', { count: 'exact', head: true })
            .eq('delivery_partner_id', boy.user_id)
            .eq('status', 'delivered');

          const { count: pendingDeliveries } = await supabase
            .from('orders')
            .select('*', { count: 'exact', head: true })
            .eq('delivery_partner_id', boy.user_id)
            .in('status', ['assigned', 'picked', 'delivering']);

          return {
            ...boy,
            total_deliveries: totalDeliveries || 0,
            pending_deliveries: pendingDeliveries || 0,
            earnings: (totalDeliveries || 0) * 25, // ₹25 per delivery estimate
          };
        })
      );
      setDeliveryBoys(enrichedData);
    }
    setLoading(false);
  };

  const addDeliveryBoy = async (profile: { name: string; email?: string; phone?: string }) => {
    const { data, error } = await supabase
      .from('profiles')
      .insert([{ ...profile, role: 'delivery' }])
      .select()
      .single();

    if (!error) fetchDeliveryBoys();
    return { data, error };
  };

  const updateDeliveryBoy = async (id: string, updates: Partial<AdminDeliveryBoy>) => {
    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', id);

    if (!error) fetchDeliveryBoys();
    return { error };
  };

  return { deliveryBoys, loading, addDeliveryBoy, updateDeliveryBoy, refetch: fetchDeliveryBoys };
};

export const useAdminOrders = () => {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();

    // Real-time subscription
    const channel = supabase
      .channel('admin-orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
        fetchOrders();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    const { data: ordersData, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(500);

    if (ordersData && !error) {
      // Enrich with names
      const enrichedOrders = await Promise.all(
        ordersData.map(async (order) => {
          const { data: customerProfile } = await supabase
            .from('profiles')
            .select('name')
            .eq('user_id', order.customer_id)
            .maybeSingle();

          let sellerName = '';
          if (order.seller_id) {
            const { data: seller } = await supabase
              .from('sellers')
              .select('business_name')
              .eq('id', order.seller_id)
              .maybeSingle();
            sellerName = seller?.business_name || '';
          }

          let deliveryPartnerName = '';
          if (order.delivery_partner_id) {
            const { data: deliveryProfile } = await supabase
              .from('profiles')
              .select('name')
              .eq('user_id', order.delivery_partner_id)
              .maybeSingle();
            deliveryPartnerName = deliveryProfile?.name || '';
          }

          return {
            ...order,
            customer_name: customerProfile?.name || 'Customer',
            seller_name: sellerName,
            delivery_partner_name: deliveryPartnerName,
          };
        })
      );
      setOrders(enrichedOrders);
    }
    setLoading(false);
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);

    if (!error) fetchOrders();
    return { error };
  };

  const assignDeliveryPartner = async (orderId: string, deliveryPartnerId: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ 
        delivery_partner_id: deliveryPartnerId,
        status: 'assigned' 
      })
      .eq('id', orderId);

    if (!error) fetchOrders();
    return { error };
  };

  return { orders, loading, updateOrderStatus, assignDeliveryPartner, refetch: fetchOrders };
};

export const useAdminProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*, sellers(business_name)')
      .order('created_at', { ascending: false });

    if (data && !error) {
      setProducts(data);
    }
    setLoading(false);
  };

  const addProduct = async (product: any) => {
    const { data, error } = await supabase
      .from('products')
      .insert(product)
      .select()
      .single();

    if (!error) fetchProducts();
    return { data, error };
  };

  const updateProduct = async (id: string, updates: any) => {
    const { error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id);

    if (!error) fetchProducts();
    return { error };
  };

  const deleteProduct = async (id: string) => {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (!error) fetchProducts();
    return { error };
  };

  return { products, loading, addProduct, updateProduct, deleteProduct, refetch: fetchProducts };
};
