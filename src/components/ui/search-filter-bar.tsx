import React from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from './button';
import { cn } from '@/lib/utils';

interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface SearchFilterBarProps {
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  tabs?: Tab[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  showFilter?: boolean;
  onFilterClick?: () => void;
  className?: string;
}

const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  searchPlaceholder = 'Search...',
  searchValue = '',
  onSearchChange,
  tabs,
  activeTab,
  onTabChange,
  showFilter = true,
  onFilterClick,
  className,
}) => {
  return (
    <div className={cn('space-y-3', className)}>
      {/* Search Bar */}
      <div className="flex items-center gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="w-full h-10 pl-10 pr-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all"
          />
        </div>
        {showFilter && (
          <Button variant="outline" size="icon" onClick={onFilterClick}>
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Tabs */}
      {tabs && tabs.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange?.(tab.id)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200',
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              )}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className={cn(
                  'ml-1.5 text-xs',
                  activeTab === tab.id ? 'opacity-80' : 'text-muted-foreground'
                )}>
                  ({tab.count})
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchFilterBar;
