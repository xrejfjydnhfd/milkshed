import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, MessageCircle, MapPin, Clock, Package, CheckCircle, Truck, Home, User, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import LiveTrackingMap from '@/components/tracking/LiveTrackingMap';

interface TrackingStep {
  id: string;
  title: string;
  description: string;
  time: string;
  completed: boolean;
  current: boolean;
  icon: React.ReactNode;
}

const OrderTrackingPage: React.FC = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [estimatedTime, setEstimatedTime] = useState(12);

  // Simulated locations (Delhi area coordinates)
  const sellerLocation = { lat: 28.6139, lng: 77.2090 };
  const customerLocation = { lat: 28.6280, lng: 77.2190 };
  const [deliveryLocation, setDeliveryLocation] = useState({ lat: 28.6200, lng: 77.2130 });

  // Simulate delivery movement
  useEffect(() => {
    const interval = setInterval(() => {
      setEstimatedTime((prev) => Math.max(0, prev - 1));
      setDeliveryLocation((prev) => ({
        lat: prev.lat + (customerLocation.lat - prev.lat) * 0.05,
        lng: prev.lng + (customerLocation.lng - prev.lng) * 0.05,
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const order = {
    id: orderId || 'ORD001',
    items: [
      { name: 'Full Cream Milk 1L', quantity: 2, price: 70 },
      { name: 'Paneer 200g', quantity: 1, price: 80 },
    ],
    total: 220,
    sellerName: 'Fresh Dairy Farm',
    deliveryAddress: '123, Green Park, Sector 15, Gurugram',
  };

  const deliveryPartner = {
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    rating: 4.8,
    totalDeliveries: 2456,
    vehicleNumber: 'DL 01 AB 1234',
    photo: '',
  };

  const trackingSteps: TrackingStep[] = [
    {
      id: 'confirmed',
      title: 'Order Confirmed',
      description: 'Your order has been placed successfully',
      time: '6:00 AM',
      completed: true,
      current: false,
      icon: <CheckCircle className="w-5 h-5" />,
    },
    {
      id: 'preparing',
      title: 'Order Picked Up',
      description: 'Delivery partner picked up your order',
      time: '6:15 AM',
      completed: true,
      current: false,
      icon: <Package className="w-5 h-5" />,
    },
    {
      id: 'on_way',
      title: 'On The Way',
      description: 'Your order is on the way to you',
      time: '6:18 AM',
      completed: false,
      current: true,
      icon: <Truck className="w-5 h-5" />,
    },
    {
      id: 'delivered',
      title: 'Delivered',
      description: 'Order delivered to your doorstep',
      time: `Est. 6:${30 + estimatedTime} AM`,
      completed: false,
      current: false,
      icon: <Home className="w-5 h-5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate(-1)} 
            className="text-primary-foreground hover:bg-primary-foreground/20"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-bold">Track Order</h1>
            <p className="text-sm opacity-80">#{order.id}</p>
          </div>
          <Badge className="bg-primary-foreground/20 text-primary-foreground">
            Live
          </Badge>
        </div>
      </header>

      {/* Live Map */}
      <div className="h-64 relative">
        <LiveTrackingMap
          deliveryLocation={deliveryLocation}
          customerLocation={customerLocation}
          sellerLocation={sellerLocation}
          isMoving={true}
        />
        
        {/* ETA Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <Card className="bg-card/95 backdrop-blur">
            <CardContent className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Estimated Arrival</p>
                  <p className="font-bold text-lg">{estimatedTime} mins</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Distance</p>
                <p className="font-semibold">1.2 km</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Delivery Partner Card */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-14 h-14">
                <AvatarImage src={deliveryPartner.photo} />
                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                  {deliveryPartner.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold">{deliveryPartner.name}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>{deliveryPartner.rating}</span>
                  <span>•</span>
                  <span>{deliveryPartner.totalDeliveries} deliveries</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Vehicle: {deliveryPartner.vehicleNumber}
                </p>
              </div>
              <div className="flex gap-2">
                <Button size="icon" variant="outline" className="rounded-full">
                  <MessageCircle className="w-4 h-4" />
                </Button>
                <Button size="icon" className="rounded-full bg-green-500 hover:bg-green-600">
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tracking Timeline */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-4">Order Status</h3>
            <div className="relative">
              {trackingSteps.map((step, index) => (
                <div key={step.id} className="flex gap-4 pb-6 last:pb-0">
                  {/* Timeline line */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step.completed 
                        ? 'bg-green-500 text-white' 
                        : step.current 
                          ? 'bg-primary text-primary-foreground animate-pulse' 
                          : 'bg-muted text-muted-foreground'
                    }`}>
                      {step.icon}
                    </div>
                    {index < trackingSteps.length - 1 && (
                      <div className={`w-0.5 flex-1 mt-2 ${
                        step.completed ? 'bg-green-500' : 'bg-muted'
                      }`} />
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <div className="flex items-center justify-between">
                      <h4 className={`font-medium ${step.current ? 'text-primary' : ''}`}>
                        {step.title}
                      </h4>
                      <span className="text-sm text-muted-foreground">{step.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                    {step.current && (
                      <Badge className="mt-2 bg-primary/10 text-primary">
                        In Progress
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Order Summary</h3>
            <div className="space-y-2">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span>{item.quantity}x {item.name}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
              <div className="border-t pt-2 mt-2 flex justify-between font-bold">
                <span>Total</span>
                <span className="text-primary">₹{order.total}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Delivery Address */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium">Delivery Address</h4>
                <p className="text-sm text-muted-foreground">{order.deliveryAddress}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Help Section */}
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1">
            Need Help?
          </Button>
          <Button variant="outline" className="flex-1 text-red-500 border-red-200 hover:bg-red-50">
            Cancel Order
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
