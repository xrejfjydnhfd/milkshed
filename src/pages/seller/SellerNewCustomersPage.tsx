import React, { useState } from 'react';
import { ArrowLeft, Search, User, Phone, Calendar, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

const newCustomers = [
  {
    id: '1',
    name: 'Rohit Verma',
    phone: '+91 98765 11111',
    email: 'rohit@email.com',
    joinedDate: '2024-02-03',
    totalOrders: 2,
    totalSpent: 340,
    hasSubscription: true,
  },
  {
    id: '2',
    name: 'Sneha Gupta',
    phone: '+91 98765 22222',
    email: 'sneha@email.com',
    joinedDate: '2024-02-02',
    totalOrders: 1,
    totalSpent: 95,
    hasSubscription: false,
  },
  {
    id: '3',
    name: 'Vikash Singh',
    phone: '+91 98765 33333',
    email: 'vikash@email.com',
    joinedDate: '2024-02-01',
    totalOrders: 3,
    totalSpent: 520,
    hasSubscription: true,
  },
  {
    id: '4',
    name: 'Anita Sharma',
    phone: '+91 98765 44444',
    email: 'anita@email.com',
    joinedDate: '2024-01-31',
    totalOrders: 1,
    totalSpent: 180,
    hasSubscription: false,
  },
];

const SellerNewCustomersPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = newCustomers.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">New Customers</h1>
          <p className="text-muted-foreground">{newCustomers.length} new customers this month</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-primary">{newCustomers.length}</p>
          <p className="text-sm text-muted-foreground">New This Month</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-blue-600">
            {newCustomers.filter(c => c.hasSubscription).length}
          </p>
          <p className="text-sm text-muted-foreground">Subscribed</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-green-600">
            ₹{newCustomers.reduce((sum, c) => sum + c.totalSpent, 0)}
          </p>
          <p className="text-sm text-muted-foreground">Total Spent</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search by name, phone, email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-3">
        {filteredCustomers.map((customer) => (
          <div
            key={customer.id}
            className="bg-card rounded-xl p-4 border border-border"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{customer.name}</h3>
                  <p className="text-sm text-muted-foreground">{customer.email}</p>
                </div>
              </div>
              {customer.hasSubscription && (
                <Badge className="bg-primary/10 text-primary">Subscribed</Badge>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>Joined {new Date(customer.joinedDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-muted-foreground" />
                <span>{customer.totalOrders} orders</span>
              </div>
              <div className="font-semibold text-primary">
                ₹{customer.totalSpent} spent
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <User className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No customers found</p>
        </div>
      )}
    </div>
  );
};

export default SellerNewCustomersPage;
