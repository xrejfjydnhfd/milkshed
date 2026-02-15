import React, { useState } from 'react';
import { ArrowLeft, Search, Plus, Minus, Save, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { mockProducts } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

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

const SellerAddStockPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [stockAdditions, setStockAdditions] = useState<Record<string, number>>({});
  const [batchNumbers, setBatchNumbers] = useState<Record<string, string>>({});

  const products = mockProducts.filter((p) => p.sellerId === 'sel_1');

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateStock = (productId: string, delta: number) => {
    setStockAdditions((prev) => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] || 0) + delta),
    }));
  };

  const setStockValue = (productId: string, value: number) => {
    setStockAdditions((prev) => ({
      ...prev,
      [productId]: Math.max(0, value),
    }));
  };

  const handleSaveAll = () => {
    const updates = Object.entries(stockAdditions).filter(([_, qty]) => qty > 0);
    if (updates.length === 0) {
      toast({
        title: 'No Changes',
        description: 'Please add stock quantities to at least one product',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'Stock Added Successfully',
      description: `Updated stock for ${updates.length} products`,
    });
    navigate('/seller/inventory');
  };

  const totalProductsToUpdate = Object.values(stockAdditions).filter((q) => q > 0).length;
  const totalUnitsToAdd = Object.values(stockAdditions).reduce((sum, q) => sum + q, 0);

  return (
    <div className="space-y-6 animate-fade-in pb-24">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Add Stock</h1>
          <p className="text-muted-foreground">Add new stock to your inventory</p>
        </div>
      </div>

      {/* Summary Card */}
      <Card className="bg-primary/10 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Products to Update</p>
              <p className="text-2xl font-bold text-primary">{totalProductsToUpdate}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Total Units to Add</p>
              <p className="text-2xl font-bold text-primary">{totalUnitsToAdd}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Products List */}
      <div className="space-y-4">
        {filteredProducts.map((product) => (
          <Card key={product.id}>
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">{categoryEmojis[product.category] || '📦'}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    Current Stock: {product.stockQuantity} {product.unit}
                  </p>

                  <div className="mt-3 space-y-3">
                    {/* Add Quantity */}
                    <div>
                      <Label className="text-xs text-muted-foreground">Add Quantity</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateStock(product.id, -10)}
                          disabled={(stockAdditions[product.id] || 0) <= 0}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <Input
                          type="number"
                          value={stockAdditions[product.id] || 0}
                          onChange={(e) => setStockValue(product.id, parseInt(e.target.value) || 0)}
                          className="w-24 text-center"
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateStock(product.id, 10)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Batch Number */}
                    <div>
                      <Label className="text-xs text-muted-foreground">Batch Number (Optional)</Label>
                      <Input
                        placeholder="e.g., BATCH-2024-001"
                        value={batchNumbers[product.id] || ''}
                        onChange={(e) =>
                          setBatchNumbers((prev) => ({
                            ...prev,
                            [product.id]: e.target.value,
                          }))
                        }
                        className="mt-1"
                      />
                    </div>

                    {/* New Total */}
                    {(stockAdditions[product.id] || 0) > 0 && (
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <p className="text-sm">
                          <span className="text-muted-foreground">New Total: </span>
                          <span className="font-bold text-primary">
                            {product.stockQuantity + (stockAdditions[product.id] || 0)} {product.unit}
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredProducts.length === 0 && (
          <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No products found</p>
          </div>
        )}
      </div>

      {/* Save Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
        <Button onClick={handleSaveAll} className="w-full h-12" disabled={totalProductsToUpdate === 0}>
          <Save className="w-5 h-5 mr-2" />
          Add Stock ({totalUnitsToAdd} units)
        </Button>
      </div>
    </div>
  );
};

export default SellerAddStockPage;
