import React, { useState } from 'react';
import { TrendingUp, DollarSign, Package, Users, Store, Truck, Calendar, Download, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAdminStats } from '@/hooks/useAdminData';

const AdminReportsPage: React.FC = () => {
  const [period, setPeriod] = useState('month');
  const { stats } = useAdminStats();

  const overviewStats = [
    { label: 'Total Revenue', value: `₹${(stats?.totalRevenue || 0).toLocaleString()}`, change: '', up: true, icon: DollarSign },
    { label: 'Total Orders', value: (stats?.totalOrders || 0).toLocaleString(), change: '', up: true, icon: Package },
    { label: 'Customers', value: (stats?.totalUsers || 0).toLocaleString(), change: '', up: true, icon: Users },
    { label: 'Sellers', value: (stats?.totalSellers || 0).toLocaleString(), change: '', up: true, icon: Store },
    { label: 'Delivery Partners', value: (stats?.totalDeliveryBoys || 0).toLocaleString(), change: '', up: true, icon: Truck },
    { label: 'Active Subs', value: (stats?.activeSubscriptions || 0).toLocaleString(), change: '', up: true, icon: Calendar },
  ];

  const topSellers = [
    { name: 'Fresh Farm Dairy', orders: 456, revenue: 125000 },
    { name: 'Gokul Dairy', orders: 389, revenue: 98000 },
    { name: 'Amul Point', orders: 312, revenue: 85000 },
    { name: 'Mother Dairy', orders: 278, revenue: 72000 },
    { name: 'Krishna Dairy', orders: 234, revenue: 61000 },
  ];

  const recentOrders = [
    { id: 'ORD001', customer: 'Rahul S.', seller: 'Fresh Farm', amount: 450, status: 'delivered' },
    { id: 'ORD002', customer: 'Priya P.', seller: 'Gokul Dairy', amount: 320, status: 'pending' },
    { id: 'ORD003', customer: 'Amit K.', seller: 'Amul Point', amount: 580, status: 'out_for_delivery' },
    { id: 'ORD004', customer: 'Neha S.', seller: 'Mother Dairy', amount: 210, status: 'confirmed' },
    { id: 'ORD005', customer: 'Vikram J.', seller: 'Krishna Dairy', amount: 390, status: 'delivered' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'out_for_delivery': return 'text-purple-600 bg-purple-100';
      case 'confirmed': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Reports</h1>
          <p className="text-muted-foreground">Platform analytics and insights</p>
        </div>
        <div className="flex gap-3">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {overviewStats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-4 h-4 text-primary" />
              </div>
              {stat.change ? (
                <span className={`flex items-center text-xs font-medium ${stat.up ? 'text-primary' : 'text-destructive'}`}>
                  {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              ) : null}
            </div>
            <p className="text-xl font-bold">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Top Sellers */}
            <div className="bg-card rounded-xl border border-border">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h2 className="font-semibold">Top Sellers</h2>
                <Button variant="ghost" size="sm">View All</Button>
              </div>
              <div className="divide-y divide-border">
                {topSellers.map((seller, idx) => (
                  <div key={seller.name} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-medium">{seller.name}</p>
                        <p className="text-sm text-muted-foreground">{seller.orders} orders</p>
                      </div>
                    </div>
                    <p className="font-semibold">₹{(seller.revenue / 1000).toFixed(0)}K</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-card rounded-xl border border-border">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h2 className="font-semibold">Recent Orders</h2>
                <Button variant="ghost" size="sm">View All</Button>
              </div>
              <div className="divide-y divide-border">
                {recentOrders.map((order) => (
                  <div key={order.id} className="p-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium">{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.customer} • {order.seller}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{order.amount}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${getStatusColor(order.status)}`}>
                        {order.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="font-semibold mb-4">Revenue Trend</h2>
            <div className="h-64 flex items-center justify-center bg-secondary/30 rounded-lg">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">Revenue chart visualization</p>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="revenue" className="mt-6">
          <div className="bg-card rounded-xl border border-border p-6 h-96 flex items-center justify-center">
            <p className="text-muted-foreground">Revenue analytics coming soon</p>
          </div>
        </TabsContent>

        <TabsContent value="orders" className="mt-6">
          <div className="bg-card rounded-xl border border-border p-6 h-96 flex items-center justify-center">
            <p className="text-muted-foreground">Order analytics coming soon</p>
          </div>
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <div className="bg-card rounded-xl border border-border p-6 h-96 flex items-center justify-center">
            <p className="text-muted-foreground">User analytics coming soon</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminReportsPage;
