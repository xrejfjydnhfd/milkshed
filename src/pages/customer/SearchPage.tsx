import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Star, Clock, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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

const SearchPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSellers = mockSellers.filter((seller) =>
    seller.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    seller.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Search Header */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search dairies, products..."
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
      </div>

      {/* Location Banner */}
      <div className="bg-dairy-green-light rounded-xl p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <p className="font-medium text-sm">Delivering to</p>
          <p className="text-xs text-muted-foreground">Sector 15, Gurgaon, Haryana</p>
        </div>
        <Button variant="ghost" size="sm">
          Change
        </Button>
      </div>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {filteredSellers.length} dairies found
          </p>
          <Button variant="ghost" size="sm" className="text-xs">
            <Filter className="w-4 h-4 mr-1" />
            Sort by Rating
          </Button>
        </div>

        <div className="grid gap-4">
          {filteredSellers.map((seller, index) => (
            <Link
              key={seller.id}
              to={`/seller/${seller.id}`}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Header Image/Banner */}
              <div className="h-28 gradient-hero relative">
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <div className="flex items-center gap-1 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                    <Star className="w-3.5 h-3.5 text-amber fill-amber" />
                    <span className="text-sm font-semibold">{seller.rating}</span>
                    <span className="text-xs text-muted-foreground">
                      ({seller.totalOrders.toLocaleString()})
                    </span>
                  </div>
                  {seller.isVerified && (
                    <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-lg">
                      ✓ Verified
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 rounded-xl bg-dairy-green-light flex items-center justify-center shrink-0 -mt-10 border-4 border-card shadow-lg group-hover:scale-105 transition-transform">
                    <span className="font-display font-bold text-primary text-xl">
                      {seller.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0 pt-1">
                    <h3 className="font-semibold text-base group-hover:text-primary transition-colors">
                      {seller.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                      {seller.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {seller.openTime} - {seller.closeTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {seller.deliveryRadius} km delivery
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
