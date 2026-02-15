import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Play, Pause, XCircle, Clock, Search, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useFirebaseAuth } from '@/hooks/useFirebaseAuth';
import { useFirebaseSubscriptions } from '@/hooks/useFirebaseDatabase';
import { toast } from 'sonner';

const MySubscriptionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { user, loading: authLoading } = useFirebaseAuth();
  const { subscriptions, loading: subsLoading, pauseSubscription, resumeSubscription, cancelSubscription } = useFirebaseSubscriptions(user?.uid, 'customer');

  const isLoading = authLoading || subsLoading;

  const filteredSubscriptions = subscriptions.filter((sub) => {
    if (activeTab !== 'all' && sub.status !== activeTab) return false;
    if (searchQuery && !sub.productName.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getStatusConfig = (status: string) => {
    const configs: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      'pending': { label: 'Pending', variant: 'secondary' },
      'active': { label: 'Active', variant: 'default' },
      'paused': { label: 'Paused', variant: 'outline' },
      'completed': { label: 'Completed', variant: 'outline' },
      'cancelled': { label: 'Cancelled', variant: 'destructive' },
    };
    return configs[status] || { label: status, variant: 'secondary' as const };
  };

  const handlePause = async (subId: string) => {
    try {
      const pauseUntil = Date.now() + (7 * 24 * 60 * 60 * 1000); // Pause for 7 days
      await pauseSubscription(subId, pauseUntil);
      toast.success('Subscription paused successfully');
    } catch (error) {
      toast.error('Failed to pause subscription');
    }
  };

  const handleResume = async (subId: string) => {
    try {
      await resumeSubscription(subId);
      toast.success('Subscription resumed successfully');
    } catch (error) {
      toast.error('Failed to resume subscription');
    }
  };

  const handleCancel = async (subId: string) => {
    try {
      await cancelSubscription(subId);
      toast.success('Subscription cancelled successfully');
    } catch (error) {
      toast.error('Failed to cancel subscription');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="space-y-6 animate-fade-in pb-8">
        <div>
          <h1 className="font-display font-bold text-2xl">My Subscriptions</h1>
          <p className="text-muted-foreground text-sm">Manage your daily subscriptions</p>
        </div>
        <div className="text-center py-12">
          <CalendarDays className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-4">Please login to view your subscriptions</p>
          <Button onClick={() => navigate('/auth')}>Login</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div>
        <h1 className="font-display font-bold text-2xl">My Subscriptions</h1>
        <p className="text-muted-foreground text-sm">Manage your daily subscriptions</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search subscriptions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full overflow-x-auto">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="paused">Paused</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-4">
          {filteredSubscriptions.length === 0 ? (
            <div className="text-center py-12">
              <CalendarDays className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No subscriptions found</p>
              <Button className="mt-4" onClick={() => navigate('/app/subscribe')}>
                Start a Subscription
              </Button>
            </div>
          ) : (
            filteredSubscriptions.map((sub, index) => {
              const statusConfig = getStatusConfig(sub.status);
              const nextDelivery = new Date(sub.nextDeliveryDate);
              
              return (
                <div
                  key={sub.id}
                  className="bg-card rounded-xl border border-border p-4 space-y-4 animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-dairy-green-light flex items-center justify-center">
                        <span className="text-2xl">🥛</span>
                      </div>
                      <div>
                        <p className="font-semibold">{sub.productName}</p>
                        <p className="text-sm text-muted-foreground">{sub.sellerName}</p>
                      </div>
                    </div>
                    <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Quantity</p>
                      <p className="font-medium">{sub.quantity}L / delivery</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Frequency</p>
                      <p className="font-medium capitalize">{sub.frequency}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Delivery Time</p>
                      <p className="font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {sub.deliveryTime}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Next Delivery</p>
                      <p className="font-medium">{nextDelivery.toLocaleDateString()}</p>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Deliveries Completed</span>
                      <span className="font-medium">{sub.completedDeliveries} / {sub.totalDeliveries}</span>
                    </div>
                    <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${(sub.completedDeliveries / sub.totalDeliveries) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Payment Info */}
                  <div className="flex justify-between text-sm pt-2 border-t border-border">
                    <span className="text-muted-foreground">Price per delivery</span>
                    <span className="font-display font-bold text-primary">₹{sub.pricePerDelivery}</span>
                  </div>

                  {/* Actions */}
                  {sub.status === 'active' && (
                    <div className="flex gap-2 pt-2 border-t border-border">
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => handlePause(sub.id)}>
                        <Pause className="w-3 h-3 mr-1" />
                        Pause
                      </Button>
                      <Button variant="destructive" size="sm" className="flex-1" onClick={() => handleCancel(sub.id)}>
                        <XCircle className="w-3 h-3 mr-1" />
                        Cancel
                      </Button>
                    </div>
                  )}
                  {sub.status === 'paused' && (
                    <div className="flex gap-2 pt-2 border-t border-border">
                      <Button size="sm" className="flex-1" onClick={() => handleResume(sub.id)}>
                        <Play className="w-3 h-3 mr-1" />
                        Resume
                      </Button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MySubscriptionsPage;
