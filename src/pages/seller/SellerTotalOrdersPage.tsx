import React, { useState } from 'react';
import { ArrowLeft, Search, Package, Download, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';
import { mockOrders, getUserById, getProductById } from '@/lib/mock-data';

const SellerTotalOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const orders = mockOrders.filter(o => o.sellerId === 'sel_1');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'out-for-delivery': return 'bg-purple-100 text-purple-800';
      default: return 'bg-secondary text-foreground';
    }
  };

  const filterOrders = () => {
    let filtered = orders;
    if (activeTab !== 'all') {
      filtered = orders.filter(o => o.status === activeTab);
    }
    if (searchQuery) {
      filtered = filtered.filter(order => {
        const customer = getUserById(order.userId);
        return customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.id.toLowerCase().includes(searchQuery.toLowerCase());
      });
    }
    return filtered;
  };

  const filteredOrders = filterOrders();
  const totalRevenue = orders.filter(o => o.status === 'delivered').reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">All Orders</h1>
          <p className="text-muted-foreground">{orders.length} total orders</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-primary/10 rounded-xl p-4">
          <p className="text-2xl font-bold text-primary">{orders.length}</p>
          <p className="text-sm text-muted-foreground">Total Orders</p>
        </div>
        <div className="bg-green-100 rounded-xl p-4">
          <p className="text-2xl font-bold text-green-700">₹{totalRevenue}</p>
          <p className="text-sm text-green-600">Revenue</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search orders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="confirmed">Active</TabsTrigger>
          <TabsTrigger value="delivered">Done</TabsTrigger>
          <TabsTrigger value="cancelled">Cancel</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-3">
            {filteredOrders.map((order) => {
              const customer = getUserById(order.userId);
              return (
                <div key={order.id} className="bg-card rounded-xl p-4 border border-border">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold">Order #{order.id.slice(-6)}</p>
                      <p className="text-sm text-muted-foreground">{customer?.name}</p>
                    </div>
                    <Badge className={getStatusColor(order.status)}>
                      {order.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  <div className="space-y-1 mb-3">
                    {order.items.slice(0, 2).map((item, idx) => {
                      const product = getProductById(item.productId);
                      return (
                        <div key={idx} className="flex justify-between text-sm">
                          <span>{product?.name} x{item.quantity}</span>
                          <span>₹{item.price * item.quantity}</span>
                        </div>
                      );
                    })}
                    {order.items.length > 2 && (
                      <p className="text-sm text-muted-foreground">+{order.items.length - 2} more items</p>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div>
                      <p className="font-bold text-primary">₹{order.totalAmount}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Button size="sm" variant="outline">View</Button>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {filteredOrders.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No orders found</p>
        </div>
      )}
    </div>
  );
};

export default SellerTotalOrdersPage;
