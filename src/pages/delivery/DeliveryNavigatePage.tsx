import React, { useState } from 'react';
import { MapPin, Navigation, Clock, Package, Phone, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

const DeliveryNavigatePage: React.FC = () => {
  const navigate = useNavigate();
  const [optimizedRoute, setOptimizedRoute] = useState(true);

  const pendingDeliveries = [
    {
      id: 1,
      customerName: 'Rahul Sharma',
      address: '123, Green Park, Sector 15',
      distance: '1.2 km',
      time: '5 min',
      status: 'next',
    },
    {
      id: 2,
      customerName: 'Priya Singh',
      address: '456, Rose Garden, Sector 22',
      distance: '2.5 km',
      time: '12 min',
      status: 'pending',
    },
    {
      id: 3,
      customerName: 'Amit Kumar',
      address: '789, Blue Heights, Sector 18',
      distance: '3.8 km',
      time: '18 min',
      status: 'pending',
    },
  ];

  const totalDistance = '7.5 km';
  const totalTime = '35 min';

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Map Placeholder */}
      <div className="h-64 bg-gradient-to-br from-green-100 to-blue-100 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-orange-500 mx-auto mb-2" />
            <p className="text-muted-foreground">Map View</p>
            <p className="text-sm text-muted-foreground">Google Maps integration</p>
          </div>
        </div>
        
        {/* Route Info Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <Card className="shadow-lg">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-lg font-bold text-primary">{totalDistance}</p>
                    <p className="text-xs text-muted-foreground">Total</p>
                  </div>
                  <div className="w-px h-8 bg-border" />
                  <div className="text-center">
                    <p className="text-lg font-bold text-orange-500">{totalTime}</p>
                    <p className="text-xs text-muted-foreground">Est. Time</p>
                  </div>
                  <div className="w-px h-8 bg-border" />
                  <div className="text-center">
                    <p className="text-lg font-bold">{pendingDeliveries.length}</p>
                    <p className="text-xs text-muted-foreground">Stops</p>
                  </div>
                </div>
                <Button size="sm" variant={optimizedRoute ? 'default' : 'outline'} onClick={() => setOptimizedRoute(!optimizedRoute)}>
                  <Navigation className="w-4 h-4 mr-1" />
                  {optimizedRoute ? 'Optimized' : 'Optimize'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Route List */}
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">Delivery Route</h2>
          <Badge variant="outline" className="font-normal">
            {pendingDeliveries.length} stops remaining
          </Badge>
        </div>

        <div className="space-y-2">
          {pendingDeliveries.map((delivery, index) => (
            <Card 
              key={delivery.id} 
              className={`overflow-hidden cursor-pointer transition-all ${
                delivery.status === 'next' ? 'border-orange-300 bg-orange-50/50' : ''
              }`}
              onClick={() => navigate(`/delivery/task/${delivery.id}`)}
            >
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  {/* Step Number */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    delivery.status === 'next' 
                      ? 'bg-orange-500 text-white' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {index + 1}
                  </div>

                  {/* Delivery Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold truncate">{delivery.customerName}</h3>
                      {delivery.status === 'next' && (
                        <Badge className="bg-orange-500 text-xs">Next</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{delivery.address}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {delivery.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {delivery.time}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Start Navigation Button */}
        <Button 
          className="w-full h-12 text-base bg-orange-500 hover:bg-orange-600"
          onClick={() => navigate(`/delivery/task/${pendingDeliveries[0].id}`)}
        >
          <Navigation className="w-5 h-5 mr-2" />
          Start Navigation
        </Button>
      </div>
    </div>
  );
};

export default DeliveryNavigatePage;
