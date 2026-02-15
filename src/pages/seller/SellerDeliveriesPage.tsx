import React, { useState } from 'react';
import { Truck, User, MapPin, Phone, Clock, CheckCircle, Package, Filter, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface DeliveryBoy {
  id: string;
  name: string;
  phone: string;
  status: 'online' | 'offline' | 'busy';
  currentOrders: number;
  todayDeliveries: number;
  rating: number;
}

interface Delivery {
  id: string;
  orderId: string;
  customerName: string;
  address: string;
  items: string;
  amount: number;
  status: 'pending' | 'assigned' | 'picked' | 'delivered';
  deliveryBoyId?: string;
  timeSlot: string;
}

const SellerDeliveriesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const [searchQuery, setSearchQuery] = useState('');

  const deliveryBoys: DeliveryBoy[] = [
    { id: '1', name: 'Rajesh Kumar', phone: '9876543210', status: 'online', currentOrders: 2, todayDeliveries: 8, rating: 4.8 },
    { id: '2', name: 'Amit Singh', phone: '9876543211', status: 'busy', currentOrders: 3, todayDeliveries: 6, rating: 4.5 },
    { id: '3', name: 'Suresh Patel', phone: '9876543212', status: 'offline', currentOrders: 0, todayDeliveries: 5, rating: 4.7 },
  ];

  const deliveries: Delivery[] = [
    {
      id: 'DEL001',
      orderId: 'ORD001',
      customerName: 'Rahul Sharma',
      address: '123, Green Park, Sector 15',
      items: '2L Full Cream Milk, 500g Paneer',
      amount: 280,
      status: 'pending',
      timeSlot: '6:00 AM - 8:00 AM',
    },
    {
      id: 'DEL002',
      orderId: 'ORD002',
      customerName: 'Priya Singh',
      address: '456, Rose Garden, Sector 22',
      items: '1L Toned Milk, 1kg Curd',
      amount: 150,
      status: 'assigned',
      deliveryBoyId: '1',
      timeSlot: '6:00 AM - 8:00 AM',
    },
    {
      id: 'DEL003',
      orderId: 'ORD003',
      customerName: 'Amit Kumar',
      address: '789, Blue Heights, Sector 18',
      items: '1L Double Toned Milk',
      amount: 65,
      status: 'picked',
      deliveryBoyId: '2',
      timeSlot: '8:00 AM - 10:00 AM',
    },
    {
      id: 'DEL004',
      orderId: 'ORD004',
      customerName: 'Sneha Patel',
      address: '321, Lake View, Sector 25',
      items: '1L Full Cream Milk',
      amount: 70,
      status: 'delivered',
      deliveryBoyId: '1',
      timeSlot: '6:00 AM - 8:00 AM',
    },
  ];

  const getStatusBadge = (status: Delivery['status']) => {
    const statusConfig = {
      pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700' },
      assigned: { label: 'Assigned', className: 'bg-blue-100 text-blue-700' },
      picked: { label: 'Out for Delivery', className: 'bg-orange-100 text-orange-700' },
      delivered: { label: 'Delivered', className: 'bg-green-100 text-green-700' },
    };
    const config = statusConfig[status];
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getDeliveryBoyName = (id?: string) => {
    if (!id) return null;
    return deliveryBoys.find(db => db.id === id)?.name || 'Unknown';
  };

  const filteredDeliveries = deliveries.filter(d => {
    if (activeTab !== 'all' && d.status !== activeTab) return false;
    if (searchQuery && !d.customerName.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Delivery Management</h1>
        <Button>
          <Truck className="w-4 h-4 mr-2" />
          Optimize Routes
        </Button>
      </div>

      {/* Delivery Boys Status */}
      <div className="grid md:grid-cols-3 gap-4">
        {deliveryBoys.map((boy) => (
          <Card key={boy.id}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  boy.status === 'online' ? 'bg-green-100' : boy.status === 'busy' ? 'bg-orange-100' : 'bg-gray-100'
                }`}>
                  <User className={`w-6 h-6 ${
                    boy.status === 'online' ? 'text-green-600' : boy.status === 'busy' ? 'text-orange-600' : 'text-gray-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{boy.name}</h3>
                    <Badge variant={boy.status === 'online' ? 'default' : 'secondary'} className="text-xs capitalize">
                      {boy.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {boy.currentOrders} active • {boy.todayDeliveries} today • ⭐ {boy.rating}
                  </p>
                </div>
                <Button size="sm" variant="ghost">
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Deliveries List */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Today's Deliveries</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search customer..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-48"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="all">All ({deliveries.length})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({deliveries.filter(d => d.status === 'pending').length})</TabsTrigger>
              <TabsTrigger value="assigned">Assigned ({deliveries.filter(d => d.status === 'assigned').length})</TabsTrigger>
              <TabsTrigger value="picked">In Transit ({deliveries.filter(d => d.status === 'picked').length})</TabsTrigger>
              <TabsTrigger value="delivered">Delivered ({deliveries.filter(d => d.status === 'delivered').length})</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              <div className="space-y-3">
                {filteredDeliveries.map((delivery) => (
                  <div key={delivery.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">#{delivery.orderId}</span>
                        {getStatusBadge(delivery.status)}
                      </div>
                      <p className="font-medium">{delivery.customerName}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {delivery.address}
                      </p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {delivery.timeSlot}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">₹{delivery.amount}</p>
                      <p className="text-sm text-muted-foreground">{delivery.items}</p>
                      {delivery.deliveryBoyId && (
                        <p className="text-sm mt-1">
                          <Truck className="w-3 h-3 inline mr-1" />
                          {getDeliveryBoyName(delivery.deliveryBoyId)}
                        </p>
                      )}
                    </div>
                    <div>
                      {delivery.status === 'pending' && (
                        <Select>
                          <SelectTrigger className="w-40">
                            <SelectValue placeholder="Assign to..." />
                          </SelectTrigger>
                          <SelectContent>
                            {deliveryBoys.filter(b => b.status !== 'offline').map((boy) => (
                              <SelectItem key={boy.id} value={boy.id}>
                                {boy.name} ({boy.currentOrders} orders)
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      {delivery.status === 'delivered' && (
                        <CheckCircle className="w-6 h-6 text-green-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default SellerDeliveriesPage;
