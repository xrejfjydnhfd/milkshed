import React, { useState } from 'react';
import { ArrowLeft, DollarSign, Clock, TrendingUp, Package, Download, CreditCard, ArrowUpRight, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

const SellerWithdrawPage: React.FC = () => {
  const navigate = useNavigate();
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const completedOrders = mockOrders.filter((o) => o.status === 'delivered');
  const totalEarnings = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingPayout = Math.round(totalEarnings * 0.3);
  const availableBalance = Math.round(totalEarnings * 0.7);

  const bankDetails = {
    bankName: 'HDFC Bank',
    accountNumber: '****4532',
    ifsc: 'HDFC0001234',
    upi: 'dairy@upi',
  };

  const handleWithdraw = () => {
    toast({
      title: 'Withdrawal Initiated',
      description: `₹${withdrawAmount || availableBalance} will be transferred to your bank account within 24 hours.`,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Withdraw Money</h1>
          <p className="text-muted-foreground">Transfer to your bank account</p>
        </div>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground">
        <div className="flex items-center gap-2 mb-2">
          <Wallet className="w-6 h-6" />
          <span className="text-sm opacity-90">Available Balance</span>
        </div>
        <p className="text-4xl font-bold mb-4">₹{availableBalance.toLocaleString()}</p>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="opacity-70">Total Earnings</p>
            <p className="font-semibold">₹{totalEarnings.toLocaleString()}</p>
          </div>
          <div>
            <p className="opacity-70">Pending</p>
            <p className="font-semibold">₹{pendingPayout.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Quick Amounts */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">Select Amount</h3>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[1000, 2000, 5000].map((amount) => (
            <Button
              key={amount}
              variant={withdrawAmount === amount.toString() ? 'default' : 'outline'}
              onClick={() => setWithdrawAmount(amount.toString())}
            >
              ₹{amount}
            </Button>
          ))}
        </div>
        <Button
          variant={withdrawAmount === availableBalance.toString() ? 'default' : 'outline'}
          className="w-full"
          onClick={() => setWithdrawAmount(availableBalance.toString())}
        >
          Withdraw All (₹{availableBalance})
        </Button>
      </div>

      {/* Bank Details */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Transfer To</h3>
          <Button variant="ghost" size="sm">Change</Button>
        </div>
        <div className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-medium">{bankDetails.bankName}</p>
            <p className="text-sm text-muted-foreground">A/C: {bankDetails.accountNumber}</p>
          </div>
          <Badge variant="outline" className="text-green-600 border-green-600">Verified</Badge>
        </div>
        <div className="mt-3 p-3 bg-secondary/50 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">UPI:</span>
            <span className="font-medium">{bankDetails.upi}</span>
          </div>
        </div>
      </div>

      {/* Recent Withdrawals */}
      <div className="bg-card rounded-xl border border-border">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold">Recent Withdrawals</h3>
        </div>
        <div className="divide-y divide-border">
          {[
            { amount: 5000, date: 'Dec 1, 2024', status: 'completed' },
            { amount: 3000, date: 'Nov 28, 2024', status: 'completed' },
            { amount: 8000, date: 'Nov 20, 2024', status: 'completed' },
          ].map((withdrawal, idx) => (
            <div key={idx} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">₹{withdrawal.amount}</p>
                <p className="text-sm text-muted-foreground">{withdrawal.date}</p>
              </div>
              <Badge className="bg-green-100 text-green-800">
                {withdrawal.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Withdraw Button */}
      <Button className="w-full" size="lg" onClick={handleWithdraw}>
        <ArrowUpRight className="w-5 h-5 mr-2" />
        Withdraw ₹{withdrawAmount || availableBalance}
      </Button>
    </div>
  );
};

export default SellerWithdrawPage;
