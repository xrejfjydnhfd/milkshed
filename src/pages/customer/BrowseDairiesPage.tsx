import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, MapPin, Star, Clock, Filter, SlidersHorizontal, ChevronRight,
  ArrowUpDown, Grid, List, Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { mockSellers } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'all', label: 'All', emoji: '🏪' },
  { id: 'milk', label: 'Milk', emoji: '🥛' },
  { id: 'curd', label: 'Curd', emoji: '🥣' },
  { id: 'paneer', label: 'Paneer', emoji: '🧀' },
  { id: 'ghee', label: 'Ghee', emoji: '🫕' },
  { id: 'organic', label: 'Organic', emoji: '🌿' },
];

const sortOptions = [
  { id: 'rating', label: 'Rating' },
  { id: 'distance', label: 'Distance' },
  { id: 'price', label: 'Price' },
  { id: 'popularity', label: 'Popularity' },
];

const BrowseDairiesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [filterOpen, setFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [minRating, setMinRating] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredSellers = mockSellers
    .filter((seller) =>
      seller.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seller.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((seller) => seller.rating >= minRating)
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'popularity') return b.totalOrders - a.totalOrders;
      return 0;
    });

  const toggleFavorite = (sellerId: string) => {
    setFavorites(prev => 
      prev.includes(sellerId) 
        ? prev.filter(id => id !== sellerId)
        : [...prev, sellerId]
    );
  };

  const nearbyDairies = mockSellers.slice(0, 3);
  const topRatedDairies = [...mockSellers].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const newlyAdded = mockSellers.slice(-2);

  return (
    <div className="space-y-6 animate-fade-in pb-6">
      {/* Header with Location */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Delivering to</p>
          <button 
            onClick={() => navigate('/app/addresses')}
            className="flex items-center gap-1 font-medium text-sm hover:text-primary transition-colors"
          >
            <MapPin className="w-4 h-4 text-primary" />
            Sector 15, Gurgaon
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate('/app/addresses')}>
          Change
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search dairies, products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-20 h-12 bg-card border-border rounded-xl"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <SlidersHorizontal className="w-4 h-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[70vh]">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Minimum Rating</h4>
                  <div className="flex gap-2">
                    {[0, 3, 3.5, 4, 4.5].map((rating) => (
                      <Button
                        key={rating}
                        variant={minRating === rating ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setMinRating(rating)}
                      >
                        {rating === 0 ? 'Any' : `${rating}★+`}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Price Range</h4>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={100}
                    step={10}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-2">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}+</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Delivery Time</h4>
                  <div className="flex gap-2 flex-wrap">
                    {['Any', 'Morning (5-9 AM)', 'Evening (5-9 PM)', '24x7'].map((time) => (
                      <Button key={time} variant="outline" size="sm">
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Certifications</h4>
                  <div className="flex gap-2 flex-wrap">
                    {['Verified', 'Organic', 'FSSAI', 'ISO Certified'].map((cert) => (
                      <Button key={cert} variant="outline" size="sm">
                        {cert}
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
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200',
              selectedCategory === category.id
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-card border border-border hover:bg-secondary'
            )}
          >
            <span>{category.emoji}</span>
            <span className="text-sm font-medium">{category.label}</span>
          </button>
        ))}
      </div>

      {/* Nearby Dairies Carousel */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-lg">Nearby Dairies</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/app/dairies/nearby">View All</Link>
          </Button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {nearbyDairies.map((seller) => (
            <Link
              key={seller.id}
              to={`/app/seller/${seller.id}`}
              className="min-w-[200px] bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all"
            >
              <div className="h-20 gradient-hero relative">
                <Badge className="absolute top-2 right-2 bg-card/90">
                  {seller.deliveryRadius} km
                </Badge>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm truncate">{seller.name}</h3>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  <Star className="w-3 h-3 text-amber fill-amber" />
                  <span>{seller.rating}</span>
                  <span>•</span>
                  <span>{seller.totalOrders.toLocaleString()} orders</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Rated Section */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-lg">⭐ Top Rated</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/app/dairies/top-rated">View All</Link>
          </Button>
        </div>
        <div className="space-y-2">
          {topRatedDairies.map((seller, idx) => (
            <Link
              key={seller.id}
              to={`/app/seller/${seller.id}`}
              className="flex items-center gap-3 bg-card rounded-xl p-3 border border-border hover:border-primary/30 transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-amber-light flex items-center justify-center font-bold text-primary">
                #{idx + 1}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">{seller.name}</h3>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="w-3 h-3 text-amber fill-amber" />
                  <span>{seller.rating}</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>

      {/* Newly Added */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-lg">🆕 Newly Added</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {newlyAdded.map((seller) => (
            <Link
              key={seller.id}
              to={`/app/seller/${seller.id}`}
              className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-all"
            >
              <div className="h-16 bg-gradient-to-r from-primary/20 to-accent/20" />
              <div className="p-3">
                <h3 className="font-semibold text-sm truncate">{seller.name}</h3>
                <Badge variant="secondary" className="mt-1 text-xs">New</Badge>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Sort & View Options */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filteredSellers.length} dairies found
        </p>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setSortBy(sortBy === 'rating' ? 'popularity' : 'rating')}
          >
            <ArrowUpDown className="w-4 h-4 mr-1" />
            {sortOptions.find(o => o.id === sortBy)?.label}
          </Button>
          <div className="flex border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('list')}
              className={cn('p-2', viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-card')}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={cn('p-2', viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-card')}
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* All Dairies */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-2 gap-3' : 'space-y-3'}>
        {filteredSellers.map((seller, index) => (
          <Link
            key={seller.id}
            to={`/app/seller/${seller.id}`}
            className={cn(
              'group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-slide-up',
              viewMode === 'list' && 'flex'
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className={cn(
              'gradient-hero relative',
              viewMode === 'list' ? 'w-24 h-24 shrink-0' : 'h-28'
            )}>
              <button
                onClick={(e) => { e.preventDefault(); toggleFavorite(seller.id); }}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-card/80 flex items-center justify-center"
              >
                <Heart className={cn('w-4 h-4', favorites.includes(seller.id) ? 'fill-destructive text-destructive' : '')} />
              </button>
              {seller.isVerified && (
                <Badge className="absolute bottom-2 left-2 bg-primary text-primary-foreground text-xs">
                  ✓ Verified
                </Badge>
              )}
            </div>
            <div className="p-3 flex-1">
              <div className="flex items-start justify-between">
                <h3 className="font-semibold text-sm group-hover:text-primary transition-colors line-clamp-1">
                  {seller.name}
                </h3>
                <div className="flex items-center gap-1 bg-dairy-green-light px-1.5 py-0.5 rounded text-xs shrink-0">
                  <Star className="w-3 h-3 text-amber fill-amber" />
                  <span className="font-semibold">{seller.rating}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                {seller.description}
              </p>
              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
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
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BrowseDairiesPage;
