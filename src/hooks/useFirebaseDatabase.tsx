import { useState, useEffect } from 'react';
import { ref, onValue, push, set, update, remove } from 'firebase/database';
import { database } from '@/lib/firebase';
import type { FirebaseProduct, FirebaseOrder, FirebaseSubscription, FirebaseNotification, Withdrawal } from '@/lib/firebase-types';

// Products hook
export function useFirebaseProducts(sellerId?: string) {
  const [products, setProducts] = useState<FirebaseProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const productsRef = ref(database, 'products');
    
    const unsubscribe = onValue(productsRef, (snapshot) => {
      if (snapshot.exists()) {
        const productsData = snapshot.val();
        const productsList = Object.keys(productsData).map(key => ({
          id: key,
          ...productsData[key]
        }));
        
        if (sellerId) {
          setProducts(productsList.filter(p => p.sellerId === sellerId));
        } else {
          setProducts(productsList.filter(p => p.isActive));
        }
      } else {
        setProducts([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [sellerId]);

  const addProduct = async (product: Omit<FirebaseProduct, 'id' | 'createdAt' | 'updatedAt'>) => {
    const productsRef = ref(database, 'products');
    const newProductRef = push(productsRef);
    const now = Date.now();
    
    await set(newProductRef, {
      ...product,
      createdAt: now,
      updatedAt: now,
    });
    
    return newProductRef.key;
  };

  const updateProduct = async (productId: string, updates: Partial<FirebaseProduct>) => {
    const productRef = ref(database, `products/${productId}`);
    await update(productRef, {
      ...updates,
      updatedAt: Date.now(),
    });
  };

  const deleteProduct = async (productId: string) => {
    const productRef = ref(database, `products/${productId}`);
    await remove(productRef);
  };

  return { products, loading, addProduct, updateProduct, deleteProduct };
}

// Orders hook
export function useFirebaseOrders(userId?: string, userRole?: 'customer' | 'seller') {
  const [orders, setOrders] = useState<FirebaseOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ordersRef = ref(database, 'orders');
    
    const unsubscribe = onValue(ordersRef, (snapshot) => {
      if (snapshot.exists()) {
        const ordersData = snapshot.val();
        let ordersList = Object.keys(ordersData).map(key => ({
          id: key,
          ...ordersData[key]
        })) as FirebaseOrder[];
        
        if (userId && userRole) {
          const filterKey = userRole === 'customer' ? 'customerId' : 'sellerId';
          ordersList = ordersList.filter(o => o[filterKey] === userId);
        }
        
        ordersList.sort((a, b) => b.createdAt - a.createdAt);
        setOrders(ordersList);
      } else {
        setOrders([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId, userRole]);

  const createOrder = async (order: Omit<FirebaseOrder, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>) => {
    const ordersRef = ref(database, 'orders');
    const newOrderRef = push(ordersRef);
    const now = Date.now();
    const orderNumber = `ORD${now}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    
    await set(newOrderRef, {
      ...order,
      orderNumber,
      createdAt: now,
      updatedAt: now,
    });
    
    return { orderId: newOrderRef.key, orderNumber };
  };

  const updateOrderStatus = async (orderId: string, status: FirebaseOrder['orderStatus'], additionalData?: Partial<FirebaseOrder>) => {
    const orderRef = ref(database, `orders/${orderId}`);
    const updates: Partial<FirebaseOrder> & { updatedAt: number } = {
      orderStatus: status,
      updatedAt: Date.now(),
      ...additionalData,
    };
    
    if (status === 'accepted') updates.acceptedAt = Date.now();
    if (status === 'delivered') updates.deliveredAt = Date.now();
    if (status === 'cancelled') updates.cancelledAt = Date.now();
    
    await update(orderRef, updates);
  };

  return { orders, loading, createOrder, updateOrderStatus };
}

// Subscriptions hook
export function useFirebaseSubscriptions(userId?: string, userRole?: 'customer' | 'seller') {
  const [subscriptions, setSubscriptions] = useState<FirebaseSubscription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const subsRef = ref(database, 'subscriptions');
    
    const unsubscribe = onValue(subsRef, (snapshot) => {
      if (snapshot.exists()) {
        const subsData = snapshot.val();
        let subsList = Object.keys(subsData).map(key => ({
          id: key,
          ...subsData[key]
        })) as FirebaseSubscription[];
        
        if (userId && userRole) {
          const filterKey = userRole === 'customer' ? 'customerId' : 'sellerId';
          subsList = subsList.filter(s => s[filterKey] === userId);
        }
        
        setSubscriptions(subsList);
      } else {
        setSubscriptions([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId, userRole]);

  const createSubscription = async (subscription: Omit<FirebaseSubscription, 'id' | 'createdAt' | 'updatedAt'>) => {
    const subsRef = ref(database, 'subscriptions');
    const newSubRef = push(subsRef);
    const now = Date.now();
    
    await set(newSubRef, {
      ...subscription,
      createdAt: now,
      updatedAt: now,
    });
    
    return newSubRef.key;
  };

  const updateSubscription = async (subId: string, updates: Partial<FirebaseSubscription>) => {
    const subRef = ref(database, `subscriptions/${subId}`);
    await update(subRef, {
      ...updates,
      updatedAt: Date.now(),
    });
  };

  const pauseSubscription = async (subId: string, pausedUntil: number) => {
    await updateSubscription(subId, { status: 'paused', pausedUntil });
  };

  const resumeSubscription = async (subId: string) => {
    await updateSubscription(subId, { status: 'active', pausedUntil: undefined });
  };

  const cancelSubscription = async (subId: string) => {
    await updateSubscription(subId, { status: 'cancelled' });
  };

  return { subscriptions, loading, createSubscription, updateSubscription, pauseSubscription, resumeSubscription, cancelSubscription };
}

// Notifications hook
export function useFirebaseNotifications(userId: string) {
  const [notifications, setNotifications] = useState<FirebaseNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    
    const notifRef = ref(database, `notifications/${userId}`);
    
    const unsubscribe = onValue(notifRef, (snapshot) => {
      if (snapshot.exists()) {
        const notifData = snapshot.val();
        const notifList = Object.keys(notifData).map(key => ({
          id: key,
          ...notifData[key]
        })) as FirebaseNotification[];
        
        notifList.sort((a, b) => b.createdAt - a.createdAt);
        setNotifications(notifList);
        setUnreadCount(notifList.filter(n => !n.isRead).length);
      } else {
        setNotifications([]);
        setUnreadCount(0);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  const markAsRead = async (notificationId: string) => {
    const notifRef = ref(database, `notifications/${userId}/${notificationId}`);
    await update(notifRef, { isRead: true });
  };

  const markAllAsRead = async () => {
    const updates: Record<string, boolean> = {};
    notifications.forEach(n => {
      if (!n.isRead) {
        updates[`notifications/${userId}/${n.id}/isRead`] = true;
      }
    });
    
    if (Object.keys(updates).length > 0) {
      await update(ref(database), updates);
    }
  };

  return { notifications, unreadCount, loading, markAsRead, markAllAsRead };
}

// Seller earnings & withdrawals hook
export function useSellerWithdrawals(sellerId: string) {
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sellerId) return;
    
    const withdrawRef = ref(database, `withdrawals/${sellerId}`);
    
    const unsubscribe = onValue(withdrawRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const list = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        })) as Withdrawal[];
        
        list.sort((a, b) => b.requestedAt - a.requestedAt);
        setWithdrawals(list);
      } else {
        setWithdrawals([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [sellerId]);

  const requestWithdrawal = async (withdrawal: Omit<Withdrawal, 'id' | 'requestedAt' | 'status'>) => {
    const withdrawRef = ref(database, `withdrawals/${sellerId}`);
    const newWithdrawRef = push(withdrawRef);
    
    await set(newWithdrawRef, {
      ...withdrawal,
      status: 'pending',
      requestedAt: Date.now(),
    });
    
    return newWithdrawRef.key;
  };

  return { withdrawals, loading, requestWithdrawal };
}
