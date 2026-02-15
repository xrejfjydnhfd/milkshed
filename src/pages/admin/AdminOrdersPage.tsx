import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Package, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockOrders, getUserById, getSellerById, getDeliveryBoyById } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const statusConfig = {
  pending: { icon: Clock, color: 'text-muted-foreground', bg: 'bg-secondary' },
  confirmed: { icon: CheckCircle, color: 'text-sky', bg: 'bg-sky-light' },
  preparing: { icon: Package, color: 'text-amber', bg: 'bg-amber-light' },
  'out-for-delivery': { icon: Truck, color: 'text-primary', bg: 'bg-dairy-green-light' },
  delivered: { icon: CheckCircle, color: 'text-primary', bg: 'bg-dairy-green-light' },
  cancelled: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10' },
};

const AdminOrdersPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl">Orders</h1>
          <p className="text-muted-foreground">Track and manage all orders</p>
        </div>
        <Button variant="hero">
          Export Orders
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Orders', value: mockOrders.length },
          { label: 'Pending', value: mockOrders.filter(o => o.status === 'pending' || o.status === 'confirmed').length },
          { label: 'In Transit', value: mockOrders.filter(o => o.status === 'out-for-delivery').length },
          { label: 'Delivered', value: mockOrders.filter(o => o.status === 'delivered').length },
        ].map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl p-4 border border-border">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="font-display font-bold text-2xl mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {['all', 'pending', 'confirmed', 'out-for-delivery', 'delivered', 'cancelled'].map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className="capitalize whitespace-nowrap"
            >
              {status === 'all' ? 'All' : status.replace('-', ' ')}
            </Button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order, index) => {
          const user = getUserById(order.userId);
          const seller = getSellerById(order.sellerId);
          const deliveryBoy = order.deliveryBoyId ? getDeliveryBoyById(order.deliveryBoyId) : null;
          const config = statusConfig[order.status];
          const StatusIcon = config.icon;

          return (
            <div
              key={order.id}
              className="bg-card rounded-xl border border-border p-4 hover:shadow-md transition-all animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Order Info */}
                <div className="flex items-start gap-4">
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', config.bg)}>
                    <StatusIcon className={cn('w-6 h-6', config.color)} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{order.id}</h3>
                      <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full capitalize', config.bg, config.color)}>
                        {order.status.replace('-', ' ')}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {user?.name} • {order.items.length} items
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="bg-secondary rounded-lg px-3 py-2">
                    <p className="text-xs text-muted-foreground">Seller</p>
                    <p className="font-medium">{seller?.name}</p>
                  </div>
                  <div className="bg-secondary rounded-lg px-3 py-2">
                    <p className="text-xs text-muted-foreground">Delivery</p>
                    <p className="font-medium">{deliveryBoy?.name || 'Not assigned'}</p>
                  </div>
                  <div className="bg-secondary rounded-lg px-3 py-2">
                    <p className="text-xs text-muted-foreground">Payment</p>
                    <p className={cn('font-medium capitalize', order.paymentStatus === 'paid' ? 'text-primary' : 'text-amber')}>
                      {order.paymentStatus}
                    </p>
                  </div>
                  <div className="bg-primary/10 rounded-lg px-3 py-2">
                    <p className="text-xs text-muted-foreground">Amount</p>
                    <p className="font-display font-bold text-primary">₹{order.totalAmount}</p>
                  </div>
                </div>

                {/* Actions */}
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          No orders found matching your filters.
        </div>
      )}
    </div>
  );
};

export default AdminOrdersPage;
