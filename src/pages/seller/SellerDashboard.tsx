import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  CalendarDays,
  IndianRupee,
  TrendingUp,
  ArrowUpRight,
  Package,
  Clock,
  CheckCircle,
  AlertTriangle,
  Truck,
  Users,
  Plus,
  Bell,
  BarChart3,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockOrders, mockSubscriptions, mockProducts } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const SellerDashboard: React.FC = () => {
  const navigate = useNavigate();
  
  // Filter for seller_1 (Fresh Farm Dairy) as demo
  const sellerOrders = mockOrders.filter((o) => o.sellerId === 'sel_1');
  const sellerSubscriptions = mockSubscriptions.filter((s) => s.sellerId === 'sel_1');
  const sellerProducts = mockProducts.filter((p) => p.sellerId === 'sel_1');

  const todayOrders = sellerOrders.filter((o) => o.status === 'pending' || o.status === 'confirmed');
  const pendingSubscriptions = sellerSubscriptions.filter((s) => s.status === 'pending');
  const activeSubscriptions = sellerSubscriptions.filter((s) => s.status === 'active');
  const revenue = sellerOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const lowStockProducts = sellerProducts.filter((p) => p.stockQuantity < 100);
  const outOfStockProducts = sellerProducts.filter((p) => !p.inStock);

  const stats = [
    {
      title: "Today's Orders",
      value: todayOrders.length,
      change: '+15%',
      icon: ShoppingBag,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
      path: '/seller/orders',
    },
    {
      title: 'Active Subscriptions',
      value: activeSubscriptions.length,
      change: '+8%',
      icon: CalendarDays,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
      path: '/seller/subscriptions',
    },
    {
      title: 'Total Revenue',
      value: `₹${revenue.toLocaleString()}`,
      change: '+22%',
      icon: IndianRupee,
      color: 'text-green-600',
      bg: 'bg-green-100',
      path: '/seller/reports',
    },
    {
      title: 'Pending Deliveries',
      value: todayOrders.filter(o => o.status === 'confirmed').length,
      change: '-2',
      icon: Truck,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
      path: '/seller/deliveries',
    },
  ];

  const quickActions = [
    { icon: Plus, label: 'Add Product', path: '/seller/products/add', color: 'bg-primary text-primary-foreground' },
    { icon: ShoppingBag, label: 'Today Orders', path: '/seller/orders/today', color: 'bg-blue-100 text-blue-600' },
    { icon: Package, label: 'Inventory', path: '/seller/inventory', color: 'bg-green-100 text-green-600' },
    { icon: CalendarDays, label: 'Subscriptions', path: '/seller/subscriptions', color: 'bg-purple-100 text-purple-600' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl">Good Morning! ☀️</h1>
          <p className="text-muted-foreground">Here's what's happening with Fresh Farm Dairy today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => navigate('/seller/reports/view')}>
            <BarChart3 className="w-4 h-4 mr-2" />
            View Reports
          </Button>
          <Button onClick={() => navigate('/seller/products/add')}>
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            onClick={() => navigate(stat.path)}
            className="bg-card rounded-xl p-5 border border-border hover:shadow-lg transition-all duration-300 animate-slide-up cursor-pointer"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', stat.bg)}>
                <stat.icon className={cn('w-6 h-6', stat.color)} />
              </div>
              <div className="flex items-center gap-1 text-sm font-medium text-green-600 bg-green-100 px-2 py-1 rounded-lg">
                <ArrowUpRight className="w-4 h-4" />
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

      {/* Quick Actions */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <h3 className="font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map(action => (
            <button
              key={action.label}
              onClick={() => navigate(action.path)}
              className={cn(
                "flex flex-col items-center gap-2 p-4 rounded-xl transition-all hover:scale-105",
                action.color
              )}
            >
              <action.icon className="w-6 h-6" />
              <span className="text-sm font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Alerts Section */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Pending Subscription Requests */}
        {pendingSubscriptions.length > 0 && (
          <div className="bg-amber-50 rounded-xl p-5 border border-amber-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <CalendarDays className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-amber-900">New Subscription Requests</h3>
                  <p className="text-sm text-amber-700">
                    {pendingSubscriptions.length} subscription(s) waiting for approval
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="border-amber-300 text-amber-700 hover:bg-amber-100"
                onClick={() => navigate('/seller/subscriptions')}
              >
                Review Now
              </Button>
            </div>
          </div>
        )}

        {/* Low Stock Alert */}
        {lowStockProducts.length > 0 && (
          <div className="bg-red-50 rounded-xl p-5 border border-red-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-red-900">Low Stock Alert</h3>
                  <p className="text-sm text-red-700">
                    {lowStockProducts.length} product(s) running low on stock
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="border-red-300 text-red-700 hover:bg-red-100"
                onClick={() => navigate('/seller/products')}
              >
                Update Stock
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-5 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-lg">Recent Orders</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/seller/orders')}>
                View All
              </Button>
            </div>
          </div>
          <div className="divide-y divide-border">
            {sellerOrders.slice(0, 4).map((order) => (
              <div key={order.id} className="p-4 hover:bg-secondary/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-lg flex items-center justify-center',
                        order.status === 'delivered'
                          ? 'bg-green-100'
                          : order.status === 'out-for-delivery'
                          ? 'bg-orange-100'
                          : order.status === 'pending'
                          ? 'bg-yellow-100'
                          : 'bg-secondary'
                      )}
                    >
                      {order.status === 'delivered' ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : order.status === 'pending' ? (
                        <Clock className="w-5 h-5 text-yellow-600" />
                      ) : (
                        <Truck className="w-5 h-5 text-orange-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">Order #{order.id.slice(-6)}</p>
                      <p className="text-xs text-muted-foreground">
                        {order.items.length} items • {new Date(order.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{order.totalAmount}</p>
                    <Badge
                      variant="secondary"
                      className={cn(
                        'text-xs capitalize',
                        order.status === 'delivered' ? 'bg-green-100 text-green-700' : 
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-orange-100 text-orange-700'
                      )}
                    >
                      {order.status.replace('-', ' ')}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Subscriptions */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-5 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-lg">Active Subscriptions</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/seller/subscriptions')}>
                View All
              </Button>
            </div>
          </div>
          <div className="divide-y divide-border">
            {activeSubscriptions.slice(0, 4).map((sub) => (
              <div key={sub.id} className="p-4 hover:bg-secondary/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                      <CalendarDays className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{sub.id.slice(-8)}</p>
                      <p className="text-xs text-muted-foreground">
                        {sub.quantityLitres}L/day • {sub.timeSlot}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Next delivery</p>
                    <p className="font-medium text-sm">
                      {new Date(sub.nextDeliveryDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            {activeSubscriptions.length === 0 && (
              <div className="p-8 text-center text-muted-foreground">
                <CalendarDays className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p>No active subscriptions</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Inventory Status */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Inventory Status</h3>
          <Button variant="ghost" size="sm" onClick={() => navigate('/seller/products')}>
            Manage Inventory
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sellerProducts.slice(0, 4).map((product) => (
            <div key={product.id} className="bg-secondary rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">🥛</span>
                <Badge
                  variant="secondary"
                  className={cn(
                    'text-xs',
                    product.stockQuantity > 100
                      ? 'bg-green-100 text-green-700'
                      : product.stockQuantity > 50
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  )}
                >
                  {product.stockQuantity} units
                </Badge>
              </div>
              <p className="font-medium text-sm truncate">{product.name}</p>
              <p className="text-xs text-muted-foreground">₹{product.price}/{product.unit}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Summary */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Customers</p>
              <p className="font-display text-3xl font-bold mt-1">256</p>
              <p className="text-blue-100 text-sm mt-2">+12 this week</p>
            </div>
            <Users className="w-12 h-12 text-blue-300" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Today's Collection</p>
              <p className="font-display text-3xl font-bold mt-1">₹8,450</p>
              <p className="text-green-100 text-sm mt-2">15 orders completed</p>
            </div>
            <IndianRupee className="w-12 h-12 text-green-300" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Monthly Revenue</p>
              <p className="font-display text-3xl font-bold mt-1">₹1.2L</p>
              <p className="text-purple-100 text-sm mt-2">+22% vs last month</p>
            </div>
            <TrendingUp className="w-12 h-12 text-purple-300" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
