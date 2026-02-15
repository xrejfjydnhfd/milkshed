import React, { useState } from 'react';
import { ArrowLeft, Search, Package, Calendar, User, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockSubscriptions, getUserById, getProductById } from '@/lib/mock-data';

const SellerTotalSubscriptionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const subscriptions = mockSubscriptions.filter(s => s.sellerId === 'sel_1' || s.sellerId === 'sel_2' || s.sellerId === 'sel_3');

  const filteredSubscriptions = subscriptions.filter(sub => {
    const user = getUserById(sub.userId);
    const product = getProductById(sub.productId);
    return user?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'paused': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-secondary text-foreground';
    }
  };

  const totalRevenue = subscriptions.reduce((sum, s) => sum + s.totalAmount, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Total Subscriptions</h1>
          <p className="text-muted-foreground">{subscriptions.length} subscriptions</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-primary/10 rounded-xl p-4">
          <p className="text-2xl font-bold text-primary">{subscriptions.length}</p>
          <p className="text-sm text-muted-foreground">Total</p>
        </div>
        <div className="bg-green-100 rounded-xl p-4">
          <p className="text-2xl font-bold text-green-700">₹{totalRevenue}</p>
          <p className="text-sm text-green-600">Total Value</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search subscriptions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-3">
        {filteredSubscriptions.map((sub) => {
          const user = getUserById(sub.userId);
          const product = getProductById(sub.productId);
          return (
            <div key={sub.id} className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">{user?.name}</span>
                </div>
                <Badge className={getStatusColor(sub.status)}>
                  {sub.status}
                </Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-muted-foreground" />
                  <span>{product?.name} - {sub.quantityLitres}L</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>{sub.timeSlot}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>{sub.durationMonths} months</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <span className="font-bold text-primary">₹{sub.totalAmount}</span>
                <Button size="sm" variant="outline" onClick={() => navigate('/seller/subscriptions')}>
                  View Details
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredSubscriptions.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No subscriptions found</p>
        </div>
      )}
    </div>
  );
};

export default SellerTotalSubscriptionsPage;
