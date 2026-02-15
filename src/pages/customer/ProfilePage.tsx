import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  MapPin,
  CreditCard,
  CalendarDays,
  ShoppingBag,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Wallet,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useFirebaseAuth } from '@/hooks/useFirebaseAuth';
import { useFirebaseOrders, useFirebaseSubscriptions } from '@/hooks/useFirebaseDatabase';
import type { CustomerProfile } from '@/lib/firebase-types';
import { toast } from 'sonner';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, userProfile, userRole, loading: authLoading, logout } = useFirebaseAuth();
  
  // Fetch orders and subscriptions for the current user
  const { orders, loading: ordersLoading } = useFirebaseOrders(user?.uid, 'customer');
  const { subscriptions, loading: subscriptionsLoading } = useFirebaseSubscriptions(user?.uid, 'customer');
  
  const activeSubscriptions = subscriptions.filter((s) => s.status === 'active');
  const customerProfile = userProfile as CustomerProfile | null;

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/auth');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  const isLoading = authLoading || ordersLoading || subscriptionsLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // If no user is logged in, show login prompt
  if (!user) {
    return (
      <div className="space-y-6 animate-fade-in pb-8">
        <div className="bg-card rounded-2xl p-6 border border-border text-center">
          <User className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="font-display font-bold text-xl mb-2">Not Logged In</h2>
          <p className="text-muted-foreground mb-4">Please login to view your profile</p>
          <Button onClick={() => navigate('/auth')} className="w-full">
            Login / Sign Up
          </Button>
        </div>
      </div>
    );
  }

  const menuItems = [
    {
      icon: ShoppingBag,
      label: 'Total Orders',
      description: `${orders.length} orders placed`,
      path: '/app/total-orders',
    },
    {
      icon: CalendarDays,
      label: 'Active Plan',
      description: `${activeSubscriptions.length} active subscriptions`,
      path: '/app/active-subscription',
    },
    {
      icon: ShoppingBag,
      label: 'My Orders',
      description: `View all orders`,
      path: '/app/my-orders',
    },
    {
      icon: CalendarDays,
      label: 'My Subscriptions',
      description: `Manage subscriptions`,
      path: '/app/my-subscriptions',
    },
    {
      icon: MapPin,
      label: 'Saved Addresses',
      description: 'Manage delivery addresses',
      path: '/app/saved-addresses',
    },
    {
      icon: CreditCard,
      label: 'Payment Methods',
      description: 'Manage cards & UPI',
      path: '/app/payments',
    },
    {
      icon: Settings,
      label: 'Settings',
      description: 'Notifications, preferences',
      path: '/app/settings',
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      description: 'FAQs, contact us',
      path: '/app/help',
    },
  ];

  const displayName = customerProfile?.name || user.displayName || 'Customer';
  const displayEmail = customerProfile?.email || user.email || '';
  const displayPhone = customerProfile?.phone || '';
  const walletBalance = customerProfile?.walletBalance || 0;

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Profile Header */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full gradient-hero flex items-center justify-center text-primary-foreground text-2xl font-bold">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="font-display font-bold text-xl">{displayName}</h1>
            {displayPhone && <p className="text-sm text-muted-foreground">{displayPhone}</p>}
            <p className="text-sm text-muted-foreground">{displayEmail}</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate('/app/profile/edit')}>
            Edit
          </Button>
        </div>
      </div>

      {/* Wallet Card */}
      <div className="bg-gradient-to-r from-primary to-dairy-green-dark rounded-2xl p-5 text-primary-foreground">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Wallet className="w-5 h-5" />
              <span className="text-sm font-medium text-primary-foreground/80">
                Wallet Balance
              </span>
            </div>
            <p className="font-display font-bold text-3xl">₹{walletBalance.toLocaleString()}</p>
          </div>
          <Button variant="glass" size="sm" onClick={() => navigate('/app/wallet')}>
            Add Money
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-card rounded-xl p-4 border border-border">
          <ShoppingBag className="w-5 h-5 text-primary mb-2" />
          <p className="font-display font-bold text-2xl">{orders.length}</p>
          <p className="text-sm text-muted-foreground">Total Orders</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border">
          <CalendarDays className="w-5 h-5 text-accent mb-2" />
          <p className="font-display font-bold text-2xl">{activeSubscriptions.length}</p>
          <p className="text-sm text-muted-foreground">Active Plans</p>
        </div>
      </div>

      {/* Menu Items */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden divide-y divide-border">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className="flex items-center gap-4 p-4 hover:bg-secondary transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <item.icon className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium">{item.label}</p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Link>
        ))}
      </div>

      {/* Logout */}
      <Button
        variant="outline"
        className="w-full border-destructive/30 text-destructive hover:bg-destructive/10"
        onClick={handleLogout}
      >
        <LogOut className="w-4 h-4 mr-2" />
        Logout
      </Button>
    </div>
  );
};

export default ProfilePage;
