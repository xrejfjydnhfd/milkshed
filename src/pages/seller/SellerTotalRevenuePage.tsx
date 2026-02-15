import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, DollarSign, Package, Calendar, Download, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate } from 'react-router-dom';
import { mockOrders } from '@/lib/mock-data';

const SellerTotalRevenuePage: React.FC = () => {
  const navigate = useNavigate();
  const [period, setPeriod] = useState('month');

  const completedOrders = mockOrders.filter((o) => o.status === 'delivered');
  const totalRevenue = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  const revenueStats = [
    { label: 'Total Revenue', value: `₹${totalRevenue}`, change: '+15.2%', icon: DollarSign },
    { label: 'Orders', value: completedOrders.length.toString(), change: '+8.5%', icon: Package },
    { label: 'Avg Order Value', value: `₹${Math.round(totalRevenue / completedOrders.length)}`, change: '+3.2%', icon: TrendingUp },
  ];

  const dailyRevenue = [
    { day: 'Mon', amount: 4520 },
    { day: 'Tue', amount: 5230 },
    { day: 'Wed', amount: 3890 },
    { day: 'Thu', amount: 6120 },
    { day: 'Fri', amount: 7450 },
    { day: 'Sat', amount: 8920 },
    { day: 'Sun', amount: 5670 },
  ];

  const maxAmount = Math.max(...dailyRevenue.map((d) => d.amount));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Total Revenue</h1>
          <p className="text-muted-foreground">Track your earnings</p>
        </div>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Main Revenue Card */}
      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground">
        <div className="flex items-center gap-2 mb-2">
          <DollarSign className="w-6 h-6" />
          <span className="text-sm opacity-90">Total Revenue</span>
        </div>
        <p className="text-4xl font-bold mb-2">₹{totalRevenue.toLocaleString()}</p>
        <div className="flex items-center gap-1 text-sm">
          <ArrowUpRight className="w-4 h-4" />
          <span>+15.2% from last {period}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {revenueStats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl p-4 border border-border text-center">
            <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-lg font-bold">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className="text-xs text-green-600 mt-1">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Weekly Revenue</h2>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
        <div className="flex items-end justify-between h-40 gap-2">
          {dailyRevenue.map((day) => (
            <div key={day.day} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-primary/20 rounded-t-lg relative overflow-hidden"
                style={{ height: `${(day.amount / maxAmount) * 100}%` }}
              >
                <div className="absolute inset-0 bg-primary rounded-t-lg" style={{ height: '100%' }} />
              </div>
              <p className="text-xs text-muted-foreground mt-2">{day.day}</p>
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
          {completedOrders.slice(0, 5).map((order) => (
            <div key={order.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">Order #{order.id.slice(-6)}</p>
                <p className="text-sm text-muted-foreground">{order.paymentStatus}</p>
              </div>
              <p className="font-semibold text-green-600">+₹{order.totalAmount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SellerTotalRevenuePage;
