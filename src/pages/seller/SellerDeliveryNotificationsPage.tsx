import React, { useState } from 'react';
import { ArrowLeft, Bell, Truck, MapPin, CheckCircle, Clock, AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

interface Notification {
  id: string;
  type: 'delivery_complete' | 'order_assigned' | 'delay_alert' | 'driver_unavailable';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const SellerDeliveryNotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'delivery_complete',
      title: 'Delivery Completed',
      message: 'Order #ord_1 has been delivered successfully by Vikram Singh',
      time: '5 mins ago',
      read: false,
    },
    {
      id: '2',
      type: 'order_assigned',
      title: 'Order Assigned',
      message: 'Order #ord_2 has been assigned to Ravi Kumar',
      time: '15 mins ago',
      read: false,
    },
    {
      id: '3',
      type: 'delay_alert',
      title: 'Delivery Delayed',
      message: 'Order #ord_3 is running 10 minutes behind schedule',
      time: '30 mins ago',
      read: true,
    },
    {
      id: '4',
      type: 'driver_unavailable',
      title: 'Driver Unavailable',
      message: 'Sunil Verma has gone offline. 2 orders need reassignment.',
      time: '1 hour ago',
      read: true,
    },
  ]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'delivery_complete':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'order_assigned':
        return <Truck className="w-5 h-5 text-blue-600" />;
      case 'delay_alert':
        return <Clock className="w-5 h-5 text-amber-600" />;
      case 'driver_unavailable':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default:
        return <Bell className="w-5 h-5 text-primary" />;
    }
  };

  const getNotificationBg = (type: string) => {
    switch (type) {
      case 'delivery_complete': return 'bg-green-50';
      case 'order_assigned': return 'bg-blue-50';
      case 'delay_alert': return 'bg-amber-50';
      case 'driver_unavailable': return 'bg-red-50';
      default: return 'bg-card';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Delivery Notifications</h1>
          <p className="text-muted-foreground">{unreadCount} unread notifications</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            Mark all read
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`${getNotificationBg(notification.type)} rounded-xl p-4 border border-border ${!notification.read ? 'ring-2 ring-primary/20' : ''}`}
              onClick={() => markAsRead(notification.id)}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{notification.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notification.id);
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">{notification.time}</span>
                    {!notification.read && (
                      <Badge variant="default" className="text-xs">New</Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SellerDeliveryNotificationsPage;
