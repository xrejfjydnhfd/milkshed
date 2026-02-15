import React from 'react';
import { cn } from '@/lib/utils';
import { Plus, Minus, Edit, MoreVertical } from 'lucide-react';
import { Button } from './button';
import { Badge } from './badge';

interface ProductCardProps {
  id: string;
  name: string;
  description?: string;
  price: number;
  unit: string;
  image?: string;
  category?: string;
  inStock?: boolean;
  stockQuantity?: number;
  onAdd?: () => void;
  onEdit?: () => void;
  onUpdateStock?: () => void;
  quantity?: number;
  onIncrease?: () => void;
  onDecrease?: () => void;
  variant?: 'customer' | 'seller';
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  description,
  price,
  unit,
  image,
  category,
  inStock = true,
  stockQuantity,
  onAdd,
  onEdit,
  onUpdateStock,
  quantity = 0,
  onIncrease,
  onDecrease,
  variant = 'customer',
}) => {
  const getCategoryEmoji = (cat?: string) => {
    const emojiMap: Record<string, string> = {
      'full-cream': '🥛',
      'toned': '🥛',
      'double-toned': '🥛',
      'skimmed': '🥛',
      'curd': '🥣',
      'paneer': '🧀',
      'buttermilk': '🥤',
      'ghee': '🫕',
    };
    return emojiMap[cat || ''] || '🥛';
  };

  const stockStatus = stockQuantity !== undefined 
    ? stockQuantity === 0 
      ? 'out' 
      : stockQuantity < 50 
        ? 'low' 
        : 'in'
    : inStock ? 'in' : 'out';

  const stockConfig = {
    in: { label: 'In Stock', color: 'bg-dairy-green-light text-primary border-primary/30' },
    low: { label: 'Low Stock', color: 'bg-amber-light text-amber border-amber/30' },
    out: { label: 'Out of Stock', color: 'bg-destructive/10 text-destructive border-destructive/30' },
  };

  if (variant === 'seller') {
    return (
      <div className="bg-card rounded-xl border border-border p-4 hover:shadow-md transition-all duration-200">
        <div className="flex gap-4">
          <div className="w-16 h-16 rounded-lg bg-dairy-green-light flex items-center justify-center shrink-0">
            <span className="text-2xl">{getCategoryEmoji(category)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-sm truncate">{name}</h3>
                <p className="text-xs text-muted-foreground">{unit}</p>
              </div>
              <Badge className={cn('text-xs shrink-0', stockConfig[stockStatus].color)}>
                {stockConfig[stockStatus].label}
              </Badge>
            </div>
            <div className="flex items-center justify-between mt-2">
              <div>
                <p className="font-display font-bold text-primary">₹{price}</p>
                {stockQuantity !== undefined && (
                  <p className="text-xs text-muted-foreground">Stock: {stockQuantity}</p>
                )}
              </div>
              <div className="flex items-center gap-1">
                <Button size="sm" variant="outline" className="h-7 w-7 p-0" onClick={onUpdateStock}>
                  <Plus className="w-3.5 h-3.5" />
                </Button>
                <Button size="sm" variant="outline" className="h-7 w-7 p-0" onClick={onEdit}>
                  <Edit className="w-3.5 h-3.5" />
                </Button>
                <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
                  <MoreVertical className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border p-4 hover:shadow-md transition-all duration-200">
      <div className="w-full h-24 rounded-lg bg-dairy-green-light flex items-center justify-center mb-3">
        <span className="text-3xl">{getCategoryEmoji(category)}</span>
      </div>
      <h3 className="font-semibold text-sm line-clamp-1">{name}</h3>
      <p className="text-xs text-muted-foreground mb-2">{unit}</p>
      <div className="flex items-center justify-between">
        <span className="font-display font-bold text-primary">₹{price}</span>
        {!inStock ? (
          <Badge variant="secondary" className="text-xs">Out of Stock</Badge>
        ) : quantity > 0 ? (
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="h-7 w-7 p-0" onClick={onDecrease}>
              <Minus className="w-3.5 h-3.5" />
            </Button>
            <span className="font-semibold text-sm w-5 text-center">{quantity}</span>
            <Button size="sm" variant="default" className="h-7 w-7 p-0" onClick={onIncrease}>
              <Plus className="w-3.5 h-3.5" />
            </Button>
          </div>
        ) : (
          <Button size="sm" variant="outline" className="h-7" onClick={onAdd}>
            Add
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
