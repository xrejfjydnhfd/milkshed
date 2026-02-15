import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Filter, ArrowUpDown, Plus, Minus, Grid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { mockProducts, mockSellers } from '@/lib/mock-data';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const { addToCart, items, updateQuantity } = useCart();
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedDairies, setSelectedDairies] = useState<string[]>([]);

  const categoryLabels: Record<string, { label: string; emoji: string; banner: string }> = {
    'milk': { label: 'Milk', emoji: '🥛', banner: 'bg-dairy-green-light' },
    'curd': { label: 'Curd & Dahi', emoji: '🥣', banner: 'bg-amber-light' },
    'paneer': { label: 'Paneer', emoji: '🧀', banner: 'bg-sky-light' },
    'ghee': { label: 'Ghee', emoji: '🫕', banner: 'bg-amber-100' },
    'buttermilk': { label: 'Buttermilk', emoji: '🫗', banner: 'bg-blue-100' },
    'vegetables': { label: 'Vegetables', emoji: '🥬', banner: 'bg-green-100' },
    'fruits': { label: 'Fruits', emoji: '🍎', banner: 'bg-red-100' },
    'grocery': { label: 'Grocery', emoji: '🛒', banner: 'bg-purple-100' },
    'organic': { label: 'Organic', emoji: '🌿', banner: 'bg-green-100' },
    'dairy': { label: 'Dairy Products', emoji: '🧈', banner: 'bg-dairy-green-light' },
  };

  const category = categoryLabels[categoryId || 'milk'] || categoryLabels['milk'];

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

  // Filter products by category
  let filteredProducts = mockProducts
    .filter(p => {
      if (categoryId === 'milk') return ['full-cream', 'toned', 'double-toned', 'skimmed'].includes(p.category);
      if (categoryId === 'dairy') return true;
      return p.category === categoryId;
    })
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    .filter(p => selectedDairies.length === 0 || selectedDairies.includes(p.sellerId));

  // Sort products
  if (sortBy === 'price-low') filteredProducts.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-high') filteredProducts.sort((a, b) => b.price - a.price);
  if (sortBy === 'popularity') filteredProducts.sort((a, b) => b.stockQuantity - a.stockQuantity);

  const subCategories = [
    { id: 'all', label: 'All' },
    { id: 'organic', label: 'Organic' },
    { id: 'fresh', label: 'Fresh' },
    { id: 'low-fat', label: 'Low Fat' },
  ];

  const getCartQuantity = (productId: string) => {
    const cartItem = items.find(item => item.product.id === productId);
    return cartItem?.quantity || 0;
  };

  const handleAddToCart = (product: typeof mockProducts[0]) => {
    addToCart(product);
    toast({ title: 'Added to Cart', description: `${product.name} added` });
  };

  const toggleDairyFilter = (sellerId: string) => {
    setSelectedDairies(prev => 
      prev.includes(sellerId) 
        ? prev.filter(id => id !== sellerId)
        : [...prev, sellerId]
    );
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
            <span>{category.emoji}</span>
            {category.label}
          </h1>
          <p className="text-sm text-muted-foreground">{filteredProducts.length} products</p>
        </div>
      </div>

      {/* Category Banner */}
      <div className={cn('rounded-2xl p-6', category.banner)}>
        <div className="flex items-center gap-4">
          <span className="text-5xl">{category.emoji}</span>
          <div>
            <h2 className="font-display font-bold text-xl">{category.label}</h2>
            <p className="text-sm text-muted-foreground">Fresh & Quality Products</p>
          </div>
        </div>
      </div>

      {/* Sub-categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {subCategories.map((sub) => (
          <Button key={sub.id} variant="outline" size="sm">
            {sub.label}
          </Button>
        ))}
      </div>

      {/* Sort & Filter Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-1" />
                Filter
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[70vh]">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Price Range</h4>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={1000}
                    step={50}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-2">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Brand / Dairy</h4>
                  <div className="space-y-2">
                    {mockSellers.map((seller) => (
                      <button
                        key={seller.id}
                        onClick={() => toggleDairyFilter(seller.id)}
                        className={cn(
                          'w-full p-3 rounded-xl border text-left transition-all',
                          selectedDairies.includes(seller.id) 
                            ? 'border-primary bg-primary/5' 
                            : 'border-border hover:border-primary/50'
                        )}
                      >
                        <p className="font-medium text-sm">{seller.name}</p>
                        <p className="text-xs text-muted-foreground">★ {seller.rating}</p>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Dietary Preferences</h4>
                  <div className="flex gap-2 flex-wrap">
                    {['Organic', 'Lactose Free', 'A2 Milk', 'Fat Free'].map((pref) => (
                      <Button key={pref} variant="outline" size="sm">
                        {pref}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button className="w-full" onClick={() => setFilterOpen(false)}>
                  Apply Filters
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-card border border-border rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="relevance">Relevance</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="popularity">Popularity</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        <div className="flex border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => setViewMode('grid')}
            className={cn('p-2', viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-card')}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={cn('p-2', viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-card')}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Products */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-2 gap-3' : 'space-y-3'}>
        {filteredProducts.map((product, idx) => {
          const quantity = getCartQuantity(product.id);
          return viewMode === 'grid' ? (
            <div
              key={product.id}
              className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all animate-slide-up"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <button
                onClick={() => navigate(`/app/product/${product.id}`)}
                className="w-full text-left"
              >
                <div className="h-24 bg-dairy-green-light flex items-center justify-center">
                  <span className="text-4xl">{categoryEmojis[product.category] || category.emoji}</span>
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-muted-foreground">{product.unit}</p>
                  <p className="font-display font-bold text-primary mt-1">₹{product.price}</p>
                </div>
              </button>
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
                    <span className="font-semibold text-sm">{quantity}</span>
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
          ) : (
            <div
              key={product.id}
              className="flex bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all animate-slide-up"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <button
                onClick={() => navigate(`/app/product/${product.id}`)}
                className="flex flex-1 text-left"
              >
                <div className="w-24 h-24 bg-dairy-green-light flex items-center justify-center shrink-0">
                  <span className="text-3xl">{categoryEmojis[product.category] || category.emoji}</span>
                </div>
                <div className="p-3 flex-1">
                  <h3 className="font-semibold text-sm">{product.name}</h3>
                  <p className="text-xs text-muted-foreground">{product.unit}</p>
                  <p className="font-display font-bold text-primary mt-1">₹{product.price}</p>
                </div>
              </button>
              <div className="p-3 flex items-center">
                {quantity > 0 ? (
                  <div className="flex items-center gap-2 bg-primary/10 rounded-lg px-2 py-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="font-semibold text-sm">{quantity}</span>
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
                    size="sm"
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found</p>
          <Button variant="outline" className="mt-4" onClick={() => {
            setPriceRange([0, 1000]);
            setSelectedDairies([]);
          }}>
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
