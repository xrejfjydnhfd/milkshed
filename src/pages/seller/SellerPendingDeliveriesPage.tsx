import React, { useState } from 'react';
import { ArrowLeft, Search, Truck, MapPin, Clock, Phone, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders, getUserById, getProductById, getDeliveryBoyById } from '@/lib/mock-data';

const SellerPendingDeliveriesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const pendingDeliveries = mockOrders.filter(o => 
    (o.status === 'confirmed' || o.status === 'preparing' || o.status === 'out-for-delivery') &&
    o.sellerId === 'sel_1'
  );

  const filteredDeliveries = pendingDeliveries.filter(order => {
    const customer = getUserById(order.userId);
    return customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'preparing': return 'bg-amber-100 text-amber-800';
      case 'out-for-delivery': return 'bg-green-100 text-green-800';
      default: return 'bg-secondary text-foreground';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Pending Deliveries</h1>
          <p className="text-muted-foreground">{pendingDeliveries.length} deliveries pending</p>
        </div>
        <Button onClick={() => navigate('/seller/deliveries/optimize')}>
          <Truck className="w-4 h-4 mr-2" />
          Optimize
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-blue-100 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-blue-700">
            {pendingDeliveries.filter(o => o.status === 'confirmed').length}
          </p>
          <p className="text-xs text-blue-600">Confirmed</p>
        </div>
        <div className="bg-amber-100 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-amber-700">
            {pendingDeliveries.filter(o => o.status === 'preparing').length}
          </p>
          <p className="text-xs text-amber-600">Preparing</p>
        </div>
        <div className="bg-green-100 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-green-700">
            {pendingDeliveries.filter(o => o.status === 'out-for-delivery').length}
          </p>
          <p className="text-xs text-green-600">Out for Delivery</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search deliveries..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-3">
        {filteredDeliveries.map((order) => {
          const customer = getUserById(order.userId);
          const deliveryBoy = order.deliveryBoyId ? getDeliveryBoyById(order.deliveryBoyId) : null;
          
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

              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <span className="text-muted-foreground">{order.deliveryAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </span>
                </div>
              </div>

              {deliveryBoy ? (
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">{deliveryBoy.name}</span>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => window.location.href = `tel:${deliveryBoy.phone}`}>
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div className="mt-3 pt-3 border-t border-border">
                  <Button size="sm" className="w-full" onClick={() => navigate('/seller/orders/assign-delivery')}>
                    Assign Delivery Partner
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredDeliveries.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Truck className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No pending deliveries</p>
        </div>
      )}
    </div>
  );
};

export default SellerPendingDeliveriesPage;
