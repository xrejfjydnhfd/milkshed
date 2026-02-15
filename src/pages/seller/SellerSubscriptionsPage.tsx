import React, { useState } from 'react';
import { CalendarDays, Clock, CheckCircle, XCircle, User, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockSubscriptions, getUserById, getProductById } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const SellerSubscriptionsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pending' | 'active' | 'all'>('pending');

  // Filter for seller_1 subscriptions
  const allSubscriptions = mockSubscriptions.filter((s) => s.sellerId === 'sel_1');
  const pendingSubscriptions = allSubscriptions.filter((s) => s.status === 'pending');
  const activeSubscriptions = allSubscriptions.filter((s) => s.status === 'active');

  const displaySubscriptions =
    activeTab === 'pending'
      ? pendingSubscriptions
      : activeTab === 'active'
      ? activeSubscriptions
      : allSubscriptions;

  const handleApprove = (subId: string) => {
    toast({
      title: 'Subscription Approved',
      description: 'Daily delivery schedule has been created.',
    });
  };

  const handleReject = (subId: string) => {
    toast({
      title: 'Subscription Rejected',
      description: 'The customer has been notified.',
      variant: 'destructive',
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl">Subscriptions</h1>
          <p className="text-muted-foreground">Manage subscription requests and schedules</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div
          onClick={() => setActiveTab('pending')}
          className={cn(
            'bg-card rounded-xl p-4 border cursor-pointer transition-all',
            activeTab === 'pending'
              ? 'border-amber shadow-md'
              : 'border-border hover:border-amber/50'
          )}
        >
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-amber" />
            <span className="text-sm text-muted-foreground">Pending</span>
          </div>
          <p className="font-display font-bold text-2xl">{pendingSubscriptions.length}</p>
        </div>
        <div
          onClick={() => setActiveTab('active')}
          className={cn(
            'bg-card rounded-xl p-4 border cursor-pointer transition-all',
            activeTab === 'active'
              ? 'border-primary shadow-md'
              : 'border-border hover:border-primary/50'
          )}
        >
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">Active</span>
          </div>
          <p className="font-display font-bold text-2xl">{activeSubscriptions.length}</p>
        </div>
        <div
          onClick={() => setActiveTab('all')}
          className={cn(
            'bg-card rounded-xl p-4 border cursor-pointer transition-all',
            activeTab === 'all'
              ? 'border-foreground/20 shadow-md'
              : 'border-border hover:border-foreground/10'
          )}
        >
          <div className="flex items-center gap-2 mb-2">
            <CalendarDays className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">All</span>
          </div>
          <p className="font-display font-bold text-2xl">{allSubscriptions.length}</p>
        </div>
      </div>

      {/* Pending Alert */}
      {pendingSubscriptions.length > 0 && activeTab === 'pending' && (
        <div className="bg-amber-light rounded-xl p-4 border border-amber/20">
          <p className="text-sm">
            <strong>{pendingSubscriptions.length} new subscription request(s)</strong> waiting for
            your approval. Review and approve to start daily deliveries.
          </p>
        </div>
      )}

      {/* Subscriptions List */}
      <div className="space-y-4">
        {displaySubscriptions.map((sub, index) => {
          const user = getUserById(sub.userId);
          const product = getProductById(sub.productId);

          return (
            <div
              key={sub.id}
              className="bg-card rounded-xl border border-border overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Status Banner */}
              <div
                className={cn(
                  'px-4 py-2 text-sm font-medium flex items-center gap-2',
                  sub.status === 'pending'
                    ? 'bg-amber-light text-amber'
                    : sub.status === 'active'
                    ? 'bg-dairy-green-light text-primary'
                    : 'bg-secondary text-muted-foreground'
                )}
              >
                {sub.status === 'pending' ? (
                  <Clock className="w-4 h-4" />
                ) : (
                  <CheckCircle className="w-4 h-4" />
                )}
                <span className="capitalize">{sub.status}</span>
                <span className="ml-auto text-xs">
                  Created: {new Date(sub.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="p-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Customer Info */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center text-primary-foreground font-semibold">
                      {user?.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <p className="font-semibold">{user?.name}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{user?.phone}</p>
                    </div>
                  </div>

                  {/* Subscription Details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="bg-secondary rounded-lg px-3 py-2">
                      <p className="text-xs text-muted-foreground">Product</p>
                      <p className="font-medium flex items-center gap-1">
                        <Package className="w-4 h-4" />
                        {product?.name}
                      </p>
                    </div>
                    <div className="bg-secondary rounded-lg px-3 py-2">
                      <p className="text-xs text-muted-foreground">Quantity</p>
                      <p className="font-medium">{sub.quantityLitres}L/day</p>
                    </div>
                    <div className="bg-secondary rounded-lg px-3 py-2">
                      <p className="text-xs text-muted-foreground">Duration</p>
                      <p className="font-medium">{sub.durationMonths} months</p>
                    </div>
                    <div className="bg-secondary rounded-lg px-3 py-2">
                      <p className="text-xs text-muted-foreground">Time Slot</p>
                      <p className="font-medium">{sub.timeSlot}</p>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Total Value</p>
                    <p className="font-display font-bold text-xl text-primary">
                      ₹{sub.totalAmount.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Actions for pending */}
                {sub.status === 'pending' && (
                  <div className="flex gap-3 mt-4 pt-4 border-t border-border">
                    <Button
                      variant="outline"
                      className="flex-1 border-destructive/30 text-destructive hover:bg-destructive/10"
                      onClick={() => handleReject(sub.id)}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                    <Button
                      variant="hero"
                      className="flex-1"
                      onClick={() => handleApprove(sub.id)}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                  </div>
                )}

                {/* Info for active */}
                {sub.status === 'active' && (
                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Next Delivery: </span>
                      <span className="font-semibold">
                        {new Date(sub.nextDeliveryDate).toLocaleDateString()}
                      </span>
                    </div>
                    <Button variant="outline" size="sm">
                      View Schedule
                    </Button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {displaySubscriptions.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <CalendarDays className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No {activeTab} subscriptions found</p>
        </div>
      )}
    </div>
  );
};

export default SellerSubscriptionsPage;
