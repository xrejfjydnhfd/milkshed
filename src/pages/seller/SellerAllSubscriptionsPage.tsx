import React, { useState } from 'react';
import { ArrowLeft, Search, Calendar, Phone, MapPin, Package, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate } from 'react-router-dom';
import { mockSubscriptions, mockProducts, mockUsers } from '@/lib/mock-data';

const SellerAllSubscriptionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const allSubscriptions = mockSubscriptions.filter((s) => s.sellerId === 'sel_1');

  const filteredSubscriptions = allSubscriptions.filter((sub) => {
    const user = mockUsers.find((u) => u.id === sub.userId);
    const product = mockProducts.find((p) => p.id === sub.productId);

    const matchesSearch =
      user?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || sub.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getUser = (userId: string) => mockUsers.find((u) => u.id === userId);
  const getProduct = (productId: string) => mockProducts.find((p) => p.id === productId);

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; className: string }> = {
      active: { label: 'Active', className: 'bg-primary/20 text-primary' },
      pending: { label: 'Pending', className: 'bg-amber-100 text-amber-700' },
      paused: { label: 'Paused', className: 'bg-gray-100 text-gray-700' },
      completed: { label: 'Completed', className: 'bg-blue-100 text-blue-700' },
      cancelled: { label: 'Cancelled', className: 'bg-destructive/20 text-destructive' },
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  // Stats
  const stats = {
    total: allSubscriptions.length,
    active: allSubscriptions.filter((s) => s.status === 'active').length,
    pending: allSubscriptions.filter((s) => s.status === 'pending').length,
    completed: allSubscriptions.filter((s) => s.status === 'completed').length,
    cancelled: allSubscriptions.filter((s) => s.status === 'cancelled').length,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">All Subscriptions</h1>
          <p className="text-muted-foreground">{allSubscriptions.length} total subscriptions</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-2">
        <Card className="cursor-pointer" onClick={() => setStatusFilter('all')}>
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold">{stats.total}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer border-primary/30" onClick={() => setStatusFilter('active')}>
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold text-primary">{stats.active}</p>
            <p className="text-xs text-muted-foreground">Active</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer border-amber-500/30" onClick={() => setStatusFilter('pending')}>
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold text-amber-500">{stats.pending}</p>
            <p className="text-xs text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer" onClick={() => setStatusFilter('completed')}>
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold text-blue-500">{stats.completed}</p>
            <p className="text-xs text-muted-foreground">Completed</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer border-destructive/30" onClick={() => setStatusFilter('cancelled')}>
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold text-destructive">{stats.cancelled}</p>
            <p className="text-xs text-muted-foreground">Cancelled</p>
          </CardContent>
        </Card>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search subscriptions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="paused">Paused</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Subscriptions List */}
      <div className="space-y-4">
        {filteredSubscriptions.map((sub) => {
          const user = getUser(sub.userId);
          const product = getProduct(sub.productId);

          return (
            <Card key={sub.id}>
              <CardContent className="p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold">#{sub.id.slice(-8)}</p>
                    <p className="text-sm text-muted-foreground">
                      Created: {new Date(sub.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  {getStatusBadge(sub.status)}
                </div>

                {/* Customer Info */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-bold text-primary">
                      {user?.name.charAt(0).toUpperCase() || 'C'}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">{user?.name || 'Customer'}</p>
                    <p className="text-sm text-muted-foreground">{user?.phone || 'N/A'}</p>
                  </div>
                </div>

                {/* Product & Delivery */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Package className="w-4 h-4 text-muted-foreground" />
                    <span>{product?.name || 'Product'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>{sub.quantityLitres}L/day</span>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  <span className="line-clamp-1">{user?.address || 'N/A'}</span>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="font-medium">{sub.durationMonths} months</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Total Amount</p>
                    <p className="font-bold text-primary">₹{sub.totalAmount}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {filteredSubscriptions.length === 0 && (
          <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
            <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No subscriptions found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerAllSubscriptionsPage;
