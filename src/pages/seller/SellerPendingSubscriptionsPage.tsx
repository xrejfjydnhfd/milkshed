import React, { useState } from 'react';
import { ArrowLeft, Search, Calendar, Phone, MapPin, Clock, Package, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { mockSubscriptions, mockProducts, mockUsers } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

const SellerPendingSubscriptionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const pendingSubscriptions = mockSubscriptions.filter(
    (s) => s.sellerId === 'sel_1' && s.status === 'pending'
  );

  const filteredSubscriptions = pendingSubscriptions.filter((sub) => {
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

  const handleApprove = (subId: string) => {
    toast({
      title: 'Subscription Approved',
      description: 'The subscription request has been approved successfully.',
    });
  };

  const handleReject = (subId: string) => {
    toast({
      title: 'Subscription Rejected',
      description: 'The subscription request has been rejected.',
      variant: 'destructive',
    });
  };

  const totalPotentialRevenue = pendingSubscriptions.reduce((sum, sub) => sum + sub.totalAmount, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Pending Subscriptions</h1>
          <p className="text-muted-foreground">{pendingSubscriptions.length} awaiting approval</p>
        </div>
      </div>

      {/* Alert Banner */}
      {pendingSubscriptions.length > 0 && (
        <div className="bg-amber-100 rounded-xl p-4 flex items-center gap-3">
          <Clock className="w-8 h-8 text-amber-600" />
          <div>
            <p className="font-semibold text-amber-800">New Subscription Requests</p>
            <p className="text-sm text-amber-700">
              {pendingSubscriptions.length} request(s) waiting for your approval
            </p>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="border-amber-500/30">
          <CardContent className="p-4">
            <Clock className="w-6 h-6 text-amber-500 mb-2" />
            <p className="text-2xl font-bold">{pendingSubscriptions.length}</p>
            <p className="text-sm text-muted-foreground">Pending Requests</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">Potential Revenue</p>
            <p className="text-2xl font-bold text-primary">₹{totalPotentialRevenue.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">If approved</p>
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
            <Card key={sub.id} className="border-amber-500/20">
              <CardContent className="p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-semibold">Request #{sub.id.slice(-8)}</p>
                    <Badge className="bg-amber-100 text-amber-700 mt-1">Pending Approval</Badge>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">₹{sub.totalAmount}</p>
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
                    <p className="text-xs text-muted-foreground">Preferred time</p>
                  </div>
                </div>

                {/* Start Date */}
                <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-lg mb-4">
                  <Calendar className="w-5 h-5 text-amber-600" />
                  <div>
                    <p className="text-sm font-medium">Requested Start Date</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(sub.startDate).toLocaleDateString('en-IN', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 border-destructive text-destructive hover:bg-destructive/10"
                    onClick={() => handleReject(sub.id)}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button className="flex-1" onClick={() => handleApprove(sub.id)}>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {filteredSubscriptions.length === 0 && (
          <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
            <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No pending subscription requests</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerPendingSubscriptionsPage;
