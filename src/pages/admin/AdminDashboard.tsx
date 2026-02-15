import React from 'react';
import {
  Users,
  Store,
  Truck,
  ShoppingBag,
  CalendarDays,
  TrendingUp,
  IndianRupee,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { getDashboardStats, mockOrders, mockSubscriptions } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const AdminDashboard: React.FC = () => {
  const stats = getDashboardStats();

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      title: 'Active Sellers',
      value: stats.totalSellers,
      change: '+5%',
      trend: 'up',
      icon: Store,
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
    {
      title: 'Delivery Boys',
      value: stats.totalDeliveryBoys,
      change: '+8%',
      trend: 'up',
      icon: Truck,
      color: 'text-sky',
      bg: 'bg-sky-light',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      change: '+23%',
      trend: 'up',
      icon: ShoppingBag,
      color: 'text-primary',
      bg: 'bg-dairy-green-light',
    },
    {
      title: 'Active Subscriptions',
      value: stats.activeSubscriptions,
      change: '+15%',
      trend: 'up',
      icon: CalendarDays,
      color: 'text-accent',
      bg: 'bg-amber-light',
    },
    {
      title: 'Revenue',
      value: `₹${stats.revenue.toLocaleString()}`,
      change: '+18%',
      trend: 'up',
      icon: IndianRupee,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
  ];

  const recentOrders = mockOrders.slice(0, 5);
  const pendingSubscriptions = mockSubscriptions.filter((s) => s.status === 'pending');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Header */}
      <div>
        <h1 className="font-display font-bold text-2xl">Welcome back, Admin!</h1>
        <p className="text-muted-foreground">Here's what's happening with MilkDrop today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((stat, index) => (
          <div
            key={stat.title}
            className="bg-card rounded-xl p-5 border border-border hover:shadow-lg transition-all duration-300 animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', stat.bg)}>
                <stat.icon className={cn('w-6 h-6', stat.color)} />
              </div>
              <div
                className={cn(
                  'flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-lg',
                  stat.trend === 'up'
                    ? 'text-primary bg-dairy-green-light'
                    : 'text-destructive bg-destructive/10'
                )}
              >
                {stat.trend === 'up' ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {stat.change}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <p className="font-display font-bold text-2xl mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-5 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-lg">Recent Orders</h2>
              <span className="text-sm text-muted-foreground">Today: {stats.todayOrders}</span>
            </div>
          </div>
          <div className="divide-y divide-border">
            {recentOrders.map((order) => (
              <div key={order.id} className="p-4 hover:bg-secondary/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{order.id}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{order.totalAmount}</p>
                    <span
                      className={cn(
                        'inline-flex text-xs px-2 py-0.5 rounded-full',
                        order.status === 'delivered'
                          ? 'bg-dairy-green-light text-primary'
                          : order.status === 'out-for-delivery'
                          ? 'bg-amber-light text-amber'
                          : 'bg-secondary text-muted-foreground'
                      )}
                    >
                      {order.status.replace('-', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Subscriptions */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-5 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-lg">Pending Subscriptions</h2>
              <span className="text-sm text-muted-foreground">
                {pendingSubscriptions.length} pending
              </span>
            </div>
          </div>
          <div className="divide-y divide-border">
            {pendingSubscriptions.length > 0 ? (
              pendingSubscriptions.map((sub) => (
                <div key={sub.id} className="p-4 hover:bg-secondary/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{sub.id}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {sub.quantityLitres}L × {sub.durationMonths} months
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{sub.totalAmount}</p>
                      <span className="inline-flex text-xs px-2 py-0.5 rounded-full bg-amber-light text-amber">
                        Pending Approval
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <CalendarDays className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p>No pending subscriptions</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Add Seller', icon: Store, color: 'gradient-hero' },
          { label: 'Add Delivery Boy', icon: Truck, color: 'gradient-accent' },
          { label: 'View Reports', icon: TrendingUp, color: 'bg-secondary' },
          { label: 'Settings', icon: Users, color: 'bg-secondary' },
        ].map((action) => (
          <button
            key={action.label}
            className={cn(
              'p-4 rounded-xl flex flex-col items-center gap-2 transition-all hover:scale-105',
              action.color,
              action.color.includes('gradient') ? 'text-primary-foreground' : 'text-foreground border border-border'
            )}
          >
            <action.icon className="w-6 h-6" />
            <span className="text-sm font-medium">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
