import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Search, Filter, Grid, List, Star, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { mockProducts } from '@/lib/mock-data';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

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

const AllProductsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { id: 'all', label: 'All', count: mockProducts.length },
    { id: 'milk', label: 'Milk', count: mockProducts.filter(p => ['full-cream', 'toned', 'skimmed'].includes(p.category)).length },
    { id: 'dairy', label: 'Dairy', count: mockProducts.filter(p => ['curd', 'paneer', 'ghee'].includes(p.category)).length },
    { id: 'farm', label: 'Farm Fresh', count: 12 },
  ];

  const getFilteredProducts = () => {
    let products = [...mockProducts];
    
    // Category filter
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'milk') {
        products = products.filter(p => ['full-cream', 'toned', 'skimmed', 'double-toned'].includes(p.category));
      } else if (selectedCategory === 'dairy') {
        products = products.filter(p => ['curd', 'paneer', 'buttermilk', 'ghee'].includes(p.category));
      }
    }

    // Search filter
    if (searchQuery) {
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Price filter
    products = products.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sorting
    switch (sortBy) {
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        // Sort by rating - use default 4.5 if not available
        products.sort((a, b) => 4.5 - 4.5);
        break;
      default:
        // Popular - by sales count
        break;
    }

    return products;
  };

  const filteredProducts = getFilteredProducts();

  const handleAddToCart = (product: typeof mockProducts[0]) => {
    addToCart(product);
    toast({ title: 'Added to cart', description: product.name });
  };

  return (
    <div className="space-y-4 animate-fade-in pb-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="font-display font-bold text-xl">All Products</h1>
          <p className="text-sm text-muted-foreground">{filteredProducts.length} products</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Sheet open={showFilters} onOpenChange={setShowFilters}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <SlidersHorizontal className="w-4 h-4" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="space-y-6 mt-6">
              {/* Categories */}
              <div className="space-y-3">
                <h3 className="font-semibold">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Button
                      key={cat.id}
                      variant={selectedCategory === cat.id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(cat.id)}
                    >
                      {cat.label} ({cat.count})
                    </Button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-3">
                <h3 className="font-semibold">Price Range</h3>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={1000}
                  step={10}
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>₹{priceRange[0]}</span>
                  <span>₹{priceRange[1]}</span>
                </div>
              </div>

              {/* Sort By */}
              <div className="space-y-3">
                <h3 className="font-semibold">Sort By</h3>
                <div className="space-y-2">
                  {[
                    { id: 'popular', label: 'Most Popular' },
                    { id: 'price-low', label: 'Price: Low to High' },
                    { id: 'price-high', label: 'Price: High to Low' },
                    { id: 'rating', label: 'Highest Rated' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSortBy(option.id)}
                      className={cn(
                        'w-full text-left p-3 rounded-lg transition-colors',
                        sortBy === option.id ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-secondary/80'
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <Button className="w-full" onClick={() => setShowFilters(false)}>
                Apply Filters
              </Button>
            </div>
          </SheetContent>
        </Sheet>
        <div className="flex gap-1 bg-secondary rounded-lg p-1">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => setViewMode('grid')}
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => setViewMode('list')}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={cn(
              'px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all',
              selectedCategory === cat.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary hover:bg-secondary/80'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Products Grid/List */}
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
                <p className="text-xs text-muted-foreground capitalize">{product.category.replace('-', ' ')}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-3 h-3 text-amber fill-amber" />
                  <span className="text-xs">4.5</span>
                </div>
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
                  <Badge variant={product.inStock ? 'secondary' : 'destructive'} className="text-xs">
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </Badge>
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
          <Button 
            variant="outline" 
            className="mt-4" 
            onClick={() => { 
              setSearchQuery(''); 
              setSelectedCategory('all');
              setPriceRange([0, 1000]);
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default AllProductsPage;
