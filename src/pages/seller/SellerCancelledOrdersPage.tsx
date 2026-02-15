import React, { useState } from 'react';
import { ArrowLeft, Search, XCircle, Package, Calendar, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { mockOrders, mockUsers } from '@/lib/mock-data';

const SellerCancelledOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const cancelledOrders = mockOrders.filter((o) => o.sellerId === 'sel_1' && o.status === 'cancelled');

  const filteredOrders = cancelledOrders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mockUsers.find((u) => u.id === order.userId)?.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getUser = (userId: string) => mockUsers.find((u) => u.id === userId);

  const totalLostRevenue = cancelledOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Cancelled Orders</h1>
          <p className="text-muted-foreground">{cancelledOrders.length} orders cancelled</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="border-destructive/30">
          <CardContent className="p-4">
            <XCircle className="w-6 h-6 text-destructive mb-2" />
            <p className="text-2xl font-bold">{cancelledOrders.length}</p>
            <p className="text-sm text-muted-foreground">Total Cancelled</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">Lost Revenue</p>
            <p className="text-2xl font-bold text-destructive">₹{totalLostRevenue.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">From cancellations</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search cancelled orders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => {
          const user = getUser(order.userId);
          return (
            <Card key={order.id} className="border-destructive/20">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold">Order #{order.id.slice(-6)}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </div>
                  </div>
                  <Badge variant="destructive">Cancelled</Badge>
                </div>

                {/* Customer Info */}
                <div className="bg-secondary/50 rounded-lg p-3 mb-3">
                  <p className="font-medium">{user?.name || 'Customer'}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Phone className="w-4 h-4" />
                    {user?.phone || 'N/A'}
                  </div>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground mt-1">
                    <MapPin className="w-4 h-4 mt-0.5" />
                    <span className="line-clamp-2">{order.deliveryAddress}</span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-2 mb-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.quantity}x Item
                      </span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">Order Total</p>
                    <p className="font-bold text-lg text-destructive">₹{order.totalAmount}</p>
                  </div>
                  <Badge variant="outline" className="text-destructive border-destructive">
                    Revenue Lost
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {filteredOrders.length === 0 && (
          <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No cancelled orders found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerCancelledOrdersPage;
