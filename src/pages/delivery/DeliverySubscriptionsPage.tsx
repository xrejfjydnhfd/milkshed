import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, MapPin, Phone, User, Package, Bell, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const DeliverySubscriptionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('today');

  const subscriptionDeliveries = {
    today: [
      {
        id: '1',
        customer: 'Rahul Sharma',
        phone: '9876543210',
        address: 'House 45, Sector 15, Siwan',
        product: 'Doodh (Milk)',
        quantity: '1L',
        timeSlot: 'Morning (6-8 AM)',
        status: 'pending',
        subscriptionType: 'Daily',
      },
      {
        id: '2',
        customer: 'Priya Singh',
        phone: '9876543211',
        address: 'Flat 302, Green Heights, Siwan',
        product: 'Dahi (Curd)',
        quantity: '500g',
        timeSlot: 'Morning (6-8 AM)',
        status: 'delivered',
        subscriptionType: 'Alternate Days',
      },
      {
        id: '3',
        customer: 'Amit Kumar',
        phone: '9876543212',
        address: 'Shop 12, Main Market, Siwan',
        product: 'Paneer',
        quantity: '250g',
        timeSlot: 'Evening (5-7 PM)',
        status: 'pending',
        subscriptionType: 'Weekly',
      },
    ],
    upcoming: [
      {
        id: '4',
        customer: 'Sneha Gupta',
        phone: '9876543213',
        address: 'Villa 8, Garden Colony, Siwan',
        product: 'Ghee',
        quantity: '500ml',
        timeSlot: 'Morning (8-10 AM)',
        status: 'scheduled',
        subscriptionType: 'Monthly',
        nextDelivery: 'Tomorrow',
      },
      {
        id: '5',
        customer: 'Vikram Joshi',
        phone: '9876543214',
        address: 'House 23, Civil Lines, Siwan',
        product: 'Doodh (Milk)',
        quantity: '2L',
        timeSlot: 'Morning (6-8 AM)',
        status: 'scheduled',
        subscriptionType: 'Daily',
        nextDelivery: 'Tomorrow',
      },
    ],
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return <Badge className="bg-green-500">Delivered</Badge>;
      case 'pending':
        return <Badge className="bg-orange-500">Pending</Badge>;
      case 'scheduled':
        return <Badge variant="secondary">Scheduled</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getTimeSlotBadge = (slot: string) => {
    if (slot.includes('Morning')) {
      return <Badge className="bg-amber-100 text-amber-700">🌅 {slot}</Badge>;
    }
    return <Badge className="bg-purple-100 text-purple-700">🌆 {slot}</Badge>;
  };

  const handleStartDelivery = (id: string) => {
    navigate(`/delivery/task/${id}`);
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-xl">Subscription Deliveries</h1>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-4">
            <Calendar className="w-8 h-8 mb-2 opacity-80" />
            <p className="text-2xl font-bold">{subscriptionDeliveries.today.length}</p>
            <p className="text-sm text-white/80">Today's Subscriptions</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-4">
            <Bell className="w-8 h-8 mb-2 opacity-80" />
            <p className="text-2xl font-bold">{subscriptionDeliveries.upcoming.length}</p>
            <p className="text-sm text-white/80">Upcoming</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="today">Today's Schedule</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="mt-4 space-y-3">
          {subscriptionDeliveries.today.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No subscription deliveries today</p>
              </CardContent>
            </Card>
          ) : (
            subscriptionDeliveries.today.map((delivery) => (
              <Card key={delivery.id} className={delivery.status === 'delivered' ? 'opacity-60' : ''}>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                        <User className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium">{delivery.customer}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {delivery.phone}
                        </p>
                      </div>
                    </div>
                    {getStatusBadge(delivery.status)}
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">{delivery.address}</p>
                  </div>

                  <div className="flex items-center justify-between bg-muted/50 rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-orange-500" />
                      <span className="font-medium">{delivery.product}</span>
                      <span className="text-muted-foreground">x {delivery.quantity}</span>
                    </div>
                    <Badge variant="outline">{delivery.subscriptionType}</Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    {getTimeSlotBadge(delivery.timeSlot)}
                    {delivery.status === 'pending' && (
                      <Button 
                        size="sm" 
                        className="bg-orange-500 hover:bg-orange-600"
                        onClick={() => handleStartDelivery(delivery.id)}
                      >
                        Start Delivery
                      </Button>
                    )}
                    {delivery.status === 'delivered' && (
                      <div className="flex items-center gap-1 text-green-600 text-sm">
                        <CheckCircle className="w-4 h-4" />
                        Completed
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="upcoming" className="mt-4 space-y-3">
          {subscriptionDeliveries.upcoming.map((delivery) => (
            <Card key={delivery.id}>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{delivery.customer}</p>
                      <p className="text-sm text-muted-foreground">{delivery.phone}</p>
                    </div>
                  </div>
                  <Badge variant="secondary">{delivery.nextDelivery}</Badge>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{delivery.address}</p>
                </div>

                <div className="flex items-center justify-between bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-blue-500" />
                    <span className="font-medium">{delivery.product}</span>
                    <span className="text-muted-foreground">x {delivery.quantity}</span>
                  </div>
                  <Badge variant="outline">{delivery.subscriptionType}</Badge>
                </div>

                {getTimeSlotBadge(delivery.timeSlot)}
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Info Card */}
      <Card className="bg-purple-50 border-purple-200">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <Bell className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-purple-800">Subscription Reminders</p>
              <p className="text-xs text-purple-700 mt-1">
                You'll receive push notifications 30 minutes before each scheduled subscription delivery.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeliverySubscriptionsPage;
