import React, { useState } from 'react';
import { Search, Filter, Package, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockOrders, getUserById, getProductById, Order } from '@/lib/mock-data';

const SellerOrdersPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('today');

  const todayOrders = mockOrders.filter(o => o.status === 'pending' || o.status === 'confirmed');
  const completedOrders = mockOrders.filter(o => o.status === 'delivered');
  const cancelledOrders = mockOrders.filter(o => o.status === 'cancelled');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'confirmed': return <Package className="w-4 h-4" />;
      case 'out-for-delivery': return <Truck className="w-4 h-4" />;
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'out-for-delivery': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const OrderCard = ({ order }: { order: Order }) => {
    const customer = getUserById(order.userId);
    return (
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="font-semibold">Order #{order.id.slice(-6)}</p>
            <p className="text-sm text-muted-foreground">{customer?.name || 'Customer'}</p>
          </div>
          <Badge className={getStatusColor(order.status)}>
            {getStatusIcon(order.status)}
            <span className="ml-1 capitalize">{order.status.replace('-', ' ')}</span>
          </Badge>
        </div>
        <div className="space-y-2 mb-3">
          {order.items.map((item, idx) => {
            const product = getProductById(item.productId);
            return (
              <div key={idx} className="flex justify-between text-sm">
                <span>{product?.name || 'Product'} x{item.quantity}</span>
                <span className="font-medium">₹{item.price * item.quantity}</span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <p className="font-semibold">Total: ₹{order.totalAmount}</p>
          <div className="flex gap-2">
            {order.status === 'pending' && (
              <>
                <Button size="sm" variant="outline">Reject</Button>
                <Button size="sm">Accept</Button>
              </>
            )}
            {order.status === 'confirmed' && (
              <Button size="sm">Assign Delivery</Button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Orders</h1>
        <p className="text-muted-foreground">Manage your daily orders</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl p-4 border border-border">
          <p className="text-sm text-muted-foreground">Today's Orders</p>
          <p className="text-2xl font-bold text-primary">{todayOrders.length}</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{mockOrders.filter(o => o.status === 'pending').length}</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border">
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="text-2xl font-bold text-green-600">{completedOrders.length}</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border">
          <p className="text-sm text-muted-foreground">Today's Revenue</p>
          <p className="text-2xl font-bold">₹{todayOrders.reduce((sum, o) => sum + o.totalAmount, 0)}</p>
        </div>
      </div>

      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="today">Today ({todayOrders.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedOrders.length})</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled ({cancelledOrders.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="today" className="space-y-4 mt-4">
          {todayOrders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
        </TabsContent>
        <TabsContent value="completed" className="space-y-4 mt-4">
          {completedOrders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
        </TabsContent>
        <TabsContent value="cancelled" className="space-y-4 mt-4">
          {cancelledOrders.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No cancelled orders</p>
          ) : (
            cancelledOrders.map(order => (
              <OrderCard key={order.id} order={order} />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SellerOrdersPage;
