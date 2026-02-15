import React from 'react';
import { ArrowLeft, AlertTriangle, Package, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

const expiringProducts = [
  {
    id: '1',
    name: 'Fresh Curd',
    category: 'curd',
    batchNumber: 'BATCH001',
    expiryDate: '2024-02-06',
    daysLeft: 2,
    quantity: 50,
    unit: '500g packs',
  },
  {
    id: '2',
    name: 'Buttermilk',
    category: 'buttermilk',
    batchNumber: 'BATCH002',
    expiryDate: '2024-02-07',
    daysLeft: 3,
    quantity: 30,
    unit: 'bottles',
  },
  {
    id: '3',
    name: 'Paneer',
    category: 'paneer',
    batchNumber: 'BATCH003',
    expiryDate: '2024-02-08',
    daysLeft: 4,
    quantity: 20,
    unit: 'kg',
  },
  {
    id: '4',
    name: 'Full Cream Milk',
    category: 'milk',
    batchNumber: 'BATCH004',
    expiryDate: '2024-02-05',
    daysLeft: 1,
    quantity: 100,
    unit: 'litres',
  },
];

const categoryEmojis: Record<string, string> = {
  milk: '🥛',
  curd: '🥣',
  paneer: '🧀',
  buttermilk: '🫗',
  ghee: '🫕',
};

const SellerExpiringSoonPage: React.FC = () => {
  const navigate = useNavigate();

  const getUrgencyColor = (daysLeft: number) => {
    if (daysLeft <= 1) return 'bg-red-100 text-red-800';
    if (daysLeft <= 3) return 'bg-amber-100 text-amber-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Expiring Soon</h1>
          <p className="text-muted-foreground">{expiringProducts.length} products expiring within 7 days</p>
        </div>
      </div>

      {/* Alert Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
        <AlertTriangle className="w-6 h-6 text-amber-600" />
        <div>
          <p className="font-semibold text-amber-800">Attention Required</p>
          <p className="text-sm text-amber-700">Some products are expiring soon. Consider offering discounts or adjusting orders.</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card rounded-xl p-4 border border-red-200 text-center">
          <p className="text-2xl font-bold text-red-600">
            {expiringProducts.filter(p => p.daysLeft <= 1).length}
          </p>
          <p className="text-sm text-muted-foreground">Expiring Today</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-amber-200 text-center">
          <p className="text-2xl font-bold text-amber-600">
            {expiringProducts.filter(p => p.daysLeft > 1 && p.daysLeft <= 3).length}
          </p>
          <p className="text-sm text-muted-foreground">In 2-3 Days</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-yellow-200 text-center">
          <p className="text-2xl font-bold text-yellow-600">
            {expiringProducts.filter(p => p.daysLeft > 3).length}
          </p>
          <p className="text-sm text-muted-foreground">In 4-7 Days</p>
        </div>
      </div>

      <div className="space-y-3">
        {expiringProducts.sort((a, b) => a.daysLeft - b.daysLeft).map((product) => (
          <div
            key={product.id}
            className="bg-card rounded-xl p-4 border border-border"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
                  {categoryEmojis[product.category] || '📦'}
                </div>
                <div>
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">Batch: {product.batchNumber}</p>
                </div>
              </div>
              <Badge className={getUrgencyColor(product.daysLeft)}>
                {product.daysLeft === 1 ? 'Tomorrow' : `${product.daysLeft} days left`}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>Expires: {new Date(product.expiryDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-muted-foreground" />
                <span>{product.quantity} {product.unit}</span>
              </div>
            </div>

            <div className="flex gap-2 mt-3">
              <Button size="sm" variant="outline" className="flex-1">
                Mark as Sold
              </Button>
              <Button size="sm" className="flex-1">
                Offer Discount
              </Button>
            </div>
          </div>
        ))}
      </div>

      {expiringProducts.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No products expiring soon</p>
        </div>
      )}
    </div>
  );
};

export default SellerExpiringSoonPage;
