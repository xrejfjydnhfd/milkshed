import React from 'react';
import { ArrowLeft, TrendingUp, TrendingDown, IndianRupee, Calendar, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { useFirebaseOrders, useSellerWithdrawals } from '@/hooks/useFirebaseDatabase';
import { useFirebaseAuth } from '@/hooks/useFirebaseAuth';

const SellerEarningsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useFirebaseAuth();
  const { orders } = useFirebaseOrders();
  const { withdrawals } = useSellerWithdrawals(user?.uid || '');

  const sellerOrders = orders.filter(o => o.sellerId === user?.uid && o.orderStatus === 'delivered');

  // Calculate earnings
  const totalEarnings = sellerOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  
  const today = new Date().toDateString();
  const todayEarnings = sellerOrders
    .filter(o => new Date(o.createdAt).toDateString() === today)
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const thisWeek = new Date();
  thisWeek.setDate(thisWeek.getDate() - 7);
  const weekEarnings = sellerOrders
    .filter(o => new Date(o.createdAt) >= thisWeek)
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const thisMonth = new Date();
  thisMonth.setDate(1);
  const monthEarnings = sellerOrders
    .filter(o => new Date(o.createdAt) >= thisMonth)
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const totalWithdrawn = withdrawals
    .filter(w => w.status === 'completed')
    .reduce((sum, w) => sum + w.amount, 0);

  const pendingWithdrawals = withdrawals
    .filter(w => w.status === 'pending')
    .reduce((sum, w) => sum + w.amount, 0);

  const withdrawableBalance = totalEarnings - totalWithdrawn - pendingWithdrawals;

  const recentEarnings = sellerOrders.slice(0, 10);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="pb-24 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display text-xl font-bold">Earnings</h1>
      </div>

      {/* Withdrawable Balance Card */}
      <Card className="gradient-hero text-primary-foreground mb-6">
        <CardContent className="p-6">
          <p className="opacity-90 mb-1">Withdrawable Balance</p>
          <p className="font-display text-4xl font-bold mb-4">₹{withdrawableBalance.toFixed(0)}</p>
          <Button
            variant="secondary"
            onClick={() => navigate('/seller/withdraw')}
          >
            Withdraw Now
          </Button>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-dairy-green-light flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">Today</span>
            </div>
            <p className="font-display text-xl font-bold">₹{todayEarnings.toFixed(0)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-sky-light flex items-center justify-center">
                <Calendar className="w-4 h-4 text-sky" />
              </div>
              <span className="text-sm text-muted-foreground">This Week</span>
            </div>
            <p className="font-display text-xl font-bold">₹{weekEarnings.toFixed(0)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-amber-light flex items-center justify-center">
                <IndianRupee className="w-4 h-4 text-amber" />
              </div>
              <span className="text-sm text-muted-foreground">This Month</span>
            </div>
            <p className="font-display text-xl font-bold">₹{monthEarnings.toFixed(0)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-dairy-green-light flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">Total</span>
            </div>
            <p className="font-display text-xl font-bold">₹{totalEarnings.toFixed(0)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Withdrawal Summary */}
      <Card className="mb-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Withdrawal Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Total Withdrawn</span>
            <span className="font-semibold">₹{totalWithdrawn.toFixed(0)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Pending Withdrawals</span>
            <span className="font-semibold text-amber">₹{pendingWithdrawals.toFixed(0)}</span>
          </div>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate('/seller/withdraw/history')}
          >
            View Withdrawal History <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </CardContent>
      </Card>

      {/* Recent Earnings */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Recent Earnings</CardTitle>
        </CardHeader>
        <CardContent>
          {recentEarnings.length === 0 ? (
            <p className="text-center text-muted-foreground py-4">No earnings yet</p>
          ) : (
            <div className="space-y-3">
              {recentEarnings.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <div>
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <span className="font-bold text-primary">+₹{order.totalAmount}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SellerEarningsPage;
