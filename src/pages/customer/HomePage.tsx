import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  MapPin, Star, Clock, ChevronRight, Sparkles, CalendarDays, TrendingUp,
  ShoppingBag, Package, Wallet, Search, ShoppingCart, Menu, X, Mic,
  Flame, Eye, ChevronLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { mockSellers, mockProducts, mockSubscriptions, mockOrders } from '@/lib/mock-data';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(0);
  const featuredProducts = mockProducts.slice(0, 6);

  const menuCategories = [
    { id: 'milk', label: 'Milk', emoji: '🥛' },
    { id: 'curd', label: 'Curd (Dahi)', emoji: '🥣' },
    { id: 'paneer', label: 'Paneer', emoji: '🧀' },
    { id: 'ghee', label: 'Ghee', emoji: '🫕' },
    { id: 'sweets', label: 'Sweets', emoji: '🍬' },
    { id: 'vegetables', label: 'Vegetables', emoji: '🥬' },
    { id: 'fruits', label: 'Fruits', emoji: '🍎' },
    { id: 'grocery', label: 'Grocery Essentials', emoji: '🛒' },
    { id: 'bakery', label: 'Bakery', emoji: '🍞' },
    { id: 'cold-drinks', label: 'Cold Drinks', emoji: '🥤' },
    { id: 'all', label: 'All Categories', emoji: '📦' },
  ];

  const banners = [
    { id: 1, title: 'Fresh Milk Daily', subtitle: 'Subscribe & Save 20%', bg: 'gradient-hero' },
    { id: 2, title: 'Farm Fresh Vegetables', subtitle: 'Direct from Farms', bg: 'bg-gradient-to-r from-green-500 to-emerald-500' },
    { id: 3, title: 'Today\'s Special Offers', subtitle: 'Up to 30% Off', bg: 'bg-gradient-to-r from-amber to-orange-500' },
  ];

  const homeCategories = [
    { id: 'milk', title: 'Milk', emoji: '🥛', color: 'bg-dairy-green-light' },
    { id: 'fresh-farm', title: 'Fresh Farm', emoji: '🌾', color: 'bg-amber-light' },
    { id: 'dairy', title: 'Dairy', emoji: '🧈', color: 'bg-sky-light' },
    { id: 'vegetables', title: 'Vegetables', emoji: '🥬', color: 'bg-green-100' },
    { id: 'fruits', title: 'Fruits', emoji: '🍎', color: 'bg-red-100' },
    { id: 'grocery', title: 'Grocery', emoji: '🛒', color: 'bg-purple-100' },
  ];

  const todayOffers = [
    { id: 1, name: 'Full Cream Milk', discount: '15% OFF', originalPrice: 80, price: 68, emoji: '🥛' },
    { id: 2, name: 'Fresh Paneer', discount: '10% OFF', originalPrice: 350, price: 320, emoji: '🧀' },
    { id: 3, name: 'Organic Ghee', discount: '20% OFF', originalPrice: 800, price: 650, emoji: '🫕' },
  ];

  const recentlyViewed = mockProducts.slice(2, 5);
  const bestSellers = mockProducts.slice(0, 4);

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

  return (
    <div className="space-y-6 animate-fade-in pb-6">
      {/* Search Bar with Menu */}
      <section className="relative flex gap-2">
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle className="text-left font-display">Categories</SheetTitle>
            </SheetHeader>
            <div className="mt-4 space-y-1">
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setMenuOpen(false);
                    navigate(`/app/search?category=${cat.id}`);
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
                >
                  <span className="text-xl">{cat.emoji}</span>
                  <span className="font-medium">{cat.label}</span>
                  <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
                </button>
              ))}
            </div>
          </SheetContent>
        </Sheet>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search products, dairies..."
            className="pl-10 pr-10"
            onClick={() => navigate('/app/search')}
            readOnly
          />
          <button 
            onClick={() => navigate('/app/search')}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <Mic className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </section>

      {/* Banner Slider */}
      <section className="relative">
        <div className="overflow-hidden rounded-2xl">
          <div 
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${currentBanner * 100}%)` }}
          >
            {banners.map((banner) => (
              <div
                key={banner.id}
                className={cn(
                  'min-w-full p-6 text-primary-foreground',
                  banner.bg
                )}
              >
                <Sparkles className="w-5 h-5 mb-2 text-primary-foreground/80" />
                <h2 className="font-display text-xl font-bold mb-1">{banner.title}</h2>
                <p className="text-sm text-primary-foreground/80 mb-3">{banner.subtitle}</p>
                <Button variant="glass" size="sm">
                  Shop Now <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center gap-2 mt-3">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentBanner(idx)}
              className={cn(
                'w-2 h-2 rounded-full transition-all',
                currentBanner === idx ? 'w-6 bg-primary' : 'bg-muted-foreground/30'
              )}
            />
          ))}
        </div>
      </section>

      {/* Browse Categories */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-lg">Browse</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/app/search">View All <ChevronRight className="w-3.5 h-3.5" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {homeCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/app/search?category=${cat.id}`)}
              className={cn(
                'p-3 rounded-xl text-center transition-all hover:shadow-md border border-border',
                cat.color
              )}
            >
              <span className="text-2xl mb-1 block">{cat.emoji}</span>
              <p className="text-xs font-medium truncate">{cat.title}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Fresh Dairy Items */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">🥛</span>
            <h2 className="font-display font-bold text-lg">Fresh Dairy Items</h2>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/app/search?category=dairy">View All <ChevronRight className="w-3.5 h-3.5" /></Link>
          </Button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {mockProducts.filter(p => ['full-cream', 'toned', 'curd', 'paneer'].includes(p.category)).slice(0, 5).map((product) => (
            <button
              key={product.id}
              onClick={() => navigate(`/app/product/${product.id}`)}
              className="min-w-[140px] bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all"
            >
              <div className="h-20 bg-dairy-green-light flex items-center justify-center">
                <span className="text-3xl">{categoryEmojis[product.category] || '📦'}</span>
              </div>
              <div className="p-2">
                <h3 className="font-medium text-xs truncate">{product.name}</h3>
                <p className="font-bold text-primary text-sm">₹{product.price}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Fresh Vegetables */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">🥬</span>
            <h2 className="font-display font-bold text-lg">Fresh Vegetables</h2>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/app/search?category=vegetables">View All <ChevronRight className="w-3.5 h-3.5" /></Link>
          </Button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {[
            { id: 'v1', name: 'Tomatoes', price: 40, emoji: '🍅' },
            { id: 'v2', name: 'Potatoes', price: 30, emoji: '🥔' },
            { id: 'v3', name: 'Onions', price: 35, emoji: '🧅' },
            { id: 'v4', name: 'Carrots', price: 45, emoji: '🥕' },
            { id: 'v5', name: 'Spinach', price: 25, emoji: '🥬' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(`/app/search?category=vegetables`)}
              className="min-w-[140px] bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all"
            >
              <div className="h-20 bg-green-50 flex items-center justify-center">
                <span className="text-3xl">{item.emoji}</span>
              </div>
              <div className="p-2">
                <h3 className="font-medium text-xs truncate">{item.name}</h3>
                <p className="font-bold text-primary text-sm">₹{item.price}/kg</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Today's Offers */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-accent" />
            <h2 className="font-display font-bold text-lg">Today's Offers</h2>
          </div>
        </div>
        <div className="space-y-2">
          {todayOffers.map((offer) => (
            <button
              key={offer.id}
              onClick={() => navigate(`/app/search`)}
              className="w-full flex items-center gap-3 bg-card rounded-xl p-3 border border-border hover:shadow-md transition-all text-left"
            >
              <div className="w-14 h-14 rounded-lg bg-amber-light flex items-center justify-center shrink-0">
                <span className="text-2xl">{offer.emoji}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">{offer.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs line-through text-muted-foreground">₹{offer.originalPrice}</span>
                  <span className="font-bold text-primary">₹{offer.price}</span>
                </div>
              </div>
              <span className="text-xs font-bold text-accent bg-amber-light px-2 py-1 rounded-lg">
                {offer.discount}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Suggested Items */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-display font-bold text-lg">Suggested For You</h2>
            <p className="text-xs text-muted-foreground">Based on your preferences</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {featuredProducts.slice(0, 4).map((product) => (
            <button
              key={product.id}
              onClick={() => navigate(`/app/product/${product.id}`)}
              className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all text-left"
            >
              <div className="h-24 bg-dairy-green-light flex items-center justify-center">
                <span className="text-4xl">{categoryEmojis[product.category] || '📦'}</span>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm truncate">{product.name}</h3>
                <p className="text-xs text-muted-foreground capitalize">{product.category.replace('-', ' ')}</p>
                <div className="flex items-center justify-between mt-2">
                  <p className="font-display font-bold text-primary">₹{product.price}</p>
                  <Button 
                    size="sm" 
                    className="h-7 text-xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                  >
                    Add
                  </Button>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-muted-foreground" />
            <h2 className="font-display font-bold text-lg">Recently Viewed</h2>
          </div>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {recentlyViewed.map((product) => (
            <button
              key={product.id}
              onClick={() => navigate(`/app/product/${product.id}`)}
              className="min-w-[120px] bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all"
            >
              <div className="h-16 bg-secondary flex items-center justify-center">
                <span className="text-2xl">{categoryEmojis[product.category] || '📦'}</span>
              </div>
              <div className="p-2">
                <h3 className="font-medium text-xs truncate">{product.name}</h3>
                <p className="font-bold text-primary text-sm">₹{product.price}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="font-display font-bold text-lg">Best Sellers</h2>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/app/search">View All <ChevronRight className="w-3.5 h-3.5" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {bestSellers.map((product, idx) => (
            <button
              key={product.id}
              onClick={() => navigate(`/app/product/${product.id}`)}
              className="relative bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all text-left"
            >
              <span className="absolute top-2 left-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                #{idx + 1}
              </span>
              <div className="h-20 bg-dairy-green-light flex items-center justify-center">
                <span className="text-3xl">{categoryEmojis[product.category] || '📦'}</span>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm truncate">{product.name}</h3>
                <p className="font-bold text-primary">₹{product.price}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Browse Fresh Farm Dairies */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-display font-bold text-lg">Fresh Farm Dairies</h2>
            <p className="text-xs text-muted-foreground">Trusted local farms near you</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/app/search">View All <ChevronRight className="w-3.5 h-3.5" /></Link>
          </Button>
        </div>
        <div className="space-y-3">
          {mockSellers.map((seller) => (
            <Link
              key={seller.id}
              to={`/app/seller/${seller.id}`}
              className="block bg-card rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div className="flex gap-3">
                <div className="w-14 h-14 rounded-xl bg-dairy-green-light flex items-center justify-center shrink-0">
                  <span className="font-display font-bold text-primary text-lg">
                    {seller.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-sm">{seller.name}</h3>
                    <div className="flex items-center gap-1 bg-amber-light px-1.5 py-0.5 rounded-md shrink-0">
                      <Star className="w-3 h-3 text-amber fill-amber" />
                      <span className="text-xs font-semibold text-amber">{seller.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{seller.description}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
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
            </Link>
          ))}
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="bg-gradient-to-r from-accent to-amber rounded-2xl p-5 text-center">
        <CalendarDays className="w-8 h-8 text-accent-foreground mx-auto mb-2" />
        <h3 className="font-display font-bold text-lg text-accent-foreground mb-1">
          Subscribe & Save
        </h3>
        <p className="text-accent-foreground/80 text-sm mb-3">
          Get daily delivery at your preferred time
        </p>
        <Button variant="glass" asChild>
          <Link to="/app/subscriptions">
            Subscribe Now <ChevronRight className="w-4 h-4" />
          </Link>
        </Button>
      </section>
    </div>
  );
};

export default HomePage;