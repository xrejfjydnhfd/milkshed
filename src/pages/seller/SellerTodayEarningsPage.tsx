import React from 'react';
import { ArrowLeft, IndianRupee, TrendingUp, ShoppingBag, CreditCard, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const todayTransactions = [
  { id: '1', orderNumber: 'ORD1234', customer: 'Rahul S.', amount: 181, time: '06:45 AM', method: 'Online', status: 'completed' },
  { id: '2', orderNumber: 'ORD1235', customer: 'Priya P.', amount: 95, time: '07:20 AM', method: 'COD', status: 'completed' },
  { id: '3', orderNumber: 'ORD1236', customer: 'Amit K.', amount: 432, time: '08:10 AM', method: 'Online', status: 'completed' },
  { id: '4', orderNumber: 'ORD1237', customer: 'Sneha G.', amount: 150, time: '09:30 AM', method: 'COD', status: 'pending' },
  { id: '5', orderNumber: 'ORD1238', customer: 'Vikash S.', amount: 280, time: '10:15 AM', method: 'Online', status: 'completed' },
];

const SellerTodayEarningsPage: React.FC = () => {
  const navigate = useNavigate();

  const totalEarnings = todayTransactions.reduce((sum, t) => sum + t.amount, 0);
  const onlineEarnings = todayTransactions.filter(t => t.method === 'Online').reduce((sum, t) => sum + t.amount, 0);
  const codEarnings = todayTransactions.filter(t => t.method === 'COD').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="font-display font-bold text-2xl">Today's Earnings</h1>
          <p className="text-muted-foreground">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="font-bold text-2xl text-primary">₹{totalEarnings}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Online</p>
                <p className="font-bold text-xl">₹{onlineEarnings}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">COD</p>
                <p className="font-bold text-xl">₹{codEarnings}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Orders</p>
                <p className="font-bold text-xl">{todayTransactions.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {todayTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between py-3 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{transaction.customer}</p>
                    <p className="text-sm text-muted-foreground">{transaction.orderNumber}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">₹{transaction.amount}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {transaction.method}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {transaction.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="bg-primary/10 rounded-xl p-4 flex items-center gap-3">
        <TrendingUp className="w-6 h-6 text-primary" />
        <div>
          <p className="font-semibold text-primary">15% higher than yesterday</p>
          <p className="text-sm text-muted-foreground">You earned ₹{totalEarnings - 980} more than yesterday</p>
        </div>
      </div>
    </div>
  );
};

export default SellerTodayEarningsPage;
