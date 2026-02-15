import React from 'react';
import { ArrowLeft, Truck, MapPin, Phone, User, Star, Route, Bell, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockDeliveryBoys, mockOrders } from '@/lib/mock-data';

const SellerDeliveryDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  
  const pendingDeliveries = mockOrders.filter(o => 
    o.status === 'out-for-delivery' || o.status === 'confirmed' || o.status === 'preparing'
  );
  const availableDrivers = mockDeliveryBoys.filter(d => d.isAvailable);
  const busyDrivers = mockDeliveryBoys.filter(d => !d.isAvailable);

  const stats = [
    { label: 'Pending', value: pendingDeliveries.length, color: 'amber' },
    { label: 'In Transit', value: mockOrders.filter(o => o.status === 'out-for-delivery').length, color: 'blue' },
    { label: 'Available Drivers', value: availableDrivers.length, color: 'green' },
    { label: 'Busy Drivers', value: busyDrivers.length, color: 'red' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Delivery Dashboard</h1>
          <p className="text-muted-foreground">Manage all deliveries</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className={`bg-${stat.color}-50 rounded-xl p-4`}>
            <p className={`text-2xl font-bold text-${stat.color}-700`}>{stat.value}</p>
            <p className={`text-sm text-${stat.color}-600`}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-3">
        <Button
          variant="outline"
          className="h-auto py-4 flex flex-col items-center gap-2"
          onClick={() => navigate('/seller/deliveries/optimize')}
        >
          <Route className="w-5 h-5 text-primary" />
          <span className="text-xs">Optimize</span>
        </Button>
        <Button
          variant="outline"
          className="h-auto py-4 flex flex-col items-center gap-2"
          onClick={() => navigate('/seller/deliveries/call')}
        >
          <Phone className="w-5 h-5 text-primary" />
          <span className="text-xs">Call Driver</span>
        </Button>
        <Button
          variant="outline"
          className="h-auto py-4 flex flex-col items-center gap-2"
          onClick={() => navigate('/seller/orders/assign-delivery')}
        >
          <User className="w-5 h-5 text-primary" />
          <span className="text-xs">Assign</span>
        </Button>
      </div>

      {/* Delivery Partners */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg">Delivery Partners</h2>
          <Button size="sm" variant="ghost" onClick={() => navigate('/seller/deliveries/call')}>
            View All
          </Button>
        </div>
        <div className="space-y-2">
          {mockDeliveryBoys.map((driver) => (
            <div key={driver.id} className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{driver.name}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Truck className="w-3 h-3" />
                      <span>{driver.vehicleNumber}</span>
                    </div>
                  </div>
                </div>
                <Badge variant={driver.isAvailable ? 'default' : 'secondary'}>
                  {driver.isAvailable ? 'Available' : 'Busy'}
                </Badge>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    <span>{driver.rating}</span>
                  </div>
                  <span className="text-muted-foreground">{driver.totalDeliveries} deliveries</span>
                </div>
                <Button size="sm" variant="outline" onClick={() => window.location.href = `tel:${driver.phone}`}>
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="space-y-3">
        <h2 className="font-semibold text-lg">Today's Activity</h2>
        <div className="bg-card rounded-xl p-4 border border-border space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
              <Truck className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Order #ord_1 delivered</p>
              <p className="text-xs text-muted-foreground">by Vikram Singh • 10 mins ago</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Order #ord_2 out for delivery</p>
              <p className="text-xs text-muted-foreground">by Ravi Kumar • 25 mins ago</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">3 orders assigned</p>
              <p className="text-xs text-muted-foreground">This morning • 6:00 AM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDeliveryDashboardPage;
