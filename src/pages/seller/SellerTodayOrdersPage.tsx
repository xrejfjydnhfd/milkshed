import React, { useState } from 'react';
import { ArrowLeft, Search, Clock, Package, CheckCircle, Truck, DollarSign, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders, getUserById, getProductById } from '@/lib/mock-data';

const SellerTodayOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const todayOrders = mockOrders.filter((o) => o.status === 'pending' || o.status === 'confirmed');

  const filteredOrders = todayOrders.filter((order) => {
    const customer = getUserById(order.userId);
    return customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const stats = [
    { label: 'Total Orders', value: todayOrders.length, icon: Package, color: 'text-primary' },
    { label: 'Pending', value: todayOrders.filter((o) => o.status === 'pending').length, icon: Clock, color: 'text-amber-600' },
    { label: 'Confirmed', value: todayOrders.filter((o) => o.status === 'confirmed').length, icon: CheckCircle, color: 'text-green-600' },
    { label: 'Revenue', value: `₹${todayOrders.reduce((sum, o) => sum + o.totalAmount, 0)}`, icon: DollarSign, color: 'text-primary' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Today's Orders</h1>
          <p className="text-muted-foreground">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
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
                <Badge className={order.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}>
                  {order.status === 'pending' ? <Clock className="w-3 h-3 mr-1" /> : <CheckCircle className="w-3 h-3 mr-1" />}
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
                <p className="font-bold text-primary">Total: ₹{order.totalAmount}</p>
                <div className="flex gap-2">
                  {order.status === 'pending' && (
                    <>
                      <Button size="sm" variant="outline">Reject</Button>
                      <Button size="sm">Accept</Button>
                    </>
                  )}
                  {order.status === 'confirmed' && (
                    <Button size="sm" onClick={() => navigate('/seller/orders/assign-delivery')}>
                      <Truck className="w-4 h-4 mr-1" />
                      Assign
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No orders today</p>
        </div>
      )}
    </div>
  );
};

export default SellerTodayOrdersPage;
