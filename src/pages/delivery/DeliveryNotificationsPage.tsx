import React, { useState } from 'react';
import { ArrowLeft, Bell, Package, MapPin, Wallet, AlertCircle, CheckCircle, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Notification {
  id: string;
  type: 'order' | 'route' | 'payment' | 'system';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

const DeliveryNotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', type: 'order', title: 'New Delivery Assigned', message: 'You have a new delivery to Sector 15. Tap to view details.', time: '2 min ago', isRead: false },
    { id: '2', type: 'route', title: 'Route Updated', message: 'Your morning route has been optimized. 3 new stops added.', time: '15 min ago', isRead: false },
    { id: '3', type: 'payment', title: 'Payment Received', message: 'Weekly earnings of ₹850 credited to your wallet.', time: '1 hour ago', isRead: true },
    { id: '4', type: 'system', title: 'App Update Available', message: 'A new version of the app is available. Please update for best experience.', time: '2 hours ago', isRead: true },
    { id: '5', type: 'order', title: 'Order Cancelled', message: 'Order #ORD1234 has been cancelled by the customer.', time: '3 hours ago', isRead: true },
    { id: '6', type: 'payment', title: 'Bonus Earned!', message: 'Congratulations! You earned ₹200 bonus for completing 50 deliveries.', time: 'Yesterday', isRead: true },
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'order': return <Package className="w-5 h-5 text-blue-500" />;
      case 'route': return <MapPin className="w-5 h-5 text-green-500" />;
      case 'payment': return <Wallet className="w-5 h-5 text-amber-500" />;
      default: return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-display font-bold text-xl">Notifications</h1>
          {unreadCount > 0 && (
            <Badge className="bg-orange-500">{unreadCount}</Badge>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={markAllAsRead}>
            <CheckCircle className="w-4 h-4 mr-1" />
            Mark all read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Bell className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">No notifications yet</p>
            </CardContent>
          </Card>
        ) : (
          notifications.map(notification => (
            <Card 
              key={notification.id} 
              className={`transition-colors ${!notification.isRead ? 'bg-orange-50 border-orange-200' : ''}`}
              onClick={() => markAsRead(notification.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-white border flex items-center justify-center shrink-0">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className={`font-medium text-sm ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {notification.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {notification.message}
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(notification.id);
                        }}
                        className="p-1 hover:bg-secondary rounded"
                      >
                        <Trash2 className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                  </div>
                  {!notification.isRead && (
                    <div className="w-2 h-2 rounded-full bg-orange-500 shrink-0 mt-2" />
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default DeliveryNotificationsPage;
