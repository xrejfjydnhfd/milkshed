import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Phone, MessageCircle, MapPin, Clock, User, Bike,
  Package, CheckCircle2, Circle, AlertCircle, Navigation
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { mockOrders, getDeliveryBoyById, getProductById, getSellerById } from '@/lib/mock-data';
import LiveTrackingMap from '@/components/tracking/LiveTrackingMap';

const DailyDeliveryPage: React.FC = () => {
  const navigate = useNavigate();
  const [showMap, setShowMap] = useState(true);

  // Get active delivery
  const activeOrder = mockOrders.find(o => o.status === 'out-for-delivery') || mockOrders[0];
  const deliveryBoy = getDeliveryBoyById(activeOrder.deliveryBoyId || 'del_1');
  const seller = getSellerById(activeOrder.sellerId);

  const estimatedTime = '15 mins';
  const deliveryOTP = '4521';

  const statusSteps = [
    { id: 'confirmed', label: 'Order Confirmed', icon: CheckCircle2, completed: true },
    { id: 'packed', label: 'Packed', icon: Package, completed: true },
    { id: 'out-for-delivery', label: 'Out for Delivery', icon: Bike, completed: true, current: true },
    { id: 'delivered', label: 'Delivered', icon: CheckCircle2, completed: false },
  ];

  const deliveryInstructions = [
    'Ring the doorbell twice',
    'Leave at door if not home',
    'Call before delivery',
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Daily Delivery</h1>
          <p className="text-sm text-muted-foreground">Today's delivery status</p>
        </div>
      </div>

      {/* Live Status Banner */}
      <div className="gradient-hero rounded-2xl p-4 text-primary-foreground">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-card/20 flex items-center justify-center animate-pulse">
            <Bike className="w-5 h-5" />
          </div>
          <div>
            <p className="font-medium">Your order is on the way!</p>
            <p className="text-sm text-primary-foreground/80">Arriving in {estimatedTime}</p>
          </div>
        </div>
        <Progress value={75} className="h-2 bg-card/20" />
      </div>

      {/* Live Map */}
      {showMap && (
        <div className="h-48 rounded-2xl overflow-hidden border border-border">
          <LiveTrackingMap
            deliveryLocation={{ lat: 28.4595, lng: 77.0266 }}
            customerLocation={{ lat: 28.4650, lng: 77.0350 }}
            sellerLocation={{ lat: 28.4520, lng: 77.0200 }}
          />
        </div>
      )}

      {/* Delivery Person Card */}
      <div className="bg-card rounded-2xl border border-border p-4">
        <h3 className="font-semibold mb-3">Delivery Partner</h3>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-7 h-7 text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-semibold">{deliveryBoy?.name}</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Bike className="w-4 h-4" />
              <span>{deliveryBoy?.vehicleNumber}</span>
            </div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-amber text-sm">★</span>
              <span className="text-sm font-medium">{deliveryBoy?.rating}</span>
              <span className="text-xs text-muted-foreground">
                ({deliveryBoy?.totalDeliveries.toLocaleString()} deliveries)
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="icon" variant="outline" className="rounded-full">
              <Phone className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="outline" className="rounded-full">
              <MessageCircle className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* ETA */}
        <div className="mt-4 p-3 bg-secondary/50 rounded-xl flex items-center gap-3">
          <Clock className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-sm">Estimated Delivery Time</p>
            <p className="text-primary font-bold">{estimatedTime}</p>
          </div>
        </div>
      </div>

      {/* Delivery OTP */}
      <div className="bg-amber-light rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-amber-foreground" />
          <div>
            <p className="font-medium text-sm">Delivery OTP</p>
            <p className="font-display font-bold text-2xl tracking-widest">{deliveryOTP}</p>
            <p className="text-xs text-muted-foreground">Share this code with delivery partner</p>
          </div>
        </div>
      </div>

      {/* Order Timeline */}
      <div className="bg-card rounded-2xl border border-border p-4">
        <h3 className="font-semibold mb-4">Order Status</h3>
        <div className="space-y-4">
          {statusSteps.map((step, idx) => (
            <div key={step.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step.completed ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                } ${step.current ? 'ring-2 ring-primary ring-offset-2' : ''}`}>
                  <step.icon className="w-4 h-4" />
                </div>
                {idx < statusSteps.length - 1 && (
                  <div className={`w-0.5 h-8 ${step.completed ? 'bg-primary' : 'bg-border'}`} />
                )}
              </div>
              <div>
                <p className={`font-medium text-sm ${step.current ? 'text-primary' : ''}`}>
                  {step.label}
                </p>
                {step.current && (
                  <p className="text-xs text-muted-foreground">In progress...</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery Instructions */}
      <div className="bg-card rounded-2xl border border-border p-4">
        <h3 className="font-semibold mb-3">Delivery Instructions</h3>
        <div className="space-y-2">
          {deliveryInstructions.map((instruction, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>{instruction}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Order Details */}
      <div className="bg-card rounded-2xl border border-border p-4">
        <h3 className="font-semibold mb-3">Order Details</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-dairy-green-light flex items-center justify-center">
              <span className="text-xl">🥛</span>
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{seller?.name}</p>
              <p className="text-xs text-muted-foreground">
                {activeOrder.items.length} items • ₹{activeOrder.totalAmount}
              </p>
            </div>
            <Badge variant="secondary">Today</Badge>
          </div>
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{activeOrder.deliveryAddress}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button 
          variant="outline" 
          className="flex-1"
          onClick={() => navigate(`/app/orders/${activeOrder.id}/track`)}
        >
          <Navigation className="w-4 h-4 mr-2" />
          Track on Map
        </Button>
        <Button 
          className="flex-1"
          onClick={() => navigate(`/app/orders/${activeOrder.id}/invoice`)}
        >
          View Invoice
        </Button>
      </div>
    </div>
  );
};

export default DailyDeliveryPage;
