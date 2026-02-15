import React, { useMemo, useState } from 'react';
import { Search, Filter, MoreVertical, Star, MapPin, CheckCircle, XCircle, ShieldCheck, ShieldX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useAdminSellers } from '@/hooks/useAdminData';
import { useToast } from '@/hooks/use-toast';

const AdminSellersPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();
  const { sellers, loading, updateSeller, refetch } = useAdminSellers();

  const filteredSellers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sellers;
    return sellers.filter(
      (s) =>
        s.business_name.toLowerCase().includes(q) ||
        (s.email || '').toLowerCase().includes(q) ||
        (s.phone || '').toLowerCase().includes(q)
    );
  }, [sellers, searchQuery]);

  const toggleVerify = async (id: string, next: boolean) => {
    const { error } = await updateSeller(id, { is_verified: next });
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
      return;
    }
    toast({ title: 'Updated', description: `Seller ${next ? 'verified' : 'unverified'} successfully` });
    refetch();
  };

  const toggleActive = async (id: string, next: boolean) => {
    const { error } = await updateSeller(id, { is_active: next });
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
      return;
    }
    toast({ title: 'Updated', description: `Seller ${next ? 'activated' : 'deactivated'} successfully` });
    refetch();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl">Sellers</h1>
          <p className="text-muted-foreground">Manage dairy partners</p>
        </div>
        <Button variant="hero" onClick={() => refetch()} disabled={loading}>
          Refresh
        </Button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search sellers..."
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

      {/* Sellers Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSellers.map((seller, index) => (
          <div
            key={seller.id}
            className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300 animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Header */}
            <div className="h-20 gradient-hero relative">
              <div className="absolute top-3 right-3">
                <Button variant="ghost" size="icon" className="bg-background/20 hover:bg-background/30">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
              <div className="absolute -bottom-8 left-4">
                <div className="w-16 h-16 rounded-xl bg-card flex items-center justify-center shadow-lg border-4 border-card">
                  <span className="font-display font-bold text-primary text-xl">
                    {seller.business_name.charAt(0)}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 pt-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{seller.business_name}</h3>
                  <p className="text-sm text-muted-foreground">{seller.email || seller.phone || '—'}</p>
                </div>
                {seller.is_verified ? (
                  <span className="flex items-center gap-1 text-xs font-medium text-primary bg-secondary px-2 py-1 rounded-full">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Verified
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                    <XCircle className="w-3.5 h-3.5" />
                    Pending
                  </span>
                )}
              </div>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Star className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium text-foreground">{seller.rating ?? 0}</span>
                  <span className="text-muted-foreground">•</span>
                  <span>{(seller.total_orders ?? 0).toLocaleString()} orders</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{seller.address || '—'}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => toggleActive(seller.id, !seller.is_active)}
                >
                  {seller.is_active ? 'Deactivate' : 'Activate'}
                </Button>
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => toggleVerify(seller.id, !seller.is_verified)}
                >
                  {seller.is_verified ? (
                    <>
                      <ShieldX className="w-4 h-4 mr-2" />
                      Unverify
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 mr-2" />
                      Verify
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && filteredSellers.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          No sellers found matching your search.
        </div>
      )}
    </div>
  );
};

export default AdminSellersPage;
