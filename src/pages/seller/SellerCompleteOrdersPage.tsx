import React, { useState } from 'react';
import { ArrowLeft, Search, CheckCircle, Download, Calendar, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { mockOrders, getUserById, getProductById } from '@/lib/mock-data';

const SellerCompleteOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const completedOrders = mockOrders.filter(o => o.status === 'delivered');

  const filteredOrders = completedOrders.filter((order) =>
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.deliveryAddress.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalRevenue = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-display font-bold text-2xl">Completed Orders</h1>
            <p className="text-muted-foreground">{completedOrders.length} orders delivered</p>
          </div>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-green-50 rounded-xl p-4 border border-green-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="font-bold text-2xl text-green-600">{completedOrders.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Revenue</p>
              <p className="font-bold text-2xl text-primary">₹{totalRevenue}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search completed orders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-4">
        {filteredOrders.map((order) => {
          const customer = getUserById(order.userId);
          return (
            <div key={order.id} className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold">Order #{order.id.slice(-6)}</p>
                  <p className="text-sm text-muted-foreground">{customer?.name || 'Customer'}</p>
                </div>
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Delivered
                </Badge>
              </div>

              <div className="space-y-2 mb-3">
                {order.items.map((item, idx) => {
                  const product = getProductById(item.productId);
                  return (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>{product?.name || 'Product'} x{item.quantity}</span>
                      <span className="font-medium">₹{item.price * item.quantity}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-3 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {order.deliveredAt ? new Date(order.deliveredAt).toLocaleDateString() : 'N/A'}
                </div>
                <p className="font-bold text-primary">₹{order.totalAmount}</p>
              </div>
            </div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No completed orders found</p>
        </div>
      )}
    </div>
  );
};

export default SellerCompleteOrdersPage;
