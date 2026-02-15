import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ShoppingBag, MapPin, Calendar, Download, Star, RotateCcw, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useFirebaseAuth } from '@/hooks/useFirebaseAuth';
import { useFirebaseOrders } from '@/hooks/useFirebaseDatabase';
import { toast } from 'sonner';

const MyOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  
  const { user, loading: authLoading } = useFirebaseAuth();
  const { orders, loading: ordersLoading } = useFirebaseOrders(user?.uid, 'customer');

  const isLoading = authLoading || ordersLoading;

  const filteredOrders = orders.filter((order) => {
    if (activeTab !== 'all') {
      if (activeTab === 'active' && !['pending', 'accepted', 'preparing', 'out_for_delivery'].includes(order.orderStatus)) return false;
      if (activeTab === 'completed' && order.orderStatus !== 'delivered') return false;
      if (activeTab === 'cancelled' && order.orderStatus !== 'cancelled') return false;
    }
    if (searchQuery && !order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getStatusConfig = (status: string) => {
    const configs: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      'pending': { label: 'Pending', variant: 'secondary' },
      'accepted': { label: 'Confirmed', variant: 'default' },
      'preparing': { label: 'Preparing', variant: 'default' },
      'out_for_delivery': { label: 'Out for Delivery', variant: 'default' },
      'delivered': { label: 'Delivered', variant: 'outline' },
      'cancelled': { label: 'Cancelled', variant: 'destructive' },
    };
    return configs[status] || { label: status, variant: 'secondary' as const };
  };

  const handleTrackOrder = (orderId: string) => {
    navigate(`/app/orders/${orderId}/track`);
  };

  const handleDownloadInvoice = (orderId: string) => {
    toast.success(`Invoice for ${orderId} has been downloaded`);
  };

  const handleReorder = (orderId: string) => {
    toast.success('Previous order items have been added to your cart');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="space-y-6 animate-fade-in pb-8">
        <div>
          <h1 className="font-display font-bold text-2xl">My Orders</h1>
          <p className="text-muted-foreground text-sm">View and manage your orders</p>
        </div>
        <div className="text-center py-12">
          <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-4">Please login to view your orders</p>
          <Button onClick={() => navigate('/auth')}>Login</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div>
        <h1 className="font-display font-bold text-2xl">My Orders</h1>
        <p className="text-muted-foreground text-sm">View and manage your orders</p>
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
        <TabsList className="w-full">
          <TabsTrigger value="all" className="flex-1">All</TabsTrigger>
          <TabsTrigger value="active" className="flex-1">Active</TabsTrigger>
          <TabsTrigger value="completed" className="flex-1">Completed</TabsTrigger>
          <TabsTrigger value="cancelled" className="flex-1">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No orders found</p>
            </div>
          ) : (
            filteredOrders.map((order, index) => {
              const statusConfig = getStatusConfig(order.orderStatus);
              const orderDate = new Date(order.createdAt);
              
              return (
                <div
                  key={order.id}
                  className="bg-card rounded-xl border border-border p-4 space-y-4 animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{order.orderNumber}</p>
                      <p className="text-sm text-muted-foreground">{order.sellerName}</p>
                    </div>
                    <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
                  </div>

                  {/* Items */}
                  <div className="space-y-2">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span>{item.productName} x{item.quantity}</span>
                        <span className="font-medium">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Address & Time */}
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">
                        {order.deliveryAddress.houseNo}, {order.deliveryAddress.area}, {order.deliveryAddress.city}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      <span>{orderDate.toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <p className="font-display font-bold text-lg text-primary">₹{order.totalAmount}</p>
                    <div className="flex gap-2">
                      {order.orderStatus === 'out_for_delivery' && (
                        <Button size="sm" onClick={() => handleTrackOrder(order.id)}>
                          Track Order
                        </Button>
                      )}
                      {order.orderStatus === 'delivered' && (
                        <>
                          <Button variant="outline" size="sm" onClick={() => handleDownloadInvoice(order.orderNumber)}>
                            <Download className="w-3 h-3 mr-1" />
                            Invoice
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleReorder(order.id)}>
                            <RotateCcw className="w-3 h-3 mr-1" />
                            Reorder
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Star className="w-3 h-3 mr-1" />
                            Rate
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MyOrdersPage;
