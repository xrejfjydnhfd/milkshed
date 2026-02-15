import React from 'react';
import { cn } from '@/lib/utils';
import { Clock, MapPin, Phone, ChevronRight } from 'lucide-react';
import { Badge } from './badge';
import { Button } from './button';

interface OrderCardProps {
  id: string;
  customerName?: string;
  sellerName?: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
  address?: string;
  time?: string;
  onViewDetails?: () => void;
  onAction?: () => void;
  actionLabel?: string;
  showContact?: boolean;
}

const OrderCard: React.FC<OrderCardProps> = ({
  id,
  customerName,
  sellerName,
  items,
  total,
  status,
  address,
  time,
  onViewDetails,
  onAction,
  actionLabel,
  showContact,
}) => {
  const statusConfig = {
    pending: { label: 'Pending', variant: 'warning' as const, color: 'bg-amber/10 text-amber border-amber/30' },
    confirmed: { label: 'Confirmed', variant: 'default' as const, color: 'bg-sky-light text-sky border-sky/30' },
    preparing: { label: 'Preparing', variant: 'default' as const, color: 'bg-sky-light text-sky border-sky/30' },
    'out-for-delivery': { label: 'Out for Delivery', variant: 'default' as const, color: 'bg-primary/10 text-primary border-primary/30' },
    delivered: { label: 'Delivered', variant: 'success' as const, color: 'bg-dairy-green-light text-primary border-primary/30' },
    cancelled: { label: 'Cancelled', variant: 'destructive' as const, color: 'bg-destructive/10 text-destructive border-destructive/30' },
  };

  const config = statusConfig[status];

  return (
    <div className="bg-card rounded-xl border border-border p-4 hover:shadow-md transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-mono text-xs text-muted-foreground">{id}</p>
          {customerName && <p className="font-semibold text-sm mt-0.5">{customerName}</p>}
          {sellerName && <p className="text-sm text-muted-foreground">{sellerName}</p>}
        </div>
        <Badge className={cn('text-xs', config.color)}>
          {config.label}
        </Badge>
      </div>

      {/* Items */}
      <div className="space-y-1 mb-3">
        {items.slice(0, 2).map((item, index) => (
          <div key={index} className="flex justify-between text-sm">
            <span className="text-muted-foreground">{item.quantity}x {item.name}</span>
            <span className="font-medium">₹{item.price * item.quantity}</span>
          </div>
        ))}
        {items.length > 2 && (
          <p className="text-xs text-muted-foreground">+{items.length - 2} more items</p>
        )}
      </div>

      {/* Address & Time */}
      {(address || time) && (
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-3">
          {time && (
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {time}
            </span>
          )}
          {address && (
            <span className="flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              {address}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <p className="font-display font-bold text-lg">₹{total}</p>
        <div className="flex items-center gap-2">
          {showContact && (
            <Button size="sm" variant="outline" className="h-8">
              <Phone className="w-3.5 h-3.5" />
            </Button>
          )}
          {onAction && actionLabel && (
            <Button size="sm" variant="default" className="h-8" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {onViewDetails && (
            <Button size="sm" variant="ghost" className="h-8" onClick={onViewDetails}>
              Details <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
