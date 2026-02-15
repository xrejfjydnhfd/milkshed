import React, { useState } from 'react';
import { ArrowLeft, Search, Package, Edit, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { mockProducts } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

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

const SellerSearchProductPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const products = mockProducts.filter((p) => p.sellerId === 'sel_1');

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Search Products</h1>
          <p className="text-muted-foreground">Find products in your catalog</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search by name, category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 h-12"
          autoFocus
        />
      </div>

      {searchQuery && (
        <p className="text-sm text-muted-foreground">
          Found {filteredProducts.length} products matching "{searchQuery}"
        </p>
      )}

      <div className="space-y-3">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-card rounded-xl p-4 border border-border flex items-center gap-4"
          >
            <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
              {categoryEmojis[product.category] || '📦'}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-sm text-muted-foreground capitalize">
                {product.category.replace('-', ' ')} • ₹{product.price}/{product.unit}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  product.inStock ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                )}>
                  {product.inStock ? `${product.stockQuantity} in stock` : 'Out of Stock'}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon">
                <Eye className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => navigate(`/seller/products/edit/${product.id}`)}>
                <Edit className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && searchQuery && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No products found for "{searchQuery}"</p>
        </div>
      )}

      {!searchQuery && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Start typing to search products</p>
        </div>
      )}
    </div>
  );
};

export default SellerSearchProductPage;
