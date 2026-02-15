import React, { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Package, Users, Calendar, Download, ArrowUpRight, ArrowDownRight, ShoppingBag, Repeat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';
import { mockOrders, mockSubscriptions, mockUsers } from '@/lib/mock-data';

const SellerReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const [period, setPeriod] = useState('week');

  const completedOrders = mockOrders.filter(o => o.status === 'delivered');
  const totalRevenue = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const activeSubscriptions = mockSubscriptions.filter(s => s.sellerId === 'sel_1' && s.status === 'active');
  const newCustomers = mockUsers.slice(0, 5);

  const stats = [
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, change: '+12.5%', up: true, icon: DollarSign, route: '/seller/payments/revenue' },
    { label: 'Total Orders', value: completedOrders.length.toString(), change: '+8.2%', up: true, icon: Package, route: '/seller/orders' },
    { label: 'Active Subscriptions', value: activeSubscriptions.length.toString(), change: '+5.1%', up: true, icon: Calendar, route: '/seller/subscriptions' },
    { label: 'New Customers', value: newCustomers.length.toString(), change: '+2.3%', up: true, icon: Users, route: null },
  ];

  const recentTransactions = [
    { id: 1, type: 'Order', customer: 'Rahul Sharma', amount: 450, date: 'Today, 10:30 AM' },
    { id: 2, type: 'Subscription', customer: 'Priya Patel', amount: 1200, date: 'Today, 9:15 AM' },
    { id: 3, type: 'Order', customer: 'Amit Kumar', amount: 280, date: 'Yesterday, 6:45 PM' },
    { id: 4, type: 'Subscription', customer: 'Neha Singh', amount: 900, date: 'Yesterday, 2:30 PM' },
    { id: 5, type: 'Order', customer: 'Vikram Joshi', amount: 560, date: 'Dec 2, 11:00 AM' },
  ];

  const topProducts = [
    { name: 'Full Cream Milk', sold: 156, revenue: 7800 },
    { name: 'Toned Milk', sold: 134, revenue: 5360 },
    { name: 'Fresh Curd', sold: 89, revenue: 3560 },
    { name: 'Paneer', sold: 45, revenue: 5400 },
    { name: 'Buttermilk', sold: 67, revenue: 1340 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground">View your business performance</p>
        </div>
        <div className="flex gap-3">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => navigate('/seller/export')}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <button
            key={stat.label}
            onClick={() => stat.route && navigate(stat.route)}
            className="bg-card rounded-xl p-4 border border-border text-left hover:border-primary/50 transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <span className={`flex items-center text-sm font-medium ${stat.up ? 'text-green-600' : 'text-red-600'}`}>
                {stat.up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </button>
        ))}
      </div>

      {/* Tabs for different reports */}
      <Tabs defaultValue="revenue" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="mt-4 space-y-4">
          {/* Revenue Chart */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="font-semibold mb-4">Revenue Trend</h2>
            <div className="h-48 flex items-end justify-between gap-2">
              {[4520, 5230, 3890, 6120, 7450, 8920, 5670].map((amount, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-primary rounded-t-lg"
                    style={{ height: `${(amount / 8920) * 100}%` }}
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-card rounded-xl border border-border">
            <div className="p-4 border-b border-border">
              <h2 className="font-semibold">Recent Transactions</h2>
            </div>
            <div className="divide-y divide-border">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{tx.customer}</p>
                    <p className="text-sm text-muted-foreground">{tx.type} • {tx.date}</p>
                  </div>
                  <p className="font-semibold text-green-600">+₹{tx.amount}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="orders" className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Package className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Total Orders</span>
              </div>
              <p className="text-3xl font-bold">{mockOrders.length}</p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <ShoppingBag className="w-5 h-5 text-green-600" />
                <span className="text-sm text-muted-foreground">Completed</span>
              </div>
              <p className="text-3xl font-bold">{completedOrders.length}</p>
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-card rounded-xl border border-border">
            <div className="p-4 border-b border-border">
              <h2 className="font-semibold">Top Selling Products</h2>
            </div>
            <div className="divide-y divide-border">
              {topProducts.map((product, idx) => (
                <div key={product.name} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.sold} units sold</p>
                    </div>
                  </div>
                  <p className="font-semibold">₹{product.revenue}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="subscriptions" className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Repeat className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Active</span>
              </div>
              <p className="text-3xl font-bold">{activeSubscriptions.length}</p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="text-sm text-muted-foreground">Monthly Revenue</span>
              </div>
              <p className="text-3xl font-bold">₹{activeSubscriptions.reduce((sum, s) => sum + s.totalAmount, 0)}</p>
            </div>
          </div>

          {/* Active Subscriptions List */}
          <div className="bg-card rounded-xl border border-border">
            <div className="p-4 border-b border-border">
              <h2 className="font-semibold">Active Subscriptions</h2>
            </div>
            <div className="divide-y divide-border">
              {activeSubscriptions.slice(0, 5).map((sub) => (
                <div key={sub.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium">Subscription #{sub.id.slice(-6)}</p>
                    <p className="text-sm text-muted-foreground">{sub.quantityLitres}L • {sub.timeSlot}</p>
                  </div>
                  <p className="font-semibold">₹{sub.totalAmount}/mo</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="customers" className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Total Customers</span>
              </div>
              <p className="text-3xl font-bold">{mockUsers.length}</p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="text-sm text-muted-foreground">New This Month</span>
              </div>
              <p className="text-3xl font-bold">{newCustomers.length}</p>
            </div>
          </div>

          {/* New Customers List */}
          <div className="bg-card rounded-xl border border-border">
            <div className="p-4 border-b border-border">
              <h2 className="font-semibold">New Customers</h2>
            </div>
            <div className="divide-y divide-border">
              {newCustomers.map((customer) => (
                <div key={customer.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{customer.name}</p>
                      <p className="text-sm text-muted-foreground">{customer.phone}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{customer.createdAt}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SellerReportsPage;
