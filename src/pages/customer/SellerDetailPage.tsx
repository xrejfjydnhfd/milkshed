import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock, MapPin, Phone, Plus, Minus, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getSellerById, getProductsBySeller, Product } from '@/lib/mock-data';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const categoryLabels: Record<string, string> = {
  'full-cream': 'Full Cream',
  'toned': 'Toned Milk',
  'double-toned': 'Double Toned',
  'skimmed': 'Skimmed',
  'curd': 'Curd',
  'paneer': 'Paneer',
  'buttermilk': 'Buttermilk',
  'ghee': 'Ghee',
};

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

const SellerDetailPage: React.FC = () => {
  const { sellerId } = useParams<{ sellerId: string }>();
  const seller = getSellerById(sellerId || '');
  const products = getProductsBySeller(sellerId || '');
  const { addToCart, items, updateQuantity } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  if (!seller) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <p className="text-muted-foreground mb-4">Dairy not found</p>
        <Button asChild>
          <Link to="/search">Browse Dairies</Link>
        </Button>
      </div>
    );
  }

  const categories = ['all', ...new Set(products.map((p) => p.category))];
  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const getCartQuantity = (productId: string) => {
    const item = items.find((i) => i.product.id === productId);
    return item?.quantity || 0;
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast({
      title: 'Added to cart',
      description: `${product.name} added to your cart`,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Back Button */}
      <Link
        to="/search"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to search
      </Link>

      {/* Seller Header */}
      <div className="relative rounded-2xl overflow-hidden">
        <div className="h-40 gradient-hero" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-end gap-4">
            <div className="w-20 h-20 rounded-xl bg-card flex items-center justify-center shadow-lg border-4 border-card">
              <span className="font-display font-bold text-primary text-2xl">
                {seller.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1 text-primary-foreground pb-1">
              <h1 className="font-display font-bold text-xl">{seller.name}</h1>
              <p className="text-sm text-primary-foreground/80 line-clamp-1">
                {seller.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card rounded-xl p-3 border border-border text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Star className="w-4 h-4 text-amber fill-amber" />
            <span className="font-bold">{seller.rating}</span>
          </div>
          <p className="text-xs text-muted-foreground">Rating</p>
        </div>
        <div className="bg-card rounded-xl p-3 border border-border text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="w-4 h-4 text-primary" />
            <span className="font-bold text-sm">{seller.openTime}</span>
          </div>
          <p className="text-xs text-muted-foreground">Opens</p>
        </div>
        <div className="bg-card rounded-xl p-3 border border-border text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="font-bold">{seller.deliveryRadius}km</span>
          </div>
          <p className="text-xs text-muted-foreground">Delivery</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 text-sm',
              selectedCategory === category
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-card border border-border hover:bg-secondary'
            )}
          >
            <span>{category === 'all' ? '🏪' : categoryEmojis[category] || '📦'}</span>
            <span className="font-medium">
              {category === 'all' ? 'All' : categoryLabels[category] || category}
            </span>
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="space-y-4">
        <h2 className="font-display font-bold text-lg">
          {filteredProducts.length} Products Available
        </h2>

        <div className="grid gap-4">
          {filteredProducts.map((product, index) => {
            const cartQty = getCartQuantity(product.id);
            return (
              <div
                key={product.id}
                className="bg-card rounded-xl p-4 border border-border hover:border-primary/30 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl bg-dairy-green-light flex items-center justify-center shrink-0">
                    <span className="text-3xl">
                      {categoryEmojis[product.category] || '📦'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold">{product.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {product.description}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {product.unit}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="font-display font-bold text-lg text-primary">
                        ₹{product.price}
                      </span>
                      {cartQty > 0 ? (
                        <div className="flex items-center gap-2 bg-primary rounded-lg">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                            onClick={() => updateQuantity(product.id, cartQty - 1)}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="font-semibold text-primary-foreground w-6 text-center">
                            {cartQty}
                          </span>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                            onClick={() => updateQuantity(product.id, cartQty + 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(product)}
                          disabled={!product.inStock}
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SellerDetailPage;
