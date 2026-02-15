import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'accent' | 'success' | 'warning';
  className?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  variant = 'default',
  className,
}) => {
  const variants = {
    default: 'bg-card border-border',
    primary: 'bg-dairy-green-light border-primary/20',
    accent: 'bg-amber-light border-accent/20',
    success: 'bg-dairy-green-light border-primary/20',
    warning: 'bg-amber-light border-amber/20',
  };

  const iconVariants = {
    default: 'bg-secondary text-muted-foreground',
    primary: 'bg-primary/10 text-primary',
    accent: 'bg-accent/10 text-accent',
    success: 'bg-primary/10 text-primary',
    warning: 'bg-amber/10 text-amber',
  };

  return (
    <div
      className={cn(
        'rounded-xl p-4 border transition-all duration-200 hover:shadow-md',
        variants[variant],
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-muted-foreground font-medium truncate">{title}</p>
          <p className="font-display font-bold text-2xl mt-1">{value}</p>
          {trend && (
            <p className={cn(
              'text-xs font-medium mt-1',
              trend.isPositive ? 'text-primary' : 'text-destructive'
            )}>
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </p>
          )}
        </div>
        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', iconVariants[variant])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
