import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Filter, Star, MapPin, Clock, CheckCircle, XCircle, MessageCircle, Eye, MoreVertical, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { mockSellers } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

const AdminSellerDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSellers = mockSellers.filter((seller) =>
    seller.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    seller.ownerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleMessage = (sellerName: string) => {
    toast({ title: 'Message Sent', description: `Opening chat with ${sellerName}` });
  };

  const handleExport = () => {
    toast({ title: 'Export Started', description: 'Seller data is being exported...' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl">Seller Management</h1>
          <p className="text-muted-foreground">View and manage all sellers</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />Export
          </Button>
          <Button variant="hero" onClick={() => navigate('/admin/sellers/add')}>Add New Seller</Button>
        </div>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input placeholder="Search sellers..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
        </div>
        <Button variant="outline"><Filter className="w-4 h-4 mr-2" />Filters</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSellers.map((seller, index) => (
          <div key={seller.id} className="bg-card rounded-xl border border-border overflow-hidden animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
            <div className="h-16 gradient-hero relative">
              <div className="absolute -bottom-6 left-4">
                <div className="w-12 h-12 rounded-xl bg-card flex items-center justify-center shadow-lg border-2 border-card">
                  <span className="font-bold text-primary">{seller.name.charAt(0)}</span>
                </div>
              </div>
            </div>
            <div className="p-4 pt-8">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{seller.name}</h3>
                  <p className="text-sm text-muted-foreground">{seller.ownerName}</p>
                </div>
                <Badge variant={seller.isVerified ? 'default' : 'secondary'}>
                  {seller.isVerified ? <><CheckCircle className="w-3 h-3 mr-1" />Verified</> : 'Pending'}
                </Badge>
              </div>
              <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-2"><Star className="w-4 h-4 text-amber fill-amber" />{seller.rating} • {seller.totalOrders} orders</div>
                <div className="flex items-center gap-2"><Clock className="w-4 h-4" />{seller.openTime} - {seller.closeTime}</div>
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4" />{seller.address}</div>
              </div>
              <div className="mt-4 pt-3 border-t border-border flex gap-2">
                <Button variant="outline" size="sm" className="flex-1"><Eye className="w-3 h-3 mr-1" />View</Button>
                <Button variant="outline" size="sm" onClick={() => handleMessage(seller.name)}><MessageCircle className="w-3 h-3" /></Button>
                <Button size="sm" className="flex-1">Manage</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminSellerDetailPage;
