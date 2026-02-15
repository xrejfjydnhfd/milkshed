import React, { useState } from 'react';
import { IndianRupee, TrendingUp, Package, Clock, Calendar, Download, ChevronRight, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

const DeliveryEarningsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('today');

  const earningsData = {
    today: {
      total: 450,
      deliveries: 5,
      hours: 4.5,
      perDelivery: 90,
      incentive: 50,
    },
    week: {
      total: 3200,
      deliveries: 38,
      hours: 32,
      perDelivery: 84,
      incentive: 400,
    },
    month: {
      total: 12500,
      deliveries: 156,
      hours: 140,
      perDelivery: 80,
      incentive: 1500,
    },
  };

  const recentPayouts = [
    { id: 1, date: '5 Dec 2024', amount: 3200, status: 'completed', deliveries: 38 },
    { id: 2, date: '28 Nov 2024', amount: 3450, status: 'completed', deliveries: 42 },
    { id: 3, date: '21 Nov 2024', amount: 2980, status: 'completed', deliveries: 35 },
  ];

  const todayBreakdown = [
    { time: '6:00 AM', deliveries: 2, earnings: 180, area: 'Sector 15' },
    { time: '8:30 AM', deliveries: 2, earnings: 170, area: 'Sector 22' },
    { time: '11:00 AM', deliveries: 1, earnings: 100, area: 'Sector 18' },
  ];

  const currentData = earningsData[activeTab as keyof typeof earningsData];

  return (
    <div className="p-4 space-y-6 pb-24">
      {/* Balance Card */}
      <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/80 text-sm">Available Balance</p>
              <p className="text-3xl font-bold">₹{earningsData.today.total}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Wallet className="w-6 h-6" />
            </div>
          </div>
          <Button className="w-full bg-white text-orange-600 hover:bg-white/90">
            Withdraw to Bank
          </Button>
        </CardContent>
      </Card>

      {/* Period Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="week">This Week</TabsTrigger>
          <TabsTrigger value="month">This Month</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-4">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <IndianRupee className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">₹{currentData.total}</p>
                    <p className="text-xs text-muted-foreground">Total Earnings</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                    <Package className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{currentData.deliveries}</p>
                    <p className="text-xs text-muted-foreground">Deliveries</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">₹{currentData.perDelivery}</p>
                    <p className="text-xs text-muted-foreground">Per Delivery</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{currentData.hours}h</p>
                    <p className="text-xs text-muted-foreground">Active Hours</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Incentive Banner */}
          {currentData.incentive > 0 && (
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-700">Incentive Earned 🎉</p>
                    <p className="text-xl font-bold text-green-600">+₹{currentData.incentive}</p>
                  </div>
                  <Badge className="bg-green-500">Bonus</Badge>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Today's Breakdown */}
      {activeTab === 'today' && (
        <div>
          <h3 className="font-display font-bold mb-3">Today's Breakdown</h3>
          <div className="space-y-2">
            {todayBreakdown.map((item, index) => (
              <Card key={index}>
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{item.time}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.deliveries} deliveries • {item.area}
                        </p>
                      </div>
                    </div>
                    <p className="font-bold text-green-600">+₹{item.earnings}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Recent Payouts */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-bold">Payout History</h3>
          <Button variant="ghost" size="sm" className="text-orange-500">
            View All
          </Button>
        </div>
        <div className="space-y-2">
          {recentPayouts.map((payout) => (
            <Card key={payout.id}>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Download className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">Weekly Payout</p>
                      <p className="text-sm text-muted-foreground">
                        {payout.date} • {payout.deliveries} deliveries
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹{payout.amount}</p>
                    <Badge variant="secondary" className="text-xs">
                      {payout.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeliveryEarningsPage;
