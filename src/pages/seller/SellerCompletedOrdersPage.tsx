import React, { useState } from 'react';
import { ArrowLeft, Search, CheckCircle, Package, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders, getUserById, getProductById } from '@/lib/mock-data';

const SellerCompletedOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const completedOrders = mockOrders.filter((o) => o.status === 'delivered');

  const filteredOrders = completedOrders.filter((order) => {
    const customer = getUserById(order.userId);
    return customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const totalRevenue = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Completed Orders</h1>
          <p className="text-muted-foreground">{completedOrders.length} orders delivered</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      <div className="bg-primary/10 rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-8 h-8 text-primary" />
          <div>
            <p className="font-semibold text-primary">Total Revenue</p>
            <p className="text-sm text-muted-foreground">From completed orders</p>
          </div>
        </div>
        <p className="text-2xl font-bold text-primary">₹{totalRevenue}</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search orders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-3">
        {filteredOrders.map((order) => {
          const customer = getUserById(order.userId);
          return (
            <div key={order.id} className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold">Order #{order.id.slice(-6)}</p>
                  <p className="text-sm text-muted-foreground">{customer?.name}</p>
                </div>
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Delivered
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
                <Button size="sm" variant="ghost">View Details</Button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No completed orders found</p>
        </div>
      )}
    </div>
  );
};

export default SellerCompletedOrdersPage;
