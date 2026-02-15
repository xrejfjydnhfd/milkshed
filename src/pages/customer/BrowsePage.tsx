import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid, List, Star, MapPin, Clock, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockSellers, mockProducts } from '@/lib/mock-data';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const categoryEmojis: Record<string, string> = {
  'full-cream': '🥛',
  'toned': '🥛',
  'double-toned': '🥛',
  'skimmed': '🥛',
  'milk': '🥛',
  'curd': '🥣',
  'dahi': '🥣',
  'paneer': '🧀',
  'buttermilk': '🫗',
  'ghee': '🫕',
  'sweets': '🍬',
  'vegetables': '🥬',
  'fruits': '🍎',
  'grocery': '🛒',
  'essentials': '🧴',
  'bakery': '🍞',
  'cold-drinks': '🥤',
};

const BrowsePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState(searchParams.get('category') || searchParams.get('tab') || 'all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', label: 'All', emoji: '🏪' },
    { id: 'milk', label: 'Milk', emoji: '🥛' },
    { id: 'dahi', label: 'Dahi', emoji: '🥣' },
    { id: 'paneer', label: 'Paneer', emoji: '🧀' },
    { id: 'ghee', label: 'Ghee', emoji: '🫕' },
    { id: 'sweets', label: 'Sweets', emoji: '🍬' },
    { id: 'vegetables', label: 'Vegetables', emoji: '🥬' },
    { id: 'fruits', label: 'Fruits', emoji: '🍎' },
    { id: 'grocery', label: 'Grocery', emoji: '🛒' },
    { id: 'essentials', label: 'Essentials', emoji: '🧴' },
    { id: 'bakery', label: 'Bakery', emoji: '🍞' },
    { id: 'cold-drinks', label: 'Cold Drinks', emoji: '🥤' },
  ];

  const getFilteredProducts = () => {
    let products = mockProducts;
    
    if (activeTab === 'milk') {
      products = products.filter(p => ['full-cream', 'toned', 'skimmed', 'double-toned'].includes(p.category));
    } else if (activeTab === 'dahi') {
      products = products.filter(p => ['curd'].includes(p.category));
    } else if (activeTab === 'paneer') {
      products = products.filter(p => p.category === 'paneer');
    } else if (activeTab === 'ghee') {
      products = products.filter(p => p.category === 'ghee');
    } else if (activeTab === 'sweets') {
      products = products.filter(p => p.category === 'sweets');
    } else if (activeTab === 'vegetables') {
      products = products.filter(p => p.category === 'vegetables');
    } else if (activeTab === 'fruits') {
      products = products.filter(p => p.category === 'fruits');
    } else if (activeTab === 'grocery') {
      products = products.filter(p => p.category === 'grocery');
    } else if (activeTab === 'essentials') {
      products = products.filter(p => p.category === 'essentials');
    } else if (activeTab === 'bakery') {
      products = products.filter(p => p.category === 'bakery');
    } else if (activeTab === 'cold-drinks') {
      products = products.filter(p => p.category === 'cold-drinks');
    } else if (activeTab !== 'all') {
      products = products.filter(p => p.category === activeTab);
    }

    if (searchQuery) {
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return products;
  };

  const filteredProducts = getFilteredProducts();
  const filteredSellers = mockSellers.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddToCart = (product: typeof mockProducts[0]) => {
    addToCart(product);
    toast({ title: 'Added to cart', description: product.name });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Search Header */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search products, dairies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 bg-card border-border rounded-xl"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filteredProducts.length} products found
          </p>
          <div className="flex gap-1 bg-secondary rounded-lg p-1">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              className="h-7 w-7 p-0"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              className="h-7 w-7 p-0"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full overflow-x-auto flex justify-start gap-1 bg-transparent p-0 h-auto">
          {categories.map((cat) => (
            <TabsTrigger
              key={cat.id}
              value={cat.id}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground',
                'bg-card border border-border hover:bg-secondary'
              )}
            >
              <span>{cat.emoji}</span>
              <span className="text-sm font-medium">{cat.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          {/* Products */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 gap-3">
              {filteredProducts.map((product, index) => (
                <button
                  key={product.id}
                  onClick={() => navigate(`/app/product/${product.id}`)}
                  className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all text-left animate-slide-up"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div className="h-24 bg-dairy-green-light flex items-center justify-center relative">
                    <span className="text-4xl">{categoryEmojis[product.category] || '📦'}</span>
                    {!product.inStock && (
                      <span className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded">
                        Out of Stock
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm truncate">{product.name}</h3>
                    <p className="text-xs text-muted-foreground capitalize">{product.category.replace('-', ' ')} • {product.unit}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="font-display font-bold text-primary">₹{product.price}</p>
                      <Button 
                        size="sm" 
                        className="h-7 text-xs"
                        disabled={!product.inStock}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                      >
                        Add
                      </Button>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProducts.map((product, index) => (
                <button
                  key={product.id}
                  onClick={() => navigate(`/app/product/${product.id}`)}
                  className="w-full bg-card rounded-xl border border-border p-3 flex gap-3 hover:shadow-md transition-all text-left animate-slide-up"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div className="w-20 h-20 bg-dairy-green-light rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-3xl">{categoryEmojis[product.category] || '📦'}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{product.name}</h3>
                    <p className="text-sm text-muted-foreground capitalize">{product.category.replace('-', ' ')}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber fill-amber" />
                        <span className="text-xs">4.5</span>
                      </div>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className={cn(
                        'text-xs',
                        product.inStock ? 'text-primary' : 'text-destructive'
                      )}>
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <p className="font-display font-bold text-primary">₹{product.price}/{product.unit}</p>
                      <Button 
                        size="sm" 
                        className="h-7 text-xs"
                        disabled={!product.inStock}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No products found</p>
              <Button variant="outline" className="mt-4" onClick={() => { setSearchQuery(''); setActiveTab('all'); }}>
                Clear Filters
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Nearby Dairies Section */}
      {activeTab === 'all' && !searchQuery && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg">Nearby Dairies</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/app/browse')}>
              View All <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
          <div className="space-y-3">
            {filteredSellers.slice(0, 3).map((seller, index) => (
              <button
                key={seller.id}
                onClick={() => navigate(`/app/seller/${seller.id}`)}
                className="w-full bg-card rounded-xl p-4 border border-border hover:shadow-md transition-all text-left animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex gap-3">
                  <div className="w-14 h-14 rounded-xl bg-dairy-green-light flex items-center justify-center shrink-0">
                    <span className="font-display font-bold text-primary text-lg">
                      {seller.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold truncate">{seller.name}</h3>
                      {seller.isVerified && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                          ✓ Verified
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{seller.description}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber fill-amber" />
                        {seller.rating}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {seller.openTime} - {seller.closeTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {seller.deliveryRadius} km
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default BrowsePage;
