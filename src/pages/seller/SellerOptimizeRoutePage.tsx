import React, { useState } from 'react';
import { ArrowLeft, MapPin, Navigation, Phone, RefreshCw, Truck, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders, mockDeliveryBoys, getUserById } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

const SellerOptimizeRoutePage: React.FC = () => {
  const navigate = useNavigate();
  const [isOptimizing, setIsOptimizing] = useState(false);
  
  const pendingDeliveries = mockOrders.filter((o) => o.status === 'out-for-delivery' || o.status === 'confirmed');

  const handleOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      setIsOptimizing(false);
      toast({
        title: 'Routes Optimized',
        description: 'Delivery routes have been optimized for efficiency.',
      });
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Optimize Routes</h1>
          <p className="text-muted-foreground">{pendingDeliveries.length} deliveries pending</p>
        </div>
        <Button onClick={handleOptimize} disabled={isOptimizing}>
          <RefreshCw className={`w-4 h-4 mr-2 ${isOptimizing ? 'animate-spin' : ''}`} />
          {isOptimizing ? 'Optimizing...' : 'Optimize'}
        </Button>
      </div>

      {/* Map Placeholder */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="h-64 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
          <div className="text-center">
            <Navigation className="w-12 h-12 text-primary mx-auto mb-2" />
            <p className="text-muted-foreground">Route Map</p>
            <p className="text-sm text-muted-foreground">Showing optimized delivery routes</p>
          </div>
        </div>
      </div>

      {/* Route Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-primary">{pendingDeliveries.length}</p>
          <p className="text-xs text-muted-foreground">Stops</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-amber-600">12.5 km</p>
          <p className="text-xs text-muted-foreground">Distance</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-green-600">45 min</p>
          <p className="text-xs text-muted-foreground">Est. Time</p>
        </div>
      </div>

      {/* Delivery Boys */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">Delivery Partners</h3>
        <div className="space-y-3">
          {mockDeliveryBoys.slice(0, 3).map((db) => (
            <div key={db.id} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Truck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{db.name}</p>
                  <p className="text-sm text-muted-foreground">{db.vehicleNumber}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={db.isAvailable ? 'text-green-600' : 'text-amber-600'}>
                  {db.isAvailable ? 'Available' : 'On Route'}
                </Badge>
                <Button size="icon" variant="ghost" onClick={() => window.location.href = `tel:${db.phone}`}>
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optimized Route List */}
      <div>
        <h3 className="font-semibold mb-3">Optimized Delivery Order</h3>
        <div className="space-y-2">
          {pendingDeliveries.map((order, idx) => {
            const customer = getUserById(order.userId);
            return (
              <div key={order.id} className="bg-card rounded-xl p-4 border border-border flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{customer?.name}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{customer?.address?.substring(0, 40)}...</span>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="outline">
                    <Clock className="w-3 h-3 mr-1" />
                    {5 + idx * 8} min
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SellerOptimizeRoutePage;
