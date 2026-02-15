import React, { useState } from 'react';
import { ArrowLeft, Search, MapPin, Phone, Package, Clock, CheckCircle, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

const todayDeliveries = [
  {
    id: '1',
    orderNumber: 'ORD202402041234',
    customerName: 'Rahul Sharma',
    phone: '+91 98765 43210',
    address: '123, Green Valley Apartments, Sector 15, Gurgaon',
    items: [{ name: 'Full Cream Milk', qty: 2 }, { name: 'Fresh Curd', qty: 1 }],
    amount: 181,
    status: 'pending',
    deliveryBoy: 'Vikram Singh',
    timeSlot: '6:00 - 7:00 AM',
  },
  {
    id: '2',
    orderNumber: 'ORD202402041235',
    customerName: 'Priya Patel',
    phone: '+91 98765 43211',
    address: '456, Sunrise Tower, MG Road',
    items: [{ name: 'A2 Organic Milk', qty: 1 }],
    amount: 95,
    status: 'out-for-delivery',
    deliveryBoy: 'Ravi Kumar',
    timeSlot: '7:00 - 8:00 AM',
  },
  {
    id: '3',
    orderNumber: 'ORD202402041236',
    customerName: 'Amit Kumar',
    phone: '+91 98765 43212',
    address: '789, Palm Heights, Andheri West',
    items: [{ name: 'Toned Milk', qty: 2 }, { name: 'Paneer', qty: 1 }],
    amount: 432,
    status: 'delivered',
    deliveryBoy: 'Sunil Verma',
    timeSlot: '5:30 - 6:30 AM',
  },
];

const SellerTodayDeliveriesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDeliveries = todayDeliveries.filter((d) =>
    d.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.phone.includes(searchQuery)
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'out-for-delivery': return <Truck className="w-4 h-4" />;
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'out-for-delivery': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Today's Deliveries</h1>
          <p className="text-muted-foreground">{todayDeliveries.length} deliveries scheduled</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-yellow-600">
            {todayDeliveries.filter(d => d.status === 'pending').length}
          </p>
          <p className="text-sm text-muted-foreground">Pending</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-blue-600">
            {todayDeliveries.filter(d => d.status === 'out-for-delivery').length}
          </p>
          <p className="text-sm text-muted-foreground">In Transit</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-green-600">
            {todayDeliveries.filter(d => d.status === 'delivered').length}
          </p>
          <p className="text-sm text-muted-foreground">Delivered</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search by customer name, phone, order..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-4">
        {filteredDeliveries.map((delivery) => (
          <div key={delivery.id} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-semibold">{delivery.customerName}</p>
                <p className="text-sm text-muted-foreground">{delivery.orderNumber}</p>
              </div>
              <Badge className={getStatusColor(delivery.status)}>
                {getStatusIcon(delivery.status)}
                <span className="ml-1 capitalize">{delivery.status.replace('-', ' ')}</span>
              </Badge>
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span>{delivery.timeSlot}</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                <span className="text-muted-foreground">{delivery.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{delivery.phone}</span>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-3 mb-3">
              {delivery.items.map((item, idx) => (
                <p key={idx} className="text-sm">
                  {item.name} x {item.qty}
                </p>
              ))}
              <p className="font-semibold mt-2">Total: ₹{delivery.amount}</p>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Delivery: <span className="font-medium text-foreground">{delivery.deliveryBoy}</span>
              </p>
              <Button size="sm" variant="outline">
                View Details
              </Button>
            </div>
          </div>
        ))}
      </div>

      {filteredDeliveries.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Truck className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No deliveries found</p>
        </div>
      )}
    </div>
  );
};

export default SellerTodayDeliveriesPage;
