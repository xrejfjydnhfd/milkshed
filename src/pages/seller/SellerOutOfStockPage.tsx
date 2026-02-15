import React, { useState } from 'react';
import { ArrowLeft, Search, XCircle, Package, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { mockProducts } from '@/lib/mock-data';

const SellerOutOfStockPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const products = mockProducts.filter((p) => p.sellerId === 'sel_1' && (!p.inStock || p.stockQuantity === 0));

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Out of Stock</h1>
          <p className="text-muted-foreground">{products.length} products unavailable</p>
        </div>
      </div>

      <div className="bg-destructive/10 rounded-xl p-4 flex items-center gap-3">
        <XCircle className="w-8 h-8 text-destructive" />
        <div>
          <p className="font-semibold text-destructive">Out of Stock</p>
          <p className="text-sm text-muted-foreground">These products need immediate restocking</p>
        </div>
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
            className="bg-card rounded-xl p-4 border border-destructive/30 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center text-2xl opacity-50">
              🥛
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-sm text-muted-foreground capitalize">
                {product.category.replace('-', ' ')}
              </p>
            </div>
            <div className="text-right">
              <p className="font-bold text-destructive">0</p>
              <p className="text-xs text-muted-foreground">in stock</p>
            </div>
            <Button size="sm" onClick={() => navigate('/seller/products/update-stock')}>
              <Plus className="w-4 h-4 mr-1" />
              Add Stock
            </Button>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center">
          <Package className="w-12 h-12 mx-auto mb-3 text-primary" />
          <p className="font-semibold text-primary">All Products in Stock!</p>
          <p className="text-sm text-muted-foreground">Great job keeping your inventory stocked</p>
        </div>
      )}
    </div>
  );
};

export default SellerOutOfStockPage;
