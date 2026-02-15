import React, { useState } from 'react';
import { ArrowLeft, Search, MapPin, Phone, Navigation, Package, Clock, User, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

const DeliveryCustomerListPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'delivered'>('all');

  const customers = [
    {
      id: '1',
      name: 'Rahul Sharma',
      phone: '9876543210',
      address: 'House 45, Sector 15, Siwan',
      area: 'Sector 15',
      orderId: 'ORD001',
      orderStatus: 'pending',
      paymentMode: 'cod',
      amount: 250,
      items: 'Milk (2L), Curd (500g)',
    },
    {
      id: '2',
      name: 'Priya Singh',
      phone: '9876543211',
      address: 'Flat 302, Green Heights, Siwan',
      area: 'Green Heights',
      orderId: 'ORD002',
      orderStatus: 'delivered',
      paymentMode: 'online',
      amount: 180,
      items: 'Paneer (250g)',
    },
    {
      id: '3',
      name: 'Amit Kumar',
      phone: '9876543212',
      address: 'Shop 12, Main Market, Siwan',
      area: 'Main Market',
      orderId: 'ORD003',
      orderStatus: 'pending',
      paymentMode: 'online',
      amount: 450,
      items: 'Ghee (500ml), Butter (200g)',
    },
    {
      id: '4',
      name: 'Sneha Gupta',
      phone: '9876543213',
      address: 'Villa 8, Garden Colony, Siwan',
      area: 'Garden Colony',
      orderId: 'ORD004',
      orderStatus: 'pending',
      paymentMode: 'cod',
      amount: 120,
      items: 'Dahi (1kg)',
    },
    {
      id: '5',
      name: 'Vikram Joshi',
      phone: '9876543214',
      address: 'House 23, Civil Lines, Siwan',
      area: 'Civil Lines',
      orderId: 'ORD005',
      orderStatus: 'delivered',
      paymentMode: 'cod',
      amount: 350,
      items: 'Milk (3L), Lassi (1L)',
    },
  ];

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      customer.area.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filter === 'all') return matchesSearch;
    return matchesSearch && customer.orderStatus === filter;
  });

  const handleCall = (phone: string) => {
    window.open(`tel:+91${phone}`, '_self');
  };

  const handleNavigate = (address: string) => {
    const encoded = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encoded}`, '_blank');
  };

  const handleViewOrder = (orderId: string) => {
    navigate(`/delivery/task/${orderId}`);
  };

  return (
    <div className="p-4 space-y-4 animate-fade-in pb-24">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-xl">Customer List</h1>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, phone, or area..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'bg-orange-500 hover:bg-orange-600' : ''}
        >
          All ({customers.length})
        </Button>
        <Button
          variant={filter === 'pending' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('pending')}
          className={filter === 'pending' ? 'bg-orange-500 hover:bg-orange-600' : ''}
        >
          Pending ({customers.filter(c => c.orderStatus === 'pending').length})
        </Button>
        <Button
          variant={filter === 'delivered' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('delivered')}
          className={filter === 'delivered' ? 'bg-green-500 hover:bg-green-600' : ''}
        >
          Delivered ({customers.filter(c => c.orderStatus === 'delivered').length})
        </Button>
      </div>

      {/* Customer List */}
      <div className="space-y-3">
        {filteredCustomers.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <User className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">No customers found</p>
            </CardContent>
          </Card>
        ) : (
          filteredCustomers.map((customer) => (
            <Card 
              key={customer.id} 
              className={customer.orderStatus === 'delivered' ? 'opacity-60' : ''}
            >
              <CardContent className="p-4 space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                      <User className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium">{customer.name}</p>
                      <p className="text-sm text-muted-foreground">{customer.area}</p>
                    </div>
                  </div>
                  <Badge 
                    className={customer.orderStatus === 'pending' ? 'bg-orange-500' : 'bg-green-500'}
                  >
                    {customer.orderStatus === 'pending' ? 'Pending' : 'Delivered'}
                  </Badge>
                </div>

                {/* Address */}
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{customer.address}</p>
                </div>

                {/* Order Info */}
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">#{customer.orderId}</span>
                    </div>
                    <Badge 
                      variant="outline"
                      className={customer.paymentMode === 'cod' ? 'border-orange-300 text-orange-600' : 'border-green-300 text-green-600'}
                    >
                      {customer.paymentMode === 'cod' ? '💵 COD' : '✅ Paid'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{customer.items}</p>
                  <p className="text-lg font-bold mt-1">₹{customer.amount}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleCall(customer.phone)}
                  >
                    <Phone className="w-4 h-4 mr-1" />
                    Call
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleNavigate(customer.address)}
                  >
                    <Navigation className="w-4 h-4 mr-1" />
                    Navigate
                  </Button>
                  {customer.orderStatus === 'pending' && (
                    <Button
                      size="sm"
                      className="flex-1 bg-orange-500 hover:bg-orange-600"
                      onClick={() => handleViewOrder(customer.orderId)}
                    >
                      <Package className="w-4 h-4 mr-1" />
                      View Order
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default DeliveryCustomerListPage;
