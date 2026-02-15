import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

interface CategoryCardProps {
  title: string;
  emoji: string;
  count?: number;
  color?: 'green' | 'amber' | 'sky' | 'default';
  onClick?: () => void;
  variant?: 'default' | 'compact';
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  title,
  emoji,
  count,
  color = 'default',
  onClick,
  variant = 'default',
}) => {
  const colorClasses = {
    green: 'bg-dairy-green-light border-primary/20',
    amber: 'bg-amber-light border-amber/20',
    sky: 'bg-sky-light border-sky/20',
    default: 'bg-secondary border-border',
  };

  if (variant === 'compact') {
    return (
      <button
        onClick={onClick}
        className={cn(
          'flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-200 hover:shadow-md hover:scale-105',
          colorClasses[color]
        )}
      >
        <span className="text-2xl">{emoji}</span>
        <span className="text-xs font-medium text-center line-clamp-1">{title}</span>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-4 p-4 rounded-xl border w-full transition-all duration-200 hover:shadow-md group',
        colorClasses[color]
      )}
    >
      <div className="w-12 h-12 rounded-lg bg-card flex items-center justify-center shrink-0">
        <span className="text-2xl">{emoji}</span>
      </div>
      <div className="flex-1 text-left min-w-0">
        <p className="font-semibold text-sm">{title}</p>
        {count !== undefined && (
          <p className="text-xs text-muted-foreground">{count} products</p>
        )}
      </div>
      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
    </button>
  );
};

export default CategoryCard;
