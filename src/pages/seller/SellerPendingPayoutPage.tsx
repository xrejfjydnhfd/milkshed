import React from 'react';
import { ArrowLeft, Clock, IndianRupee, Calendar, CreditCard, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders } from '@/lib/mock-data';

const SellerPendingPayoutPage: React.FC = () => {
  const navigate = useNavigate();
  
  const deliveredOrders = mockOrders.filter(o => o.status === 'delivered');
  const pendingPayout = deliveredOrders.reduce((sum, o) => sum + o.totalAmount, 0) * 0.3;
  const processingOrders = deliveredOrders.slice(0, 2);

  const payoutSchedule = [
    { day: 'Monday', amount: 2340, status: 'pending' },
    { day: 'Wednesday', amount: 1890, status: 'pending' },
    { day: 'Friday', amount: 3200, status: 'scheduled' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Pending Payouts</h1>
          <p className="text-muted-foreground">View your pending earnings</p>
        </div>
      </div>

      {/* Pending Amount Card */}
      <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-5 h-5" />
          <span className="text-sm opacity-90">Pending Payout</span>
        </div>
        <p className="text-4xl font-bold">₹{Math.round(pendingPayout).toLocaleString()}</p>
        <p className="text-sm opacity-80 mt-1">Expected by next settlement</p>
        <div className="mt-4 flex gap-2">
          <Badge className="bg-white/20 text-white">
            Processing: {processingOrders.length} orders
          </Badge>
        </div>
      </div>

      {/* Payout Schedule */}
      <div className="space-y-3">
        <h2 className="font-semibold text-lg">Payout Schedule</h2>
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          {payoutSchedule.map((schedule, idx) => (
            <div
              key={idx}
              className={`p-4 flex items-center justify-between ${idx !== payoutSchedule.length - 1 ? 'border-b border-border' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{schedule.day}</p>
                  <p className="text-sm text-muted-foreground">Weekly payout</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold">₹{schedule.amount}</p>
                <Badge variant={schedule.status === 'pending' ? 'secondary' : 'outline'}>
                  {schedule.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Processing Orders */}
      <div className="space-y-3">
        <h2 className="font-semibold text-lg">Orders in Processing</h2>
        <div className="space-y-2">
          {processingOrders.map((order) => (
            <div key={order.id} className="bg-card rounded-xl p-4 border border-border flex items-center justify-between">
              <div>
                <p className="font-medium">Order #{order.id.slice(-6)}</p>
                <p className="text-sm text-muted-foreground">
                  Delivered • {new Date(order.deliveredAt || order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">₹{order.totalAmount}</p>
                <Badge className="bg-amber-100 text-amber-800">Processing</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bank Details */}
      <div className="bg-secondary/30 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Bank Account</p>
              <p className="text-sm text-muted-foreground">HDFC Bank ****1234</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/seller/settings')}>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Info */}
      <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-800">
        <p className="font-medium mb-1">Settlement Info</p>
        <p>Payouts are processed every Monday, Wednesday, and Friday. Funds typically arrive within 1-2 business days.</p>
      </div>
    </div>
  );
};

export default SellerPendingPayoutPage;
