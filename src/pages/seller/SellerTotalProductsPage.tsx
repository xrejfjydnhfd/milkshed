import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, Package, Edit, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockProducts } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const SellerTotalProductsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const products = mockProducts.filter((p) => p.sellerId === 'sel_1');

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStockStatus = (product: typeof products[0]) => {
    if (!product.inStock) return { label: 'Out of Stock', color: 'bg-destructive/10 text-destructive' };
    if (product.stockQuantity < 50) return { label: 'Low Stock', color: 'bg-amber-100 text-amber-800' };
    return { label: 'In Stock', color: 'bg-primary/10 text-primary' };
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">All Products</h1>
          <p className="text-muted-foreground">{products.length} total products</p>
        </div>
        <Button variant="outline" size="icon">
          <Filter className="w-4 h-4" />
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
        {filteredProducts.map((product) => {
          const status = getStockStatus(product);
          return (
            <div
              key={product.id}
              className="bg-card rounded-xl p-4 border border-border flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
                🥛
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{product.name}</h3>
                    <p className="text-sm text-muted-foreground capitalize">
                      {product.category.replace('-', ' ')}
                    </p>
                  </div>
                  <Badge className={status.color}>{status.label}</Badge>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <p className="font-semibold text-primary">₹{product.price}/{product.unit}</p>
                  <p className="text-sm text-muted-foreground">Stock: {product.stockQuantity}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(`/seller/products/edit/${product.id}`)}
              >
                <Edit className="w-4 h-4" />
              </Button>
            </div>
          );
        })}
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

export default SellerTotalProductsPage;
