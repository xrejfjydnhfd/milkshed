import React, { useState } from 'react';
import { Search, Plus, AlertTriangle, Calendar, Package, TrendingDown, RefreshCw, Download, Filter, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { mockProducts } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface InventoryItem {
  id: string;
  productId: string;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unit: string;
  batchNumber: string;
  expiryDate: string;
  lastUpdated: string;
  costPrice: number;
  sellingPrice: number;
  status: 'in-stock' | 'low-stock' | 'out-of-stock' | 'expiring-soon';
}

const categoryEmojis: Record<string, string> = {
  'full-cream': '🥛',
  'toned': '🥛',
  'double-toned': '🥛',
  'skimmed': '🥛',
  'curd': '🥣',
  'paneer': '🧀',
  'buttermilk': '🫗',
  'ghee': '🫕',
};

const SellerInventoryPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [updateQuantity, setUpdateQuantity] = useState('');

  // Mock inventory data with expiry and batch info
  const inventoryItems: InventoryItem[] = mockProducts.filter(p => p.sellerId === 'sel_1').map((product, idx) => ({
    id: `inv_${idx + 1}`,
    productId: product.id,
    name: product.name,
    category: product.category,
    currentStock: product.stockQuantity,
    minStock: 50,
    maxStock: 500,
    unit: product.unit,
    batchNumber: `BATCH-${2024}${String(idx + 1).padStart(4, '0')}`,
    expiryDate: new Date(Date.now() + (idx % 3 === 0 ? 3 : 30) * 24 * 60 * 60 * 1000).toISOString(),
    lastUpdated: new Date().toISOString(),
    costPrice: Math.floor(product.price * 0.7),
    sellingPrice: product.price,
    status: !product.inStock ? 'out-of-stock' : 
            product.stockQuantity < 50 ? 'low-stock' :
            idx % 3 === 0 ? 'expiring-soon' : 'in-stock',
  }));

  const stats = {
    totalProducts: inventoryItems.length,
    inStock: inventoryItems.filter(i => i.status === 'in-stock').length,
    lowStock: inventoryItems.filter(i => i.status === 'low-stock').length,
    outOfStock: inventoryItems.filter(i => i.status === 'out-of-stock').length,
    expiringSoon: inventoryItems.filter(i => i.status === 'expiring-soon').length,
    totalValue: inventoryItems.reduce((sum, i) => sum + (i.currentStock * i.costPrice), 0),
  };

  const filteredItems = inventoryItems.filter(item => {
    if (activeTab !== 'all' && item.status !== activeTab) return false;
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getStatusConfig = (status: string) => {
    const configs: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; color: string }> = {
      'in-stock': { label: 'In Stock', variant: 'default', color: 'text-primary' },
      'low-stock': { label: 'Low Stock', variant: 'outline', color: 'text-amber' },
      'out-of-stock': { label: 'Out of Stock', variant: 'destructive', color: 'text-destructive' },
      'expiring-soon': { label: 'Expiring Soon', variant: 'secondary', color: 'text-orange-500' },
    };
    return configs[status] || { label: status, variant: 'secondary' as const, color: '' };
  };

  const handleUpdateStock = (item: InventoryItem) => {
    setSelectedItem(item);
    setUpdateQuantity(String(item.currentStock));
    setShowUpdateDialog(true);
  };

  const handleSaveStock = () => {
    if (!selectedItem || !updateQuantity) return;
    toast({
      title: 'Stock Updated',
      description: `${selectedItem.name} stock updated to ${updateQuantity} ${selectedItem.unit}`,
    });
    setShowUpdateDialog(false);
  };

  const getDaysToExpiry = (expiryDate: string) => {
    const days = Math.ceil((new Date(expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl">Inventory Management</h1>
          <p className="text-muted-foreground">Track stock, batches & expiry dates</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="hero">
            <Plus className="w-4 h-4 mr-2" />
            Add Stock
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <Package className="w-5 h-5 text-primary mb-2" />
            <p className="text-2xl font-bold">{stats.totalProducts}</p>
            <p className="text-xs text-muted-foreground">Total Products</p>
          </CardContent>
        </Card>
        <Card className="border-primary/30">
          <CardContent className="p-4">
            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mb-2">
              <span className="text-xs text-primary">✓</span>
            </div>
            <p className="text-2xl font-bold text-primary">{stats.inStock}</p>
            <p className="text-xs text-muted-foreground">In Stock</p>
          </CardContent>
        </Card>
        <Card className="border-amber/30">
          <CardContent className="p-4">
            <TrendingDown className="w-5 h-5 text-amber mb-2" />
            <p className="text-2xl font-bold text-amber">{stats.lowStock}</p>
            <p className="text-xs text-muted-foreground">Low Stock</p>
          </CardContent>
        </Card>
        <Card className="border-destructive/30">
          <CardContent className="p-4">
            <AlertTriangle className="w-5 h-5 text-destructive mb-2" />
            <p className="text-2xl font-bold text-destructive">{stats.outOfStock}</p>
            <p className="text-xs text-muted-foreground">Out of Stock</p>
          </CardContent>
        </Card>
        <Card className="border-orange-500/30">
          <CardContent className="p-4">
            <Calendar className="w-5 h-5 text-orange-500 mb-2" />
            <p className="text-2xl font-bold text-orange-500">{stats.expiringSoon}</p>
            <p className="text-xs text-muted-foreground">Expiring Soon</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <span className="text-lg mb-2 block">₹</span>
            <p className="text-2xl font-bold">₹{(stats.totalValue / 1000).toFixed(1)}K</p>
            <p className="text-xs text-muted-foreground">Inventory Value</p>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock & Expiry Alerts */}
      {(stats.lowStock > 0 || stats.expiringSoon > 0) && (
        <div className="grid md:grid-cols-2 gap-4">
          {stats.lowStock > 0 && (
            <Card className="border-amber/30 bg-amber/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-amber" />
                  Low Stock Alert
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {inventoryItems.filter(i => i.status === 'low-stock').slice(0, 3).map(item => (
                  <div key={item.id} className="flex items-center justify-between p-2 bg-card rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{categoryEmojis[item.category] || '📦'}</span>
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.currentStock} {item.unit} left</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => handleUpdateStock(item)}>
                      Restock
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
          {stats.expiringSoon > 0 && (
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  Expiring Soon
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {inventoryItems.filter(i => i.status === 'expiring-soon').slice(0, 3).map(item => (
                  <div key={item.id} className="flex items-center justify-between p-2 bg-card rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{categoryEmojis[item.category] || '📦'}</span>
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-orange-500 font-medium">
                          {getDaysToExpiry(item.expiryDate)} days left
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-orange-500 border-orange-500">
                      {item.batchNumber}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Search & Tabs */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search inventory..."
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

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({inventoryItems.length})</TabsTrigger>
          <TabsTrigger value="in-stock">In Stock ({stats.inStock})</TabsTrigger>
          <TabsTrigger value="low-stock">Low Stock ({stats.lowStock})</TabsTrigger>
          <TabsTrigger value="out-of-stock">Out of Stock ({stats.outOfStock})</TabsTrigger>
          <TabsTrigger value="expiring-soon">Expiring ({stats.expiringSoon})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-3">
            {filteredItems.map((item, index) => {
              const statusConfig = getStatusConfig(item.status);
              const stockPercentage = (item.currentStock / item.maxStock) * 100;
              const daysToExpiry = getDaysToExpiry(item.expiryDate);

              return (
                <div
                  key={item.id}
                  className="bg-card rounded-xl border border-border p-4 animate-slide-up"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div className="flex items-start gap-4">
                    {/* Product Icon */}
                    <div className="w-14 h-14 rounded-xl bg-dairy-green-light flex items-center justify-center shrink-0">
                      <span className="text-2xl">{categoryEmojis[item.category] || '📦'}</span>
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground capitalize">
                            {item.category.replace('-', ' ')} • {item.batchNumber}
                          </p>
                        </div>
                        <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
                      </div>

                      {/* Stock Progress */}
                      <div className="space-y-1 mb-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Stock Level</span>
                          <span className={cn('font-medium', statusConfig.color)}>
                            {item.currentStock} / {item.maxStock} {item.unit}
                          </span>
                        </div>
                        <Progress 
                          value={stockPercentage} 
                          className={cn(
                            'h-2',
                            item.status === 'low-stock' && '[&>div]:bg-amber',
                            item.status === 'out-of-stock' && '[&>div]:bg-destructive'
                          )}
                        />
                      </div>

                      {/* Additional Info */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                        <div>
                          <p className="text-muted-foreground">Cost Price</p>
                          <p className="font-medium">₹{item.costPrice}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Selling Price</p>
                          <p className="font-medium text-primary">₹{item.sellingPrice}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Expiry</p>
                          <p className={cn(
                            'font-medium',
                            daysToExpiry <= 7 ? 'text-orange-500' : ''
                          )}>
                            {daysToExpiry > 0 ? `${daysToExpiry} days` : 'Expired'}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Stock Value</p>
                          <p className="font-medium">₹{(item.currentStock * item.costPrice).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 mt-4 pt-3 border-t border-border">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleUpdateStock(item)}>
                      <RefreshCw className="w-3 h-3 mr-1" />
                      Update Stock
                    </Button>
                    <Button size="sm" className="flex-1">
                      View Details
                    </Button>
                  </div>
                </div>
              );
            })}

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-12 h-12 mx-auto text-muted-foreground mb-3 opacity-50" />
                <p className="text-muted-foreground">No items found</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Update Stock Dialog */}
      <Dialog open={showUpdateDialog} onOpenChange={setShowUpdateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Stock</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                <span className="text-2xl">{categoryEmojis[selectedItem.category] || '📦'}</span>
                <div>
                  <p className="font-semibold">{selectedItem.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedItem.batchNumber}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Current Stock</Label>
                  <Input
                    type="number"
                    value={updateQuantity}
                    onChange={(e) => setUpdateQuantity(e.target.value)}
                    placeholder="Enter quantity"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Unit</Label>
                  <Input value={selectedItem.unit} disabled />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Batch Number</Label>
                <Input value={selectedItem.batchNumber} disabled />
              </div>

              <div className="space-y-2">
                <Label>Expiry Date</Label>
                <Input 
                  type="date" 
                  defaultValue={new Date(selectedItem.expiryDate).toISOString().split('T')[0]} 
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUpdateDialog(false)}>Cancel</Button>
            <Button onClick={handleSaveStock}>Update Stock</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SellerInventoryPage;
