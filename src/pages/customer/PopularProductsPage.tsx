import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Plus, Minus, ShoppingCart, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockProducts } from '@/lib/mock-data';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const PopularProductsPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart, items, updateQuantity } = useCart();
  const [activeFilter, setActiveFilter] = useState('all');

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

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'milk', label: 'Milk' },
    { id: 'curd', label: 'Curd' },
    { id: 'paneer', label: 'Paneer' },
    { id: 'ghee', label: 'Ghee' },
  ];

  // Sort by popularity (using stockQuantity as proxy for popularity)
  const popularProducts = [...mockProducts]
    .sort((a, b) => b.stockQuantity - a.stockQuantity)
    .filter(p => activeFilter === 'all' || p.category.includes(activeFilter));

  const getCartQuantity = (productId: string) => {
    const cartItem = items.find(item => item.product.id === productId);
    return cartItem?.quantity || 0;
  };

  const handleAddToCart = (product: typeof mockProducts[0]) => {
    addToCart(product);
    toast({ title: 'Added to Cart', description: `${product.name} added` });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            Popular Products
          </h1>
          <p className="text-sm text-muted-foreground">Most ordered items this week</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {filters.map((filter) => (
          <Button
            key={filter.id}
            variant={activeFilter === filter.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </Button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-3">
        {popularProducts.map((product, idx) => {
          const quantity = getCartQuantity(product.id);
          return (
            <div
              key={product.id}
              className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all animate-slide-up"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {/* Rank Badge */}
              {idx < 3 && (
                <div className="relative">
                  <Badge 
                    className={cn(
                      'absolute top-2 left-2 z-10',
                      idx === 0 ? 'bg-amber text-amber-foreground' : 
                      idx === 1 ? 'bg-slate-400 text-white' : 
                      'bg-amber-700 text-white'
                    )}
                  >
                    #{idx + 1}
                  </Badge>
                </div>
              )}

              <button
                onClick={() => navigate(`/app/product/${product.id}`)}
                className="w-full text-left"
              >
                <div className="h-28 bg-dairy-green-light flex items-center justify-center relative">
                  <span className="text-5xl">{categoryEmojis[product.category] || '📦'}</span>
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
                      <Badge variant="destructive">Out of Stock</Badge>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-muted-foreground">{product.unit}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="font-display font-bold text-primary">₹{product.price}</p>
                  </div>
                </div>
              </button>

              {/* Add/Quantity Controls */}
              <div className="px-3 pb-3">
                {quantity > 0 ? (
                  <div className="flex items-center justify-center gap-2 bg-primary/10 rounded-lg py-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="font-semibold text-sm w-6 text-center">{quantity}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Cart Button */}
      {items.length > 0 && (
        <div className="fixed bottom-20 left-4 right-4 z-50">
          <Button 
            className="w-full shadow-lg"
            onClick={() => navigate('/app/cart')}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            View Cart ({items.reduce((sum, item) => sum + item.quantity, 0)} items)
          </Button>
        </div>
      )}
    </div>
  );
};

export default PopularProductsPage;
