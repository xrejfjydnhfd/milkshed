import React, { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle, IndianRupee, Navigation, Phone, MapPin, Bell, Star, TrendingUp, Volume2, Calendar, Users, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { useNavigate } from 'react-router-dom';
import { useDeliveryOrders } from '@/hooks/useDeliveryOrders';
import DeliveryOrderCard from '@/components/delivery/DeliveryOrderCard';
import { Skeleton } from '@/components/ui/skeleton';

const DeliveryDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState(true);
  const { 
    orders, 
    loading, 
    newOrderAlert,
    getPendingOrders, 
    getCompletedOrders, 
    getCODAmount,
    getTodayEarnings,
    getTodayOrders,
  } = useDeliveryOrders();

  // Play sound on new order
  useEffect(() => {
    if (newOrderAlert) {
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.value = 0.3;
        
        oscillator.start();
        setTimeout(() => {
          oscillator.stop();
          audioContext.close();
        }, 500);
      } catch (e) {
        console.log('Audio not supported');
      }
    }
  }, [newOrderAlert]);

  const todayOrders = getTodayOrders();
  const pendingOrders = getPendingOrders();
  const completedOrders = getCompletedOrders();
  const codAmount = getCODAmount();
  const todayEarnings = getTodayEarnings();

  // Subscription deliveries count (mock for now)
  const subscriptionCount = 3;

  const stats = [
    { label: "Today's Tasks", value: todayOrders.length.toString(), icon: Package, color: 'text-blue-500', bg: 'bg-blue-100', path: '/delivery/tasks' },
    { label: 'Completed', value: completedOrders.length.toString(), icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100', path: '/delivery/history' },
    { label: 'Pending', value: pendingOrders.length.toString(), icon: Clock, color: 'text-orange-500', bg: 'bg-orange-100', path: '/delivery/tasks' },
    { label: 'Earnings', value: `₹${todayEarnings}`, icon: IndianRupee, color: 'text-primary', bg: 'bg-primary/10', path: '/delivery/earnings' },
  ];

  if (loading) {
    return (
      <div className="p-4 space-y-6 pb-24">
        <Skeleton className="h-24 w-full rounded-xl" />
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-20 rounded-xl" />)}
        </div>
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      {/* New Order Alert - Enhanced */}
      {newOrderAlert && (
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-xl ring-4 ring-green-400/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-bounce">
                <Volume2 className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">🆕 NEW ORDER ASSIGNED!</h3>
                <p className="text-sm text-white/90">Check your tasks for the new delivery</p>
              </div>
              <Button 
                size="sm" 
                variant="secondary"
                onClick={() => navigate('/delivery/tasks')}
              >
                View Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Online Toggle */}
      <Card className="bg-gradient-to-r from-orange-500/10 to-orange-600/10 border-orange-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Availability Status</h3>
              <p className="text-sm text-muted-foreground">
                {isOnline ? 'You are receiving new orders' : 'You are offline - no new orders'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className={isOnline ? 'text-green-600 font-medium' : 'text-muted-foreground'}>
                {isOnline ? 'Online' : 'Offline'}
              </span>
              <Switch 
                checked={isOnline} 
                onCheckedChange={setIsOnline}
                className="data-[state=checked]:bg-green-500"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Morning Schedule Alert */}
      {pendingOrders.length > 0 && (
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-blue-900">Pending Deliveries</h3>
                <p className="text-sm text-blue-700">
                  {pendingOrders.length} orders waiting • Start your route
                </p>
              </div>
              <Button 
                size="sm" 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => navigate('/delivery/tasks')}
              >
                Start Route
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Subscription Deliveries Alert */}
      {subscriptionCount > 0 && (
        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200 cursor-pointer hover:shadow-md transition-all" onClick={() => navigate('/delivery/subscriptions')}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-purple-900">Subscription Deliveries</h3>
                  <p className="text-sm text-purple-700">
                    {subscriptionCount} scheduled for today
                  </p>
                </div>
              </div>
              <Badge className="bg-purple-500">{subscriptionCount}</Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <Card 
            key={stat.label} 
            className="overflow-hidden cursor-pointer hover:shadow-md transition-all"
            onClick={() => navigate(stat.path)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg}`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Performance Card */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Today's Performance</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate('/delivery/earnings')}>
              View Details
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-green-50 rounded-xl">
              <p className="text-xl font-bold text-green-600">
                {completedOrders.length > 0 ? '98%' : '-'}
              </p>
              <p className="text-xs text-muted-foreground">On-Time</p>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-xl">
              <div className="flex items-center justify-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-xl font-bold text-yellow-600">4.8</span>
              </div>
              <p className="text-xs text-muted-foreground">Rating</p>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-xl">
              <p className="text-xl font-bold text-blue-600">{completedOrders.length * 1.5} km</p>
              <p className="text-xs text-muted-foreground">Distance</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Deliveries */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-bold">Current Deliveries</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/delivery/tasks')}>
            View All
          </Button>
        </div>
        
        {pendingOrders.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No pending deliveries</p>
              <p className="text-sm text-muted-foreground mt-1">
                New orders will appear here when assigned
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {pendingOrders.slice(0, 3).map((order) => (
              <DeliveryOrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>

      {/* Cash Collection Alert */}
      {codAmount > 0 && (
        <Card className="bg-gradient-to-r from-amber-50 to-amber-100 border-amber-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center">
                  <IndianRupee className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-amber-900">Cash to Collect</h3>
                  <p className="text-sm text-amber-700">
                    ₹{codAmount} from {pendingOrders.filter(o => o.payment_mode === 'cod').length} COD orders
                  </p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="border-amber-400 text-amber-700">
                View Details
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-2">
        <Button 
          variant="outline" 
          className="h-auto py-3 flex flex-col gap-1"
          onClick={() => navigate('/delivery/earnings')}
        >
          <TrendingUp className="w-5 h-5 text-green-600" />
          <span className="text-xs">Earnings</span>
        </Button>
        <Button 
          variant="outline" 
          className="h-auto py-3 flex flex-col gap-1"
          onClick={() => navigate('/delivery/subscriptions')}
        >
          <Calendar className="w-5 h-5 text-purple-600" />
          <span className="text-xs">Subscriptions</span>
        </Button>
        <Button 
          variant="outline" 
          className="h-auto py-3 flex flex-col gap-1"
          onClick={() => navigate('/delivery/customers')}
        >
          <Users className="w-5 h-5 text-blue-600" />
          <span className="text-xs">Customers</span>
        </Button>
        <Button 
          variant="outline" 
          className="h-auto py-3 flex flex-col gap-1"
          onClick={() => navigate('/delivery/wallet')}
        >
          <Wallet className="w-5 h-5 text-orange-600" />
          <span className="text-xs">Wallet</span>
        </Button>
      </div>
    </div>
  );
};

export default DeliveryDashboard;
