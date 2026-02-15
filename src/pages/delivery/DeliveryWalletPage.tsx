import React, { useState } from 'react';
import { ArrowLeft, Wallet, ArrowDownLeft, ArrowUpRight, Download, Calendar, IndianRupee, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';

const DeliveryWalletPage: React.FC = () => {
  const navigate = useNavigate();
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [showWithdrawDialog, setShowWithdrawDialog] = useState(false);

  const walletBalance = 4560;
  const codCollected = 1250;
  const pendingSettlement = 3200;

  const transactions = [
    { id: 1, type: 'credit', amount: 850, description: 'Weekly Earnings', date: '2024-01-08', status: 'completed' },
    { id: 2, type: 'debit', amount: 500, description: 'Withdrawal to Bank', date: '2024-01-07', status: 'completed' },
    { id: 3, type: 'credit', amount: 1200, description: 'Bonus - 100 Deliveries', date: '2024-01-06', status: 'completed' },
    { id: 4, type: 'credit', amount: 650, description: 'Daily Earnings', date: '2024-01-05', status: 'completed' },
    { id: 5, type: 'debit', amount: 1000, description: 'Withdrawal to Bank', date: '2024-01-03', status: 'completed' },
  ];

  const pendingPayouts = [
    { id: 1, amount: 1500, date: '2024-01-10', status: 'processing' },
    { id: 2, amount: 1700, date: '2024-01-12', status: 'pending' },
  ];

  const handleWithdraw = () => {
    const amount = Number(withdrawAmount);
    if (!amount || amount < 100) {
      toast({ title: 'Invalid Amount', description: 'Minimum withdrawal is ₹100', variant: 'destructive' });
      return;
    }
    if (amount > walletBalance) {
      toast({ title: 'Insufficient Balance', description: 'You do not have enough balance', variant: 'destructive' });
      return;
    }
    toast({ title: 'Withdrawal Requested', description: `₹${amount} will be credited to your bank within 24 hours` });
    setWithdrawDialog(false);
    setWithdrawAmount('');
  };

  const setWithdrawDialog = setShowWithdrawDialog;

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-xl">Wallet & Earnings</h1>
      </div>

      {/* Wallet Balance Card */}
      <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wallet className="w-6 h-6" />
              <span className="font-medium">Wallet Balance</span>
            </div>
            <Dialog open={showWithdrawDialog} onOpenChange={setShowWithdrawDialog}>
              <DialogTrigger asChild>
                <Button variant="secondary" size="sm">Withdraw</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Withdraw to Bank</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <p className="text-sm text-muted-foreground">Available: ₹{walletBalance.toLocaleString()}</p>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                  />
                  <div className="flex gap-2">
                    {[500, 1000, 2000].map(amt => (
                      <Button key={amt} variant="outline" size="sm" onClick={() => setWithdrawAmount(String(amt))}>
                        ₹{amt}
                      </Button>
                    ))}
                  </div>
                  <Button onClick={handleWithdraw} className="w-full bg-orange-500 hover:bg-orange-600">
                    Withdraw
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <p className="text-3xl font-bold mb-4">₹{walletBalance.toLocaleString()}</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-xs text-white/80">COD Collected</p>
              <p className="text-lg font-bold">₹{codCollected.toLocaleString()}</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-xs text-white/80">Pending Settlement</p>
              <p className="text-lg font-bold">₹{pendingSettlement.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="transactions" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-3 mt-4">
          {transactions.map(tx => (
            <Card key={tx.id}>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'credit' ? 'bg-green-100' : 'bg-red-100'}`}>
                    {tx.type === 'credit' ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-600" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{tx.description}</p>
                    <p className="text-xs text-muted-foreground">{tx.date}</p>
                  </div>
                </div>
                <p className={`font-bold ${tx.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                  {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
                </p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="payouts" className="space-y-3 mt-4">
          {pendingPayouts.map(payout => (
            <Card key={payout.id}>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Scheduled Payout</p>
                    <p className="text-xs text-muted-foreground">Expected: {payout.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">₹{payout.amount}</p>
                  <Badge variant={payout.status === 'processing' ? 'default' : 'secondary'} className="text-xs">
                    {payout.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Download Statement */}
      <Button variant="outline" className="w-full" onClick={() => toast({ title: 'Downloading...', description: 'Your statement will be downloaded' })}>
        <Download className="w-4 h-4 mr-2" />
        Download Statement (PDF)
      </Button>
    </div>
  );
};

export default DeliveryWalletPage;
