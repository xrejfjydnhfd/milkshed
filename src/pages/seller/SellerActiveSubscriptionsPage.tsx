import React, { useState } from 'react';
import { ArrowLeft, Search, Calendar, Phone, MapPin, Clock, Package, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { mockSubscriptions, mockProducts, mockUsers } from '@/lib/mock-data';

const SellerActiveSubscriptionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const activeSubscriptions = mockSubscriptions.filter(
    (s) => s.sellerId === 'sel_1' && s.status === 'active'
  );

  const filteredSubscriptions = activeSubscriptions.filter((sub) => {
    const user = mockUsers.find((u) => u.id === sub.userId);
    const product = mockProducts.find((p) => p.id === sub.productId);
    return (
      user?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const getUser = (userId: string) => mockUsers.find((u) => u.id === userId);
  const getProduct = (productId: string) => mockProducts.find((p) => p.id === productId);

  const totalMonthlyRevenue = activeSubscriptions.reduce((sum, sub) => {
    return sum + (sub.totalAmount / sub.durationMonths);
  }, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Active Subscriptions</h1>
          <p className="text-muted-foreground">{activeSubscriptions.length} active plans</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="border-primary/30">
          <CardContent className="p-4">
            <CheckCircle className="w-6 h-6 text-primary mb-2" />
            <p className="text-2xl font-bold">{activeSubscriptions.length}</p>
            <p className="text-sm text-muted-foreground">Active Plans</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">Monthly Revenue</p>
            <p className="text-2xl font-bold text-primary">₹{Math.round(totalMonthlyRevenue).toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">From subscriptions</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search subscriptions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Subscriptions List */}
      <div className="space-y-4">
        {filteredSubscriptions.map((sub) => {
          const user = getUser(sub.userId);
          const product = getProduct(sub.productId);

          return (
            <Card key={sub.id} className="border-primary/20">
              <CardContent className="p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-semibold">Subscription #{sub.id.slice(-8)}</p>
                    <Badge className="bg-primary/20 text-primary mt-1">Active</Badge>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">₹{sub.totalAmount / sub.durationMonths}/mo</p>
                    <p className="text-xs text-muted-foreground">{sub.durationMonths} month plan</p>
                  </div>
                </div>

                {/* Customer Details */}
                <div className="bg-secondary/50 rounded-lg p-3 mb-4">
                  <p className="font-semibold text-sm mb-2">Customer Details</p>
                  <p className="font-medium">{user?.name || 'Customer'}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Phone className="w-4 h-4" />
                    <span>{user?.phone || 'N/A'}</span>
                    <Button variant="ghost" size="sm" className="ml-auto h-7 text-xs">
                      Call
                    </Button>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground mt-1">
                    <MapPin className="w-4 h-4 mt-0.5" />
                    <span className="line-clamp-2">{user?.address || 'N/A'}</span>
                  </div>
                </div>

                {/* Product & Delivery Info */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-card rounded-lg p-3 border border-border">
                    <Package className="w-4 h-4 text-muted-foreground mb-1" />
                    <p className="font-medium text-sm">{product?.name || 'Product'}</p>
                    <p className="text-xs text-muted-foreground">{sub.quantityLitres}L per delivery</p>
                  </div>
                  <div className="bg-card rounded-lg p-3 border border-border">
                    <Clock className="w-4 h-4 text-muted-foreground mb-1" />
                    <p className="font-medium text-sm">{sub.timeSlot}</p>
                    <p className="text-xs text-muted-foreground">Daily delivery</p>
                  </div>
                </div>

                {/* Next Delivery */}
                <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Next Delivery</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(sub.nextDeliveryDate).toLocaleDateString('en-IN', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                        })}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => navigate('/seller/subscriptions/schedule')}>
                    View Schedule
                  </Button>
                </div>

                {/* Subscription Period */}
                <div className="mt-4 pt-3 border-t border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Start Date</span>
                    <span className="font-medium">{new Date(sub.startDate).toLocaleDateString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-muted-foreground">End Date</span>
                    <span className="font-medium">{new Date(sub.endDate).toLocaleDateString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-muted-foreground">Paid Amount</span>
                    <span className="font-medium text-primary">₹{sub.paidAmount}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {filteredSubscriptions.length === 0 && (
          <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
            <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No active subscriptions found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerActiveSubscriptionsPage;
