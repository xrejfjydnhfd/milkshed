import React, { useState } from 'react';
import { ArrowLeft, Search, Plus, Minus, Save, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { mockProducts } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

const SellerUpdateStockPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const products = mockProducts.filter((p) => p.sellerId === 'sel_1');
  
  const [stockUpdates, setStockUpdates] = useState<Record<string, number>>(
    products.reduce((acc, p) => ({ ...acc, [p.id]: p.stockQuantity }), {})
  );

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateStock = (productId: string, delta: number) => {
    setStockUpdates((prev) => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] || 0) + delta),
    }));
  };

  const handleSaveAll = () => {
    toast({
      title: 'Stock Updated',
      description: 'All product stock levels have been updated successfully.',
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Update Stock</h1>
          <p className="text-muted-foreground">Adjust product quantities</p>
        </div>
        <Button onClick={handleSaveAll}>
          <Save className="w-4 h-4 mr-2" />
          Save All
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-3">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-card rounded-xl p-4 border border-border flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-sm text-muted-foreground">
                Current: {product.stockQuantity} → New: {stockUpdates[product.id]}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => updateStock(product.id, -10)}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <Input
                type="number"
                value={stockUpdates[product.id]}
                onChange={(e) =>
                  setStockUpdates((prev) => ({
                    ...prev,
                    [product.id]: parseInt(e.target.value) || 0,
                  }))
                }
                className="w-20 text-center"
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
        ))}
      </div>
    </div>
  );
};

export default SellerUpdateStockPage;
