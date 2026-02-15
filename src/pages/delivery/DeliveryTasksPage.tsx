import React, { useState } from 'react';
import { Package, Clock, CheckCircle, XCircle, MapPin, Phone, Navigation, Filter, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { useNavigate } from 'react-router-dom';
import { useDeliveryOrders } from '@/hooks/useDeliveryOrders';
import DeliveryOrderCard from '@/components/delivery/DeliveryOrderCard';

const DeliveryTasksPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const { 
    orders, 
    loading, 
    refetch,
    newOrderAlert,
    newOrderIds,
    markOrderAsSeen,
    getPendingOrders, 
    getCompletedOrders,
    getOrdersByStatus 
  } = useDeliveryOrders();

  const pendingOrders = getPendingOrders();
  const completedOrders = getCompletedOrders();
  const failedOrders = getOrdersByStatus(['failed', 'cancelled']);

  // Mark orders with isNew flag for visual indicator
  const ordersWithNewFlag = orders.map(order => ({
    ...order,
    isNew: newOrderIds.includes(order.id),
  }));

  const filteredOrders = activeTab === 'all' 
    ? ordersWithNewFlag 
    : activeTab === 'pending' 
      ? ordersWithNewFlag.filter(o => !['delivered', 'cancelled', 'failed'].includes(o.status))
      : activeTab === 'completed' 
        ? ordersWithNewFlag.filter(o => o.status === 'delivered')
        : ordersWithNewFlag.filter(o => ['failed', 'cancelled'].includes(o.status));

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-destructive" />;
      default:
        return <Clock className="w-5 h-5 text-orange-500" />;
    }
  };

  // Handle card click - mark as seen and navigate
  const handleOrderClick = (orderId: string) => {
    markOrderAsSeen(orderId);
    navigate(`/delivery/task/${orderId}`);
  };

  if (loading) {
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-10 w-20" />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-16 rounded-xl" />)}
        </div>
        <Skeleton className="h-12 w-full rounded-xl" />
        {[1, 2, 3].map(i => <Skeleton key={i} className="h-48 rounded-xl" />)}
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      {/* New Order Alert Banner */}
      {newOrderAlert && (
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-4 flex items-center gap-3 shadow-lg animate-pulse">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="font-bold">🆕 New Order Received!</p>
            <p className="text-sm text-white/90">Scroll down to see new assignments</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-display text-xl font-bold">My Deliveries</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={refetch}>
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-1" />
            Filter
          </Button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-4 gap-2">
        <div className="bg-blue-500/10 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-blue-600">{orders.length}</p>
          <p className="text-xs text-muted-foreground">Total</p>
        </div>
        <div className="bg-orange-500/10 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-orange-600">{pendingOrders.length}</p>
          <p className="text-xs text-muted-foreground">Pending</p>
        </div>
        <div className="bg-green-500/10 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-green-600">{completedOrders.length}</p>
          <p className="text-xs text-muted-foreground">Done</p>
        </div>
        <div className="bg-red-500/10 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-red-600">{failedOrders.length}</p>
          <p className="text-xs text-muted-foreground">Failed</p>
        </div>
      </div>

      {/* Payment Legend */}
      <Card className="bg-muted/30">
        <CardContent className="p-3">
          <div className="flex items-center justify-around text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span>Paid Online</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-orange-500" />
              <span>Cash on Delivery</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span>Failed/Cancelled</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="completed">Done</TabsTrigger>
          <TabsTrigger value="failed">Failed</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-3 pb-20">
            {filteredOrders.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">No orders found</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {activeTab === 'all' 
                    ? 'Orders will appear here when assigned to you' 
                    : `No ${activeTab} orders`}
                </p>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <DeliveryOrderCard 
                  key={order.id} 
                  order={order}
                  showFullDetails={false}
                  onCardClick={() => handleOrderClick(order.id)}
                />
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DeliveryTasksPage;
