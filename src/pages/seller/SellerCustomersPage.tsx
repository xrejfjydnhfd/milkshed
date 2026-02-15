import React, { useState } from 'react';
import { ArrowLeft, Search, Users, Phone, MapPin, ShoppingBag, Calendar, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';
import { mockOrders, mockSubscriptions, mockUsers } from '@/lib/mock-data';

interface CustomerData {
  id: string;
  name: string;
  phone: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  hasSubscription: boolean;
  lastOrderDate: string;
  isNew: boolean;
}

const SellerCustomersPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  // Build customer data from orders
  const sellerOrders = mockOrders.filter((o) => o.sellerId === 'sel_1');
  const sellerSubs = mockSubscriptions.filter((s) => s.sellerId === 'sel_1');

  const customerMap = new Map<string, CustomerData>();

  sellerOrders.forEach((order) => {
    const user = mockUsers.find((u) => u.id === order.userId);
    if (!user) return;

    const existing = customerMap.get(order.userId);
    const hasSub = sellerSubs.some((s) => s.userId === order.userId && s.status === 'active');

    // Check if new customer (last 7 days)
    const orderDate = new Date(order.createdAt);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const isNew = orderDate >= sevenDaysAgo;

    if (existing) {
      customerMap.set(order.userId, {
        ...existing,
        totalOrders: existing.totalOrders + 1,
        totalSpent: existing.totalSpent + order.totalAmount,
        lastOrderDate: order.createdAt > existing.lastOrderDate ? order.createdAt : existing.lastOrderDate,
      });
    } else {
      customerMap.set(order.userId, {
        id: user.id,
        name: user.name,
        phone: user.phone,
        address: user.address,
        totalOrders: 1,
        totalSpent: order.totalAmount,
        hasSubscription: hasSub,
        lastOrderDate: order.createdAt,
        isNew,
      });
    }
  });

  const customers = Array.from(customerMap.values());
  const newCustomers = customers.filter((c) => c.isNew);
  const subscribedCustomers = customers.filter((c) => c.hasSubscription);

  const getFilteredCustomers = () => {
    let filtered = customers;
    if (activeTab === 'new') filtered = newCustomers;
    if (activeTab === 'subscribed') filtered = subscribedCustomers;

    if (searchQuery) {
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.phone.includes(searchQuery)
      );
    }
    return filtered;
  };

  const filteredCustomers = getFilteredCustomers();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Customers</h1>
          <p className="text-muted-foreground">{customers.length} total customers</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="cursor-pointer" onClick={() => setActiveTab('all')}>
          <CardContent className="p-4">
            <Users className="w-5 h-5 text-primary mb-2" />
            <p className="text-2xl font-bold">{customers.length}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer" onClick={() => setActiveTab('new')}>
          <CardContent className="p-4">
            <Star className="w-5 h-5 text-amber-500 mb-2" />
            <p className="text-2xl font-bold">{newCustomers.length}</p>
            <p className="text-xs text-muted-foreground">New</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer" onClick={() => setActiveTab('subscribed')}>
          <CardContent className="p-4">
            <Calendar className="w-5 h-5 text-purple-500 mb-2" />
            <p className="text-2xl font-bold">{subscribedCustomers.length}</p>
            <p className="text-xs text-muted-foreground">Subscribed</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search customers by name or phone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All ({customers.length})</TabsTrigger>
          <TabsTrigger value="new">New ({newCustomers.length})</TabsTrigger>
          <TabsTrigger value="subscribed">Subscribed ({subscribedCustomers.length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-4">
          {filteredCustomers.map((customer) => (
            <Card key={customer.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">
                        {customer.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold">{customer.name}</p>
                      <div className="flex items-center gap-2">
                        {customer.isNew && (
                          <Badge variant="secondary" className="bg-amber-100 text-amber-700 text-xs">
                            New
                          </Badge>
                        )}
                        {customer.hasSubscription && (
                          <Badge variant="secondary" className="bg-purple-100 text-purple-700 text-xs">
                            Subscriber
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    <span>{customer.phone}</span>
                    <Button variant="ghost" size="sm" className="ml-auto text-primary h-7">
                      Call
                    </Button>
                  </div>
                  <div className="flex items-start gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 mt-0.5" />
                    <span className="line-clamp-2">{customer.address}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-border">
                  <div className="text-center">
                    <p className="text-lg font-bold text-primary">{customer.totalOrders}</p>
                    <p className="text-xs text-muted-foreground">Orders</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold">₹{customer.totalSpent}</p>
                    <p className="text-xs text-muted-foreground">Spent</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium">
                      {new Date(customer.lastOrderDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </p>
                    <p className="text-xs text-muted-foreground">Last Order</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredCustomers.length === 0 && (
            <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No customers found</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SellerCustomersPage;
