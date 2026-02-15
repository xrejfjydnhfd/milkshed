import React, { useState } from 'react';
import { 
  IndianRupee, 
  TrendingUp, 
  CreditCard, 
  Download, 
  Filter, 
  Calendar,
  CheckCircle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  BanknoteIcon
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Transaction {
  id: string;
  type: 'order' | 'subscription' | 'payout' | 'refund';
  description: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  orderId?: string;
  customerId?: string;
}

const SellerPaymentsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [period, setPeriod] = useState('week');

  const stats = {
    totalRevenue: 45680,
    pendingPayouts: 12500,
    todayEarnings: 3250,
    completedOrders: 156,
  };

  const transactions: Transaction[] = [
    {
      id: 'TXN001',
      type: 'order',
      description: 'Order #ORD001 - Rahul Sharma',
      amount: 280,
      status: 'completed',
      date: '10 Dec 2024, 9:30 AM',
      orderId: 'ORD001',
    },
    {
      id: 'TXN002',
      type: 'subscription',
      description: 'Subscription payment - Priya Singh',
      amount: 1890,
      status: 'completed',
      date: '10 Dec 2024, 8:00 AM',
      customerId: 'CUS002',
    },
    {
      id: 'TXN003',
      type: 'payout',
      description: 'Weekly payout to bank',
      amount: -15000,
      status: 'completed',
      date: '9 Dec 2024, 6:00 PM',
    },
    {
      id: 'TXN004',
      type: 'refund',
      description: 'Refund - Order #ORD098 cancelled',
      amount: -150,
      status: 'completed',
      date: '9 Dec 2024, 2:00 PM',
      orderId: 'ORD098',
    },
    {
      id: 'TXN005',
      type: 'order',
      description: 'Order #ORD002 - Amit Kumar',
      amount: 450,
      status: 'pending',
      date: '10 Dec 2024, 11:00 AM',
      orderId: 'ORD002',
    },
  ];

  const getTypeIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'order':
        return <ArrowUpRight className="w-4 h-4 text-green-600" />;
      case 'subscription':
        return <Calendar className="w-4 h-4 text-blue-600" />;
      case 'payout':
        return <ArrowDownRight className="w-4 h-4 text-orange-600" />;
      case 'refund':
        return <ArrowDownRight className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getTypeBadge = (type: Transaction['type']) => {
    const config = {
      order: { label: 'Order', className: 'bg-green-100 text-green-700' },
      subscription: { label: 'Subscription', className: 'bg-blue-100 text-blue-700' },
      payout: { label: 'Payout', className: 'bg-orange-100 text-orange-700' },
      refund: { label: 'Refund', className: 'bg-red-100 text-red-700' },
    };
    const c = config[type];
    return <Badge className={c.className}>{c.label}</Badge>;
  };

  const filteredTransactions = transactions.filter((t) => {
    if (activeTab === 'all') return true;
    return t.type === activeTab;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl">Payments</h1>
          <p className="text-muted-foreground">Track revenue and manage payouts</p>
        </div>
        <div className="flex gap-2">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-xl font-bold">₹{stats.totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Payout</p>
                <p className="text-xl font-bold">₹{stats.pendingPayouts.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Today's Earnings</p>
                <p className="text-xl font-bold">₹{stats.todayEarnings.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed Orders</p>
                <p className="text-xl font-bold">{stats.completedOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payout Card */}
      <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-foreground/80 text-sm">Available for Payout</p>
              <p className="text-3xl font-bold mt-1">₹{stats.pendingPayouts.toLocaleString()}</p>
              <p className="text-sm text-primary-foreground/70 mt-1">Next auto-payout: Friday</p>
            </div>
            <Button className="bg-white text-primary hover:bg-white/90">
              <BanknoteIcon className="w-4 h-4 mr-2" />
              Withdraw Now
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Transactions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="order">Orders</TabsTrigger>
              <TabsTrigger value="subscription">Subscriptions</TabsTrigger>
              <TabsTrigger value="payout">Payouts</TabsTrigger>
              <TabsTrigger value="refund">Refunds</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              <div className="space-y-3">
                {filteredTransactions.map((txn) => (
                  <div
                    key={txn.id}
                    className="flex items-center gap-4 p-4 border rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      {getTypeIcon(txn.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{txn.description}</span>
                        {getTypeBadge(txn.type)}
                      </div>
                      <p className="text-sm text-muted-foreground">{txn.date}</p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-bold ${
                          txn.amount >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {txn.amount >= 0 ? '+' : ''}₹{Math.abs(txn.amount)}
                      </p>
                      <Badge
                        variant="secondary"
                        className={
                          txn.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : txn.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }
                      >
                        {txn.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Bank Details */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Bank Account</CardTitle>
            <Button variant="ghost" size="sm">
              Edit
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium">HDFC Bank</p>
              <p className="text-sm text-muted-foreground">Account ending in ****4567</p>
            </div>
            <Badge className="bg-green-100 text-green-700">Verified</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SellerPaymentsPage;
