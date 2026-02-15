import React from 'react';
import { cn } from '@/lib/utils';
import { CalendarDays, Clock, Package, ChevronRight, Play, Pause, X } from 'lucide-react';
import { Badge } from './badge';
import { Button } from './button';

interface SubscriptionCardProps {
  id: string;
  productName: string;
  sellerName?: string;
  customerName?: string;
  quantity: number;
  unit?: string;
  timeSlot: string;
  nextDelivery: string;
  status: 'pending' | 'active' | 'paused' | 'completed' | 'cancelled';
  totalAmount?: number;
  durationMonths?: number;
  onViewDetails?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onCancel?: () => void;
  variant?: 'customer' | 'seller' | 'admin';
}

const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  id,
  productName,
  sellerName,
  customerName,
  quantity,
  unit = 'L',
  timeSlot,
  nextDelivery,
  status,
  totalAmount,
  durationMonths,
  onViewDetails,
  onPause,
  onResume,
  onCancel,
  variant = 'customer',
}) => {
  const statusConfig = {
    pending: { label: 'Pending', color: 'bg-amber-light text-amber border-amber/30' },
    active: { label: 'Active', color: 'bg-dairy-green-light text-primary border-primary/30' },
    paused: { label: 'Paused', color: 'bg-sky-light text-sky border-sky/30' },
    completed: { label: 'Completed', color: 'bg-secondary text-muted-foreground border-border' },
    cancelled: { label: 'Cancelled', color: 'bg-destructive/10 text-destructive border-destructive/30' },
  };

  const config = statusConfig[status];

  return (
    <div className="bg-card rounded-xl border border-border p-4 hover:shadow-md transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-mono text-xs text-muted-foreground">{id}</p>
          <p className="font-semibold text-sm mt-0.5">{productName}</p>
          {sellerName && <p className="text-xs text-muted-foreground">{sellerName}</p>}
          {customerName && <p className="text-xs text-muted-foreground">{customerName}</p>}
        </div>
        <Badge className={cn('text-xs', config.color)}>
          {config.label}
        </Badge>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Package className="w-3.5 h-3.5" />
          <span>{quantity} {unit}/day</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          <span>{timeSlot}</span>
        </div>
        {durationMonths && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>{durationMonths} Month{durationMonths > 1 ? 's' : ''}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-primary font-medium">
          <CalendarDays className="w-3.5 h-3.5" />
          <span>Next: {nextDelivery}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        {totalAmount && (
          <p className="font-display font-bold text-lg">₹{totalAmount}</p>
        )}
        <div className="flex items-center gap-1 ml-auto">
          {status === 'active' && onPause && (
            <Button size="sm" variant="outline" className="h-7 w-7 p-0" onClick={onPause}>
              <Pause className="w-3.5 h-3.5" />
            </Button>
          )}
          {status === 'paused' && onResume && (
            <Button size="sm" variant="default" className="h-7 w-7 p-0" onClick={onResume}>
              <Play className="w-3.5 h-3.5" />
            </Button>
          )}
          {(status === 'active' || status === 'paused' || status === 'pending') && onCancel && (
            <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:text-destructive" onClick={onCancel}>
              <X className="w-3.5 h-3.5" />
            </Button>
          )}
          {onViewDetails && (
            <Button size="sm" variant="ghost" className="h-7" onClick={onViewDetails}>
              Details <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubscriptionCard;
