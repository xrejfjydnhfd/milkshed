import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, CreditCard, IndianRupee, Smartphone, Check, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

const WalletPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showAddMoneyDialog, setShowAddMoneyDialog] = useState(false);
  const [amount, setAmount] = useState('');
  const [balance, setBalance] = useState(1250);
  const [paymentMethod, setPaymentMethod] = useState<'phonepe' | 'card'>('phonepe');
  const [step, setStep] = useState<'input' | 'processing' | 'success'>('input');
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'debit',
      amount: 220,
      description: 'Order #ORD001 - Fresh Dairy Farm',
      date: '2024-12-06 07:30 AM',
      status: 'completed',
    },
    {
      id: '2',
      type: 'credit',
      amount: 500,
      description: 'Wallet Recharge via PhonePe',
      date: '2024-12-05 10:15 AM',
      status: 'completed',
    },
    {
      id: '3',
      type: 'credit',
      amount: 50,
      description: 'Cashback - First Subscription',
      date: '2024-12-04 08:00 AM',
      status: 'completed',
    },
    {
      id: '4',
      type: 'debit',
      amount: 175,
      description: 'Order #ORD002 - Gokul Dairy',
      date: '2024-12-03 07:45 AM',
      status: 'completed',
    },
    {
      id: '5',
      type: 'credit',
      amount: 100,
      description: 'Referral Bonus',
      date: '2024-12-02 12:00 PM',
      status: 'completed',
    },
  ]);

  const quickAmounts = [100, 250, 500, 1000];
  const UPI_ID = '8827937871-5@axl';

  const totalCredited = transactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0);
  const totalSpent = transactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0);

  const handleAddMoney = () => {
    const amountNum = parseInt(amount);
    if (!amountNum || amountNum < 10) {
      toast({ title: 'Invalid Amount', description: 'Minimum amount is ₹10', variant: 'destructive' });
      return;
    }

    if (paymentMethod === 'phonepe') {
      // Create UPI payment URL
      const upiUrl = `upi://pay?pa=${UPI_ID}&pn=DoodhWala&am=${amountNum}&cu=INR&tn=WalletRecharge-${Date.now()}`;
      window.location.href = upiUrl;
      
      setStep('processing');
      
      // Simulate payment success after redirect
      setTimeout(() => {
        handlePaymentSuccess(amountNum);
      }, 3000);
    } else {
      // Card payment flow
      setStep('processing');
      setTimeout(() => {
        handlePaymentSuccess(amountNum);
      }, 2000);
    }
  };

  const handlePaymentSuccess = (amountNum: number) => {
    setBalance(prev => prev + amountNum);
    
    // Add transaction
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'credit',
      amount: amountNum,
      description: `Wallet Recharge via ${paymentMethod === 'phonepe' ? 'PhonePe' : 'Card'}`,
      date: new Date().toLocaleString('en-IN'),
      status: 'completed',
    };
    setTransactions(prev => [newTransaction, ...prev]);
    
    setStep('success');
    
    toast({ 
      title: 'Money Added Successfully! 🎉', 
      description: `₹${amountNum} added to your wallet` 
    });
  };

  const resetDialog = () => {
    setShowAddMoneyDialog(false);
    setAmount('');
    setStep('input');
  };

  return (
    <div className="p-4 space-y-4 pb-24 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-2">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-2xl">My Wallet</h1>
      </div>

      {/* Balance Card */}
      <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0 overflow-hidden">
        <CardContent className="p-6 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <Wallet className="w-5 h-5" />
              <span className="text-primary-foreground/80">Available Balance</span>
            </div>
            <p className="text-4xl font-display font-bold mb-4">₹{balance.toLocaleString()}</p>
            <Button 
              className="bg-white text-primary hover:bg-white/90"
              onClick={() => setShowAddMoneyDialog(true)}
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Money
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <ArrowDownLeft className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="font-semibold">₹{totalCredited}</p>
              <p className="text-xs text-muted-foreground">Total Added</p>
            </div>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="font-semibold">₹{totalSpent}</p>
              <p className="text-xs text-muted-foreground">Total Spent</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Benefits */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-100">
        <CardContent className="p-4">
          <h3 className="font-semibold mb-2">💡 Why use Wallet?</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>✓ Faster checkout - No payment delays</li>
            <li>✓ Get extra 2% cashback on all orders</li>
            <li>✓ Easy refunds directly to wallet</li>
            <li>✓ Auto-pay for subscriptions</li>
          </ul>
        </CardContent>
      </Card>

      {/* Transactions */}
      <div>
        <h2 className="font-display text-lg font-bold mb-3">Recent Transactions</h2>
        <div className="space-y-2">
          {transactions.map((transaction) => (
            <Card key={transaction.id}>
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'credit' ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-600" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{transaction.description}</p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Money Dialog */}
      <Dialog open={showAddMoneyDialog} onOpenChange={(open) => { if (!open) resetDialog(); else setShowAddMoneyDialog(true); }}>
        <DialogContent className="max-w-sm">
          {step === 'input' && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-primary" />
                  Add Money to Wallet
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-10 text-2xl h-14 font-bold"
                  />
                </div>
                
                <div className="flex gap-2">
                  {quickAmounts.map((amt) => (
                    <Button
                      key={amt}
                      variant={amount === amt.toString() ? 'default' : 'outline'}
                      size="sm"
                      className="flex-1"
                      onClick={() => setAmount(amt.toString())}
                    >
                      +₹{amt}
                    </Button>
                  ))}
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-medium">Pay using</p>
                  <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as 'phonepe' | 'card')} className="space-y-2">
                    <div
                      className={cn(
                        'flex items-center space-x-3 p-3 rounded-xl border cursor-pointer transition-all',
                        paymentMethod === 'phonepe' ? 'border-primary bg-primary/5' : 'border-border'
                      )}
                      onClick={() => setPaymentMethod('phonepe')}
                    >
                      <RadioGroupItem value="phonepe" id="pay-phonepe" />
                      <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                        <Smartphone className="w-4 h-4 text-purple-600" />
                      </div>
                      <Label htmlFor="pay-phonepe" className="flex-1 cursor-pointer">
                        PhonePe / UPI
                      </Label>
                    </div>
                    <div
                      className={cn(
                        'flex items-center space-x-3 p-3 rounded-xl border cursor-pointer transition-all',
                        paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-border'
                      )}
                      onClick={() => setPaymentMethod('card')}
                    >
                      <RadioGroupItem value="card" id="pay-card" />
                      <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                        <CreditCard className="w-4 h-4 text-blue-600" />
                      </div>
                      <Label htmlFor="pay-card" className="flex-1 cursor-pointer">
                        Debit / Credit Card
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={resetDialog}>
                  Cancel
                </Button>
                <Button onClick={handleAddMoney} disabled={!amount || parseInt(amount) < 10}>
                  Add ₹{amount || 0}
                </Button>
              </DialogFooter>
            </>
          )}

          {step === 'processing' && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mb-4 animate-pulse">
                <Smartphone className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Processing Payment...</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Complete payment in your UPI app
              </p>
              <p className="text-sm">
                Amount: <span className="font-bold text-primary">₹{amount}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                UPI ID: {UPI_ID}
              </p>
            </div>
          )}

          {step === 'success' && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Money Added Successfully! 🎉</h3>
              <p className="text-2xl font-bold text-primary mb-4">₹{amount}</p>
              <p className="text-sm text-muted-foreground mb-4">
                New Balance: <span className="font-semibold">₹{balance}</span>
              </p>
              <Button onClick={resetDialog} className="w-full">
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default WalletPage;