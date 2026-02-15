import React, { useState } from 'react';
import { Search, Plus, MoreVertical, Package, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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

const SellerProductsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter for seller_1 products
  const products = mockProducts.filter((p) => p.sellerId === 'sel_1');
  
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl">Products</h1>
          <p className="text-muted-foreground">Manage your product catalog</p>
        </div>
        <Button variant="hero">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Products', value: products.length },
          { label: 'In Stock', value: products.filter((p) => p.inStock).length },
          { label: 'Low Stock', value: products.filter((p) => p.stockQuantity < 100).length },
          { label: 'Out of Stock', value: products.filter((p) => !p.inStock).length },
        ].map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl p-4 border border-border">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="font-display font-bold text-2xl mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((product, index) => (
          <div
            key={product.id}
            className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300 animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Product Image */}
            <div className="h-32 bg-dairy-green-light flex items-center justify-center relative">
              <span className="text-5xl">{categoryEmojis[product.category] || '📦'}</span>
              <div className="absolute top-3 right-3 flex gap-2">
                <Button variant="glass" size="icon" className="h-8 w-8">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-muted-foreground capitalize">
                    {product.category.replace('-', ' ')}
                  </p>
                </div>
                <span
                  className={cn(
                    'text-xs font-medium px-2 py-1 rounded-full',
                    product.inStock
                      ? 'bg-dairy-green-light text-primary'
                      : 'bg-destructive/10 text-destructive'
                  )}
                >
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {product.description}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div>
                  <p className="font-display font-bold text-lg text-primary">
                    ₹{product.price}
                  </p>
                  <p className="text-xs text-muted-foreground">per {product.unit}</p>
                </div>
                <div className="text-right">
                  <p
                    className={cn(
                      'font-semibold',
                      product.stockQuantity > 100
                        ? 'text-primary'
                        : product.stockQuantity > 50
                        ? 'text-amber'
                        : 'text-destructive'
                    )}
                  >
                    {product.stockQuantity}
                  </p>
                  <p className="text-xs text-muted-foreground">in stock</p>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  Update Stock
                </Button>
                <Button size="sm" className="flex-1">
                  Edit
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No products found</p>
        </div>
      )}
    </div>
  );
};

export default SellerProductsPage;
