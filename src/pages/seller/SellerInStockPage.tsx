import React, { useState } from 'react';
import { ArrowLeft, Search, CheckCircle, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { mockProducts } from '@/lib/mock-data';

const SellerInStockPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const products = mockProducts.filter((p) => p.sellerId === 'sel_1' && p.inStock && p.stockQuantity >= 50);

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
          <h1 className="font-display font-bold text-2xl">In Stock Products</h1>
          <p className="text-muted-foreground">{products.length} products available</p>
        </div>
      </div>

      <div className="bg-primary/10 rounded-xl p-4 flex items-center gap-3">
        <CheckCircle className="w-8 h-8 text-primary" />
        <div>
          <p className="font-semibold text-primary">Good Stock Levels</p>
          <p className="text-sm text-muted-foreground">All products shown here have healthy stock</p>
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
            className="bg-card rounded-xl p-4 border border-border flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
              🥛
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-sm text-muted-foreground capitalize">
                {product.category.replace('-', ' ')}
              </p>
            </div>
            <div className="text-right">
              <p className="font-bold text-primary">{product.stockQuantity}</p>
              <p className="text-xs text-muted-foreground">in stock</p>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No in-stock products found</p>
        </div>
      )}
    </div>
  );
};

export default SellerInStockPage;
