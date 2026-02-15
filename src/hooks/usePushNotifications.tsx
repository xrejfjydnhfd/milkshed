import { useState, useEffect, useCallback } from 'react';
import { useToast } from './use-toast';

interface PushNotificationOptions {
  title: string;
  body: string;
  icon?: string;
  tag?: string;
  requireInteraction?: boolean;
  data?: Record<string, unknown>;
}

export const usePushNotifications = () => {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isSupported, setIsSupported] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check if browser supports notifications
    const supported = 'Notification' in window;
    setIsSupported(supported);
    
    if (supported) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (!isSupported) {
      toast({
        title: "Not Supported",
        description: "Push notifications are not supported in this browser",
        variant: "destructive",
      });
      return false;
    }

    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      
      if (result === 'granted') {
        toast({
          title: "Notifications Enabled",
          description: "You'll now receive push notifications for updates",
        });
        return true;
      } else if (result === 'denied') {
        toast({
          title: "Notifications Blocked",
          description: "Please enable notifications in your browser settings",
          variant: "destructive",
        });
        return false;
      }
      return false;
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  }, [isSupported, toast]);

  const sendPushNotification = useCallback(async (options: PushNotificationOptions): Promise<Notification | null> => {
    if (!isSupported) {
      console.warn('Push notifications not supported');
      return null;
    }

    if (permission !== 'granted') {
      const granted = await requestPermission();
      if (!granted) return null;
    }

    try {
      const notification = new Notification(options.title, {
        body: options.body,
        icon: options.icon || '/favicon.ico',
        tag: options.tag,
        requireInteraction: options.requireInteraction || false,
        data: options.data,
      });

      // Play notification sound
      playNotificationSound();

      notification.onclick = () => {
        window.focus();
        notification.close();
        
        // Navigate based on notification type if data is provided
        if (options.data?.type === 'order' && options.data?.orderId) {
          window.location.href = `/orders/${options.data.orderId}`;
        } else if (options.data?.type === 'delivery') {
          window.location.href = '/delivery/tasks';
        }
      };

      return notification;
    } catch (error) {
      console.error('Error sending push notification:', error);
      return null;
    }
  }, [isSupported, permission, requestPermission]);

  // Order status notification helper
  const notifyOrderStatus = useCallback((orderId: string, orderNumber: string, status: string) => {
    const statusMessages: Record<string, { title: string; body: string }> = {
      accepted: { title: "Order Accepted ✅", body: `Order #${orderNumber} has been accepted` },
      preparing: { title: "Order Preparing 👨‍🍳", body: `Order #${orderNumber} is being prepared` },
      ready: { title: "Order Ready 📦", body: `Order #${orderNumber} is ready for pickup` },
      assigned: { title: "Delivery Assigned 🚴", body: `A delivery partner is assigned to #${orderNumber}` },
      picked: { title: "Order Picked Up 🛵", body: `Order #${orderNumber} has been picked up` },
      delivering: { title: "Out for Delivery 🚚", body: `Order #${orderNumber} is on its way!` },
      delivered: { title: "Order Delivered 🎉", body: `Order #${orderNumber} has been delivered!` },
      cancelled: { title: "Order Cancelled ❌", body: `Order #${orderNumber} has been cancelled` },
    };

    const message = statusMessages[status];
    if (message) {
      sendPushNotification({
        ...message,
        tag: `order-${orderId}`,
        data: { type: 'order', orderId },
        requireInteraction: status === 'delivered',
      });
    }
  }, [sendPushNotification]);

  // Delivery reminder notification
  const notifyDeliveryReminder = useCallback((productName: string, deliveryTime: string) => {
    sendPushNotification({
      title: "Delivery Reminder 🥛",
      body: `Your ${productName} delivery is scheduled for ${deliveryTime}`,
      tag: 'delivery-reminder',
      requireInteraction: true,
      data: { type: 'subscription' },
    });
  }, [sendPushNotification]);

  // New order notification for delivery partner
  const notifyNewDeliveryTask = useCallback((orderNumber: string, customerName: string) => {
    sendPushNotification({
      title: "New Delivery Task 📍",
      body: `Order #${orderNumber} for ${customerName} assigned to you`,
      tag: `task-${orderNumber}`,
      requireInteraction: true,
      data: { type: 'delivery' },
    });
  }, [sendPushNotification]);

  // Payment notification
  const notifyPaymentReceived = useCallback((amount: number) => {
    sendPushNotification({
      title: "Payment Received 💰",
      body: `₹${amount.toFixed(2)} has been added to your account`,
      tag: 'payment',
      data: { type: 'payment' },
    });
  }, [sendPushNotification]);

  return {
    permission,
    isSupported,
    requestPermission,
    sendPushNotification,
    notifyOrderStatus,
    notifyDeliveryReminder,
    notifyNewDeliveryTask,
    notifyPaymentReceived,
  };
};

// Play notification sound
function playNotificationSound() {
  try {
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.value = 0.1;
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.2);
    
    setTimeout(() => {
      oscillator.frequency.value = 1000;
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.15);
    }, 200);
  } catch (e) {
    console.log('Audio not available');
  }
}
