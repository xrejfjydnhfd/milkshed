import React from 'react';
import { ArrowLeft, Package, Clock, CheckCircle, XCircle, TrendingUp, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockSubscriptions, getUserById, getProductById } from '@/lib/mock-data';

const SellerSubscriptionOverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const subscriptions = mockSubscriptions.filter(s => s.sellerId === 'sel_1');

  const active = subscriptions.filter(s => s.status === 'active');
  const pending = subscriptions.filter(s => s.status === 'pending');
  const paused = subscriptions.filter(s => s.status === 'paused');
  const monthlyRevenue = active.reduce((sum, s) => sum + (s.totalAmount / s.durationMonths), 0);

  const stats = [
    { label: 'Active', value: active.length, icon: CheckCircle, color: 'green', route: '/seller/subscriptions/active' },
    { label: 'Pending', value: pending.length, icon: Clock, color: 'amber', route: '/seller/subscriptions/pending' },
    { label: 'Paused', value: paused.length, icon: XCircle, color: 'blue', route: '/seller/subscriptions' },
    { label: 'Total', value: subscriptions.length, icon: Package, color: 'primary', route: '/seller/subscriptions/all' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Subscription Overview</h1>
          <p className="text-muted-foreground">Manage your subscriptions</p>
        </div>
      </div>

      {/* Monthly Revenue Card */}
      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5" />
          <span className="text-sm opacity-90">Monthly Subscription Revenue</span>
        </div>
        <p className="text-4xl font-bold">₹{Math.round(monthlyRevenue).toLocaleString()}</p>
        <p className="text-sm opacity-80 mt-1">{active.length} active subscriptions</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <button
            key={stat.label}
            onClick={() => navigate(stat.route)}
            className="bg-card rounded-xl p-4 text-left border border-border transition-transform hover:scale-[1.02]"
          >
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className="w-5 h-5 text-primary" />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </button>
        ))}
      </div>

      {/* Pending Requests Alert */}
      {pending.length > 0 && (
        <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-amber-600" />
              <div>
                <p className="font-semibold text-amber-800">{pending.length} Pending Requests</p>
                <p className="text-sm text-amber-700">New subscription requests await your approval</p>
              </div>
            </div>
            <Button size="sm" onClick={() => navigate('/seller/subscriptions/pending')}>
              Review
            </Button>
          </div>
        </div>
      )}

      {/* Upcoming Deliveries */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg">Today's Deliveries</h2>
          <Button size="sm" variant="ghost" onClick={() => navigate('/seller/subscriptions/schedule')}>
            View All
          </Button>
        </div>
        <div className="space-y-2">
          {active.slice(0, 3).map((sub) => {
            const user = getUserById(sub.userId);
            const product = getProductById(sub.productId);
            return (
              <div key={sub.id} className="bg-card rounded-lg p-3 border border-border flex items-center justify-between">
                <div>
                  <p className="font-medium">{user?.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {product?.name} • {sub.quantityLitres}L
                  </p>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-primary border-primary">
                    {sub.timeSlot}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h2 className="font-semibold text-lg">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="h-auto py-4 flex flex-col items-center gap-2"
            onClick={() => navigate('/seller/subscriptions/schedule')}
          >
            <Calendar className="w-6 h-6 text-primary" />
            <span>View Schedule</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto py-4 flex flex-col items-center gap-2"
            onClick={() => navigate('/seller/subscriptions/all')}
          >
            <Package className="w-6 h-6 text-primary" />
            <span>All Subscriptions</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SellerSubscriptionOverviewPage;
