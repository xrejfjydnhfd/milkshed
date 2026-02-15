import React, { useState } from 'react';
import { ArrowLeft, Search, Package, Calendar, Clock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders, getUserById, getProductById } from '@/lib/mock-data';

const SellerOrderSearchPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches] = useState(['Rahul', 'ord_1', 'Milk']);
  const orders = mockOrders.filter(o => o.sellerId === 'sel_1');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-secondary text-foreground';
    }
  };

  const searchResults = searchQuery ? orders.filter(order => {
    const customer = getUserById(order.userId);
    const products = order.items.map(item => getProductById(item.productId)?.name || '');
    return customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      products.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
  }) : [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Search Orders</h1>
          <p className="text-muted-foreground">Find orders quickly</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search by name, order ID, or product..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          autoFocus
        />
      </div>

      {!searchQuery && (
        <div className="space-y-4">
          <h2 className="font-semibold">Recent Searches</h2>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((search, idx) => (
              <Button
                key={idx}
                variant="outline"
                size="sm"
                onClick={() => setSearchQuery(search)}
              >
                <Clock className="w-3 h-3 mr-2" />
                {search}
              </Button>
            ))}
          </div>

          <h2 className="font-semibold mt-6">Quick Filters</h2>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="justify-start"
              onClick={() => navigate('/seller/orders/today')}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Today's Orders
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              onClick={() => navigate('/seller/orders/pending')}
            >
              <Clock className="w-4 h-4 mr-2" />
              Pending Orders
            </Button>
          </div>
        </div>
      )}

      {searchQuery && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {searchResults.length} results for "{searchQuery}"
          </p>
          {searchResults.map((order) => {
            const customer = getUserById(order.userId);
            return (
              <div key={order.id} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold">Order #{order.id.slice(-6)}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <User className="w-3 h-3" />
                      <span>{customer?.name}</span>
                    </div>
                  </div>
                  <Badge className={getStatusColor(order.status)}>
                    {order.status}
                  </Badge>
                </div>
                <div className="space-y-1 mb-3">
                  {order.items.map((item, idx) => {
                    const product = getProductById(item.productId);
                    return (
                      <div key={idx} className="flex justify-between text-sm">
                        <span>{product?.name} x{item.quantity}</span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <p className="font-bold text-primary">₹{order.totalAmount}</p>
                  <Button size="sm" variant="outline">View Details</Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {searchQuery && searchResults.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No orders found for "{searchQuery}"</p>
        </div>
      )}
    </div>
  );
};

export default SellerOrderSearchPage;
