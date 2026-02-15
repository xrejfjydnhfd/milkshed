import React, { useState } from 'react';
import { Search, Filter, CalendarDays, Clock, CheckCircle, PauseCircle, XCircle, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockSubscriptions, getUserById, getSellerById, getProductById } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const statusConfig = {
  pending: { icon: Clock, color: 'text-amber', bg: 'bg-amber-light', label: 'Pending' },
  active: { icon: CheckCircle, color: 'text-primary', bg: 'bg-dairy-green-light', label: 'Active' },
  paused: { icon: PauseCircle, color: 'text-muted-foreground', bg: 'bg-secondary', label: 'Paused' },
  completed: { icon: CheckCircle, color: 'text-sky', bg: 'bg-sky-light', label: 'Completed' },
  cancelled: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10', label: 'Cancelled' },
};

const AdminSubscriptionsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredSubscriptions = mockSubscriptions.filter((sub) => {
    const matchesSearch = sub.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || sub.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl">Subscriptions</h1>
          <p className="text-muted-foreground">Monitor all subscription plans</p>
        </div>
        <Button variant="hero">
          Export Data
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(statusConfig).map(([status, config]) => {
          const count = mockSubscriptions.filter((s) => s.status === status).length;
          return (
            <div key={status} className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-2">
                <config.icon className={cn('w-5 h-5', config.color)} />
                <span className="text-sm text-muted-foreground">{config.label}</span>
              </div>
              <p className="font-display font-bold text-2xl mt-2">{count}</p>
            </div>
          );
        })}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search subscriptions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {['all', 'pending', 'active', 'paused', 'completed', 'cancelled'].map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className="capitalize whitespace-nowrap"
            >
              {status === 'all' ? 'All' : status}
            </Button>
          ))}
        </div>
      </div>

      {/* Subscriptions Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left p-4 font-semibold text-sm">Subscription</th>
                <th className="text-left p-4 font-semibold text-sm hidden md:table-cell">Customer</th>
                <th className="text-left p-4 font-semibold text-sm hidden lg:table-cell">Product</th>
                <th className="text-left p-4 font-semibold text-sm">Duration</th>
                <th className="text-left p-4 font-semibold text-sm">Status</th>
                <th className="text-left p-4 font-semibold text-sm hidden lg:table-cell">Next Delivery</th>
                <th className="text-left p-4 font-semibold text-sm">Amount</th>
                <th className="text-left p-4 font-semibold text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredSubscriptions.map((sub, index) => {
                const user = getUserById(sub.userId);
                const seller = getSellerById(sub.sellerId);
                const product = getProductById(sub.productId);
                const config = statusConfig[sub.status];
                const StatusIcon = config.icon;

                return (
                  <tr
                    key={sub.id}
                    className="hover:bg-secondary/30 transition-colors animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', config.bg)}>
                          <CalendarDays className={cn('w-5 h-5', config.color)} />
                        </div>
                        <div>
                          <p className="font-medium">{sub.id}</p>
                          <p className="text-xs text-muted-foreground">{seller?.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <p className="font-medium">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.phone}</p>
                    </td>
                    <td className="p-4 hidden lg:table-cell">
                      <p className="font-medium">{product?.name}</p>
                      <p className="text-xs text-muted-foreground">{sub.quantityLitres}L/day</p>
                    </td>
                    <td className="p-4">
                      <p className="font-medium">{sub.durationMonths} months</p>
                      <p className="text-xs text-muted-foreground">{sub.timeSlot}</p>
                    </td>
                    <td className="p-4">
                      <span className={cn('inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full', config.bg, config.color)}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {config.label}
                      </span>
                    </td>
                    <td className="p-4 hidden lg:table-cell">
                      <p className="text-sm">{new Date(sub.nextDeliveryDate).toLocaleDateString()}</p>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-display font-bold text-primary">₹{sub.totalAmount}</p>
                        <p className="text-xs text-muted-foreground">Paid: ₹{sub.paidAmount}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredSubscriptions.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            No subscriptions found matching your filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSubscriptionsPage;
