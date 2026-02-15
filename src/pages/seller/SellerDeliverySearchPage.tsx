import React, { useState } from 'react';
import { ArrowLeft, Search, Truck, MapPin, Clock, User, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders, mockDeliveryBoys, getUserById, getDeliveryBoyById } from '@/lib/mock-data';

const SellerDeliverySearchPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'orders' | 'drivers'>('orders');

  const deliveryOrders = mockOrders.filter(o => 
    o.status === 'out-for-delivery' || o.deliveryBoyId
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'out-for-delivery': return 'bg-blue-100 text-blue-800';
      case 'confirmed': return 'bg-amber-100 text-amber-800';
      default: return 'bg-secondary text-foreground';
    }
  };

  const filteredOrders = searchQuery ? deliveryOrders.filter(order => {
    const customer = getUserById(order.userId);
    const driver = order.deliveryBoyId ? getDeliveryBoyById(order.deliveryBoyId) : null;
    return customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
  }) : deliveryOrders;

  const filteredDrivers = searchQuery ? mockDeliveryBoys.filter(driver =>
    driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    driver.vehicleNumber.toLowerCase().includes(searchQuery.toLowerCase())
  ) : mockDeliveryBoys;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Search Deliveries</h1>
          <p className="text-muted-foreground">Find orders and drivers</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder={searchType === 'orders' ? "Search orders, customers..." : "Search drivers..."}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          autoFocus
        />
      </div>

      <div className="flex gap-2">
        <Button
          variant={searchType === 'orders' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSearchType('orders')}
        >
          <Truck className="w-4 h-4 mr-2" />
          Orders
        </Button>
        <Button
          variant={searchType === 'drivers' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSearchType('drivers')}
        >
          <User className="w-4 h-4 mr-2" />
          Drivers
        </Button>
      </div>

      {searchType === 'orders' && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {filteredOrders.length} delivery orders
          </p>
          {filteredOrders.map((order) => {
            const customer = getUserById(order.userId);
            const driver = order.deliveryBoyId ? getDeliveryBoyById(order.deliveryBoyId) : null;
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
                <div className="flex items-start gap-2 text-sm text-muted-foreground mb-3">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  <span>{order.deliveryAddress}</span>
                </div>
                {driver && (
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">{driver.name}</span>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => window.location.href = `tel:${driver.phone}`}>
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {searchType === 'drivers' && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {filteredDrivers.length} delivery partners
          </p>
          {filteredDrivers.map((driver) => (
            <div key={driver.id} className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{driver.name}</p>
                    <p className="text-sm text-muted-foreground">{driver.vehicleNumber}</p>
                  </div>
                </div>
                <Badge variant={driver.isAvailable ? 'default' : 'secondary'}>
                  {driver.isAvailable ? 'Available' : 'Busy'}
                </Badge>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-sm text-muted-foreground">{driver.totalDeliveries} deliveries</span>
                <Button size="sm" onClick={() => window.location.href = `tel:${driver.phone}`}>
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {((searchType === 'orders' && filteredOrders.length === 0) ||
        (searchType === 'drivers' && filteredDrivers.length === 0)) && searchQuery && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Truck className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No results found for "{searchQuery}"</p>
        </div>
      )}
    </div>
  );
};

export default SellerDeliverySearchPage;
