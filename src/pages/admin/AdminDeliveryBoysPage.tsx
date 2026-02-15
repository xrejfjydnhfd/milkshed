import React, { useMemo, useState } from 'react';
import { Search, Filter, MoreVertical, Phone, Truck, IndianRupee, CheckCircle, XCircle, ShieldCheck, ShieldX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useAdminDeliveryBoys } from '@/hooks/useAdminData';
import { useToast } from '@/hooks/use-toast';

const AdminDeliveryBoysPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();
  const { deliveryBoys, loading, updateDeliveryBoy, refetch } = useAdminDeliveryBoys();

  const filteredDeliveryBoys = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return deliveryBoys;
    return deliveryBoys.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        (d.email || '').toLowerCase().includes(q) ||
        (d.phone || '').toLowerCase().includes(q) ||
        (d.vehicle_number || '').toLowerCase().includes(q)
    );
  }, [deliveryBoys, searchQuery]);

  const toggleVerify = async (id: string, next: boolean) => {
    const { error } = await updateDeliveryBoy(id, { is_verified: next });
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
      return;
    }
    toast({ title: 'Updated', description: `KYC ${next ? 'approved' : 'rejected'} successfully` });
    refetch();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl">Delivery Boys</h1>
          <p className="text-muted-foreground">Manage delivery partners</p>
        </div>
        <Button variant="hero" onClick={() => refetch()} disabled={loading}>
          Refresh
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: deliveryBoys.length, color: 'bg-primary/10 text-primary' },
          { label: 'Verified', value: deliveryBoys.filter(d => d.is_verified).length, color: 'bg-secondary text-foreground' },
          { label: 'Pending KYC', value: deliveryBoys.filter(d => !d.is_verified).length, color: 'bg-secondary text-foreground' },
          { label: 'Total Deliveries', value: deliveryBoys.reduce((sum, d) => sum + (d.total_deliveries || 0), 0).toLocaleString(), color: 'bg-secondary text-foreground' },
        ].map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl p-4 border border-border">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className={cn('font-display font-bold text-2xl mt-1', stat.color.split(' ')[1])}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search delivery boys..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Delivery Boys Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left p-4 font-semibold text-sm">Delivery Boy</th>
                <th className="text-left p-4 font-semibold text-sm hidden md:table-cell">Vehicle</th>
                <th className="text-left p-4 font-semibold text-sm">Status</th>
                <th className="text-left p-4 font-semibold text-sm hidden lg:table-cell">Stats</th>
                <th className="text-left p-4 font-semibold text-sm">Earnings</th>
                <th className="text-left p-4 font-semibold text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredDeliveryBoys.map((db, index) => (
                <tr
                  key={db.id}
                  className="hover:bg-secondary/30 transition-colors animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center text-accent-foreground font-semibold">
                        {db.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{db.name}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {db.phone || '—'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <span className="flex items-center gap-2 text-sm">
                      <Truck className="w-4 h-4 text-muted-foreground" />
                      {db.vehicle_number || '—'}
                    </span>
                  </td>
                  <td className="p-4">
                    {db.is_verified ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-primary bg-secondary px-2 py-1 rounded-full">
                        <CheckCircle className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                        <XCircle className="w-3.5 h-3.5" />
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="p-4 hidden lg:table-cell">
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-muted-foreground">
                        {(db.total_deliveries || 0).toLocaleString()} deliveries
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="flex items-center gap-1 font-semibold text-primary">
                      <IndianRupee className="w-4 h-4" />
                      {(db.earnings || 0).toLocaleString()}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleVerify(db.id, true)}
                        disabled={db.is_verified}
                      >
                        <ShieldCheck className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleVerify(db.id, false)}
                        disabled={!db.is_verified}
                      >
                        <ShieldX className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredDeliveryBoys.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            No delivery boys found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDeliveryBoysPage;
