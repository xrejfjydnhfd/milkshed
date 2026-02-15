import React from 'react';
import { ArrowLeft, Package, Edit, Trash2, TrendingUp, ShoppingBag, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockProducts } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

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

const SellerViewDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  
  const product = mockProducts.find(p => p.id === productId) || mockProducts[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-display font-bold text-2xl">Product Details</h1>
            <p className="text-muted-foreground">{product.name}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <Edit className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="text-destructive">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Product Header */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="h-40 bg-primary/10 flex items-center justify-center">
          <span className="text-7xl">{categoryEmojis[product.category] || '📦'}</span>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-2xl">{product.name}</h2>
              <p className="text-muted-foreground capitalize">{product.category.replace('-', ' ')}</p>
            </div>
            <Badge className={cn(
              product.inStock ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
            )}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </Badge>
          </div>
          <p className="text-muted-foreground mb-4">{product.description}</p>
          <div className="flex items-center gap-6">
            <div>
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="font-display font-bold text-2xl text-primary">₹{product.price}</p>
              <p className="text-xs text-muted-foreground">per {product.unit}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Stock</p>
              <p className="font-display font-bold text-2xl">{product.stockQuantity}</p>
              <p className="text-xs text-muted-foreground">units available</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="font-bold text-xl">156</p>
            <p className="text-sm text-muted-foreground">Sold this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <ShoppingBag className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <p className="font-bold text-xl">₹10,608</p>
            <p className="text-sm text-muted-foreground">Revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Calendar className="w-6 h-6 text-amber-600 mx-auto mb-2" />
            <p className="font-bold text-xl">23</p>
            <p className="text-sm text-muted-foreground">Subscriptions</p>
          </CardContent>
        </Card>
      </div>

      {/* Stock History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Stock Updates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: '2024-02-03', type: 'Added', qty: 100, by: 'You' },
              { date: '2024-02-02', type: 'Sold', qty: 45, by: 'Orders' },
              { date: '2024-02-01', type: 'Added', qty: 200, by: 'You' },
              { date: '2024-01-31', type: 'Sold', qty: 78, by: 'Orders' },
            ].map((history, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                    history.type === 'Added' ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
                  )}>
                    {history.type === 'Added' ? '+' : '-'}
                  </div>
                  <div>
                    <p className="font-medium">{history.type} {history.qty} units</p>
                    <p className="text-sm text-muted-foreground">{history.by}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{history.date}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={() => navigate('/seller/products/update-stock')}>
          Update Stock
        </Button>
        <Button className="flex-1" onClick={() => navigate(`/seller/products/edit/${product.id}`)}>
          Edit Product
        </Button>
      </div>
    </div>
  );
};

export default SellerViewDetailsPage;
