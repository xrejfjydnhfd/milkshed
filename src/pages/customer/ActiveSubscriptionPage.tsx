import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Calendar, Clock, Pause, Play, X, Edit, Package,
  ChevronRight, AlertCircle, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { mockSubscriptions, getProductById, getSellerById } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

const ActiveSubscriptionPage: React.FC = () => {
  const navigate = useNavigate();
  const [skipDialogOpen, setSkipDialogOpen] = useState(false);
  const [modifyDialogOpen, setModifyDialogOpen] = useState(false);

  const activeSubscription = mockSubscriptions.find(s => s.status === 'active') || mockSubscriptions[0];
  const product = getProductById(activeSubscription.productId);
  const seller = getSellerById(activeSubscription.sellerId);

  const startDate = new Date(activeSubscription.startDate);
  const endDate = new Date(activeSubscription.endDate);
  const today = new Date();
  const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const daysCompleted = Math.ceil((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const progressPercent = Math.min(100, Math.round((daysCompleted / totalDays) * 100));

  const upcomingDeliveries = [
    { date: 'Tomorrow', time: '6:00 AM - 7:00 AM', status: 'scheduled' },
    { date: 'Day After', time: '6:00 AM - 7:00 AM', status: 'scheduled' },
    { date: 'In 3 days', time: '6:00 AM - 7:00 AM', status: 'scheduled' },
  ];

  const handlePause = () => {
    toast({ title: 'Subscription Paused', description: 'Your subscription has been paused' });
  };

  const handleResume = () => {
    toast({ title: 'Subscription Resumed', description: 'Your subscription is now active' });
  };

  const handleSkipDelivery = () => {
    toast({ title: 'Delivery Skipped', description: 'Tomorrow\'s delivery has been skipped' });
    setSkipDialogOpen(false);
  };

  const handleCancel = () => {
    toast({ 
      title: 'Cancellation Requested', 
      description: 'Our team will contact you within 24 hours',
      variant: 'destructive' 
    });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Active Subscription</h1>
          <p className="text-sm text-muted-foreground">Manage your current plan</p>
        </div>
      </div>

      {/* Active Dairy Card */}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center">
            <span className="text-3xl">🥛</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="font-display font-bold text-lg">{seller?.name}</h2>
              <Badge variant="secondary" className="bg-primary/20 text-primary">Active</Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">{product?.name}</p>
            <p className="text-sm font-medium mt-2">
              {activeSubscription.quantityLitres}L/day • {activeSubscription.timeSlot}
            </p>
          </div>
        </div>
      </div>

      {/* Plan Details */}
      <div className="bg-card rounded-2xl border border-border p-4 space-y-4">
        <h3 className="font-semibold">Plan Details</h3>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Plan Duration</span>
            <span className="font-medium">{activeSubscription.durationMonths} Months</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Start Date</span>
            <span className="font-medium">{startDate.toLocaleDateString('en-IN')}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">End Date</span>
            <span className="font-medium">{endDate.toLocaleDateString('en-IN')}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Next Delivery</span>
            <span className="font-medium text-primary">{activeSubscription.nextDeliveryDate}</span>
          </div>
        </div>

        {/* Progress */}
        <div>
          <div className="flex justify-between text-xs mb-2">
            <span className="text-muted-foreground">{daysCompleted} days completed</span>
            <span className="font-medium">{progressPercent}%</span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Dialog open={skipDialogOpen} onOpenChange={setSkipDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Calendar className="w-5 h-5" />
              <span className="text-sm">Skip Delivery</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Skip Tomorrow's Delivery?</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <p className="text-sm text-muted-foreground">
                Your delivery scheduled for tomorrow will be skipped. The amount will be adjusted in your next billing.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setSkipDialogOpen(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleSkipDelivery}>
                  Skip Delivery
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={modifyDialogOpen} onOpenChange={setModifyDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Edit className="w-5 h-5" />
              <span className="text-sm">Modify Order</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Modify Subscription</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <p className="text-sm font-medium">Daily Quantity</p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((q) => (
                    <Button
                      key={q}
                      variant={activeSubscription.quantityLitres === q ? 'default' : 'outline'}
                      size="sm"
                    >
                      {q}L
                    </Button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Delivery Time</p>
                <div className="grid grid-cols-2 gap-2">
                  {['5:00-6:00 AM', '6:00-7:00 AM', '7:00-8:00 AM', '8:00-9:00 AM'].map((slot) => (
                    <Button
                      key={slot}
                      variant={activeSubscription.timeSlot === slot ? 'default' : 'outline'}
                      size="sm"
                    >
                      {slot}
                    </Button>
                  ))}
                </div>
              </div>
              <Button className="w-full" onClick={() => {
                toast({ title: 'Subscription Updated' });
                setModifyDialogOpen(false);
              }}>
                Save Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Button 
          variant="outline" 
          className="h-auto py-4 flex-col gap-2"
          onClick={activeSubscription.status === 'paused' ? handleResume : handlePause}
        >
          {activeSubscription.status === 'paused' ? (
            <>
              <Play className="w-5 h-5" />
              <span className="text-sm">Resume</span>
            </>
          ) : (
            <>
              <Pause className="w-5 h-5" />
              <span className="text-sm">Pause Plan</span>
            </>
          )}
        </Button>

        <Button 
          variant="outline" 
          className="h-auto py-4 flex-col gap-2 border-destructive/30 text-destructive hover:bg-destructive/10"
          onClick={handleCancel}
        >
          <X className="w-5 h-5" />
          <span className="text-sm">Cancel Plan</span>
        </Button>
      </div>

      {/* Products in Subscription */}
      <div className="bg-card rounded-2xl border border-border p-4">
        <h3 className="font-semibold mb-3">Products in Subscription</h3>
        <div className="flex items-center gap-3 p-3 bg-secondary/30 rounded-xl">
          <div className="w-12 h-12 rounded-xl bg-dairy-green-light flex items-center justify-center">
            <span className="text-2xl">🥛</span>
          </div>
          <div className="flex-1">
            <p className="font-medium text-sm">{product?.name}</p>
            <p className="text-xs text-muted-foreground">{activeSubscription.quantityLitres}L x ₹{product?.price}/L</p>
          </div>
          <p className="font-bold text-primary">₹{(product?.price || 0) * activeSubscription.quantityLitres}/day</p>
        </div>
      </div>

      {/* Upcoming Deliveries */}
      <div className="bg-card rounded-2xl border border-border p-4">
        <h3 className="font-semibold mb-3">Upcoming Deliveries</h3>
        <div className="space-y-2">
          {upcomingDeliveries.map((delivery, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-3 p-3 bg-secondary/30 rounded-xl"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Package className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{delivery.date}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {delivery.time}
                </p>
              </div>
              <Badge variant="secondary" className="text-xs">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Scheduled
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Info */}
      <div className="bg-card rounded-2xl border border-border p-4">
        <h3 className="font-semibold mb-3">Payment Status</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Amount</span>
            <span>₹{activeSubscription.totalAmount}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Paid Amount</span>
            <span className="text-primary">₹{activeSubscription.paidAmount}</span>
          </div>
          <div className="flex justify-between text-sm font-medium pt-2 border-t border-border">
            <span>Remaining</span>
            <span>₹{activeSubscription.totalAmount - activeSubscription.paidAmount}</span>
          </div>
        </div>
        <Button variant="outline" className="w-full mt-4">
          Pay Now
        </Button>
      </div>

      {/* Auto Renew Toggle */}
      <div className="bg-amber-light rounded-2xl p-4 flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-amber-foreground" />
        <div className="flex-1">
          <p className="font-medium text-sm">Auto-Renewal</p>
          <p className="text-xs text-muted-foreground">
            {activeSubscription.autoRenew 
              ? 'Your plan will auto-renew on ' + endDate.toLocaleDateString('en-IN')
              : 'Auto-renewal is turned off'
            }
          </p>
        </div>
        <Button variant="ghost" size="sm">
          {activeSubscription.autoRenew ? 'Turn Off' : 'Turn On'}
        </Button>
      </div>
    </div>
  );
};

export default ActiveSubscriptionPage;
