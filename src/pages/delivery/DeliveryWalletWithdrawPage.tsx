import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Wallet, CreditCard, Building2, ArrowRight, CheckCircle,
  Clock, IndianRupee, AlertCircle, Smartphone
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

interface WithdrawMethod {
  id: string;
  type: 'bank' | 'upi';
  name: string;
  details: string;
  icon: React.ReactNode;
}

const DeliveryWalletWithdrawPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { profile } = useAuth();
  
  const [availableBalance] = useState(2450);
  const [pendingBalance] = useState(580);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAddMethod, setShowAddMethod] = useState(false);
  
  // Bank/UPI Details Form
  const [bankDetails, setBankDetails] = useState({
    accountNumber: '',
    confirmAccountNumber: '',
    ifscCode: '',
    accountHolderName: profile?.name || '',
    upiId: '',
  });

  const withdrawMethods: WithdrawMethod[] = [
    {
      id: 'bank',
      type: 'bank',
      name: 'Bank Account',
      details: bankDetails.accountNumber 
        ? `****${bankDetails.accountNumber.slice(-4)}` 
        : 'Not added',
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      id: 'upi',
      type: 'upi',
      name: 'UPI',
      details: 'Add UPI ID',
      icon: <Smartphone className="w-5 h-5" />,
    },
  ];

  const quickAmounts = [500, 1000, 1500, 2000];

  const handleWithdraw = async () => {
    const amount = parseFloat(withdrawAmount);
    
    if (!amount || amount < 100) {
      toast({
        title: 'Invalid Amount',
        description: 'Minimum withdrawal amount is ₹100',
        variant: 'destructive',
      });
      return;
    }

    if (amount > availableBalance) {
      toast({
        title: 'Insufficient Balance',
        description: 'You cannot withdraw more than your available balance',
        variant: 'destructive',
      });
      return;
    }

    if (!selectedMethod) {
      toast({
        title: 'Select Method',
        description: 'Please select a withdrawal method',
        variant: 'destructive',
      });
      return;
    }

    if (selectedMethod === 'bank' && !bankDetails.accountNumber) {
      setShowAddMethod(true);
      return;
    }

    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: 'Withdrawal Requested!',
        description: `₹${amount} will be transferred within 24-48 hours`,
      });
      navigate('/delivery/wallet');
    }, 2000);
  };

  const handleSaveBankDetails = () => {
    if (bankDetails.accountNumber !== bankDetails.confirmAccountNumber) {
      toast({
        title: 'Account Mismatch',
        description: 'Account numbers do not match',
        variant: 'destructive',
      });
      return;
    }

    if (!bankDetails.ifscCode || bankDetails.ifscCode.length !== 11) {
      toast({
        title: 'Invalid IFSC',
        description: 'Please enter a valid 11-character IFSC code',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'Bank Details Saved',
      description: 'Your bank account has been added successfully',
    });
    setShowAddMethod(false);
    setSelectedMethod('bank');
  };

  const handleSaveUPI = () => {
    if (!bankDetails.upiId || !bankDetails.upiId.includes('@')) {
      toast({
        title: 'Invalid UPI ID',
        description: 'Please enter a valid UPI ID (e.g., name@upi)',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'UPI Linked',
      description: 'Your UPI ID has been added successfully',
    });
    setShowAddMethod(false);
    setSelectedMethod('upi');
  };

  if (showAddMethod) {
    return (
      <div className="space-y-6 animate-fade-in pb-6">
        <div>
          <h1 className="font-display font-bold text-2xl">Add Payment Method</h1>
          <p className="text-muted-foreground">Add bank account or UPI for withdrawals</p>
        </div>

        {/* Bank Account Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              Bank Account Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Account Holder Name</label>
              <Input
                value={bankDetails.accountHolderName}
                onChange={(e) => setBankDetails({
                  ...bankDetails,
                  accountHolderName: e.target.value
                })}
                placeholder="Enter account holder name"
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Account Number</label>
              <Input
                type="text"
                value={bankDetails.accountNumber}
                onChange={(e) => setBankDetails({
                  ...bankDetails,
                  accountNumber: e.target.value.replace(/\D/g, '')
                })}
                placeholder="Enter account number"
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Confirm Account Number</label>
              <Input
                type="text"
                value={bankDetails.confirmAccountNumber}
                onChange={(e) => setBankDetails({
                  ...bankDetails,
                  confirmAccountNumber: e.target.value.replace(/\D/g, '')
                })}
                placeholder="Re-enter account number"
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">IFSC Code</label>
              <Input
                value={bankDetails.ifscCode}
                onChange={(e) => setBankDetails({
                  ...bankDetails,
                  ifscCode: e.target.value.toUpperCase().slice(0, 11)
                })}
                placeholder="Enter IFSC code (e.g., SBIN0001234)"
                className="mt-1"
                maxLength={11}
              />
            </div>
            <Button onClick={handleSaveBankDetails} className="w-full">
              Save Bank Account
            </Button>
          </CardContent>
        </Card>

        {/* UPI Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="w-5 h-5" />
              UPI ID
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">UPI ID</label>
              <Input
                value={bankDetails.upiId}
                onChange={(e) => setBankDetails({
                  ...bankDetails,
                  upiId: e.target.value.toLowerCase()
                })}
                placeholder="yourname@upi"
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-1">
                e.g., mobilenumber@paytm, name@ybl
              </p>
            </div>
            <Button onClick={handleSaveUPI} className="w-full">
              Link UPI
            </Button>
          </CardContent>
        </Card>

        <Button variant="outline" onClick={() => setShowAddMethod(false)} className="w-full">
          Cancel
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl">Withdraw Earnings</h1>
        <p className="text-muted-foreground">Transfer money to your bank or UPI</p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
          <CardContent className="p-4">
            <p className="text-green-100 text-sm">Available Balance</p>
            <p className="font-display font-bold text-2xl">₹{availableBalance.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-1 text-amber-100 text-sm">
              <Clock className="w-3 h-3" />
              Pending
            </div>
            <p className="font-display font-bold text-2xl">₹{pendingBalance.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      {/* Amount Input */}
      <Card>
        <CardHeader>
          <CardTitle>Withdrawal Amount</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-muted-foreground">₹</span>
            <Input
              type="number"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              placeholder="0"
              className="pl-10 h-14 text-2xl font-bold text-center"
            />
          </div>
          
          {/* Quick Amount Buttons */}
          <div className="flex gap-2">
            {quickAmounts.map((amount) => (
              <Button
                key={amount}
                variant={withdrawAmount === amount.toString() ? 'default' : 'outline'}
                size="sm"
                onClick={() => setWithdrawAmount(amount.toString())}
                className="flex-1"
              >
                ₹{amount}
              </Button>
            ))}
          </div>

          <Button
            variant="ghost"
            className="w-full text-primary"
            onClick={() => setWithdrawAmount(availableBalance.toString())}
          >
            Withdraw Full Balance (₹{availableBalance})
          </Button>
        </CardContent>
      </Card>

      {/* Withdrawal Method */}
      <Card>
        <CardHeader>
          <CardTitle>Select Withdrawal Method</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {withdrawMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => {
                if (method.id === 'bank' && !profile?.bank_account) {
                  setShowAddMethod(true);
                } else if (method.id === 'upi') {
                  setShowAddMethod(true);
                } else {
                  setSelectedMethod(method.id);
                }
              }}
              className={cn(
                'w-full flex items-center gap-4 p-4 rounded-xl border transition-all',
                selectedMethod === method.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              )}
            >
              <div className={cn(
                'w-12 h-12 rounded-full flex items-center justify-center',
                method.type === 'bank' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
              )}>
                {method.icon}
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">{method.name}</p>
                <p className="text-sm text-muted-foreground">{method.details}</p>
              </div>
              {selectedMethod === method.id && (
                <CheckCircle className="w-5 h-5 text-primary" />
              )}
            </button>
          ))}

          <Button
            variant="outline"
            className="w-full"
            onClick={() => setShowAddMethod(true)}
          >
            + Add New Payment Method
          </Button>
        </CardContent>
      </Card>

      {/* Info */}
      <div className="bg-blue-50 rounded-xl p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium text-blue-800">Withdrawal Information</p>
          <ul className="text-blue-700 mt-1 space-y-1">
            <li>• Minimum withdrawal: ₹100</li>
            <li>• Processing time: 24-48 hours</li>
            <li>• No withdrawal fees</li>
          </ul>
        </div>
      </div>

      {/* Withdraw Button */}
      <Button
        onClick={handleWithdraw}
        disabled={!withdrawAmount || !selectedMethod || isProcessing}
        className="w-full h-14 text-lg"
      >
        {isProcessing ? (
          'Processing...'
        ) : (
          <>
            Withdraw ₹{withdrawAmount || '0'}
            <ArrowRight className="w-5 h-5 ml-2" />
          </>
        )}
      </Button>
    </div>
  );
};

export default DeliveryWalletWithdrawPage;
