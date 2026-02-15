import React from 'react';
import { ArrowLeft, Package, AlertTriangle, XCircle, CheckCircle, TrendingUp, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { mockProducts } from '@/lib/mock-data';

const SellerInventoryOverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const products = mockProducts.filter(p => p.sellerId === 'sel_1');

  const inStock = products.filter(p => p.inStock && p.stockQuantity >= 50);
  const lowStock = products.filter(p => p.inStock && p.stockQuantity < 50 && p.stockQuantity > 0);
  const outOfStock = products.filter(p => !p.inStock || p.stockQuantity === 0);
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stockQuantity), 0);

  const stats = [
    { label: 'Total Products', value: products.length, icon: Package, color: 'primary', route: '/seller/products/total' },
    { label: 'In Stock', value: inStock.length, icon: CheckCircle, color: 'green', route: '/seller/products/in-stock' },
    { label: 'Low Stock', value: lowStock.length, icon: AlertTriangle, color: 'amber', route: '/seller/products/low-stock' },
    { label: 'Out of Stock', value: outOfStock.length, icon: XCircle, color: 'red', route: '/seller/products/out-of-stock' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Inventory Overview</h1>
          <p className="text-muted-foreground">Manage your stock efficiently</p>
        </div>
      </div>

      {/* Inventory Value Card */}
      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5" />
          <span className="text-sm opacity-90">Total Inventory Value</span>
        </div>
        <p className="text-4xl font-bold">₹{totalValue.toLocaleString()}</p>
        <p className="text-sm opacity-80 mt-1">{products.length} products in inventory</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <button
            key={stat.label}
            onClick={() => navigate(stat.route)}
            className={`bg-${stat.color}-50 rounded-xl p-4 text-left transition-transform hover:scale-[1.02]`}
          >
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
            </div>
            <p className={`text-2xl font-bold text-${stat.color}-700`}>{stat.value}</p>
            <p className={`text-sm text-${stat.color}-600`}>{stat.label}</p>
          </button>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h2 className="font-semibold text-lg">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="h-auto py-4 flex flex-col items-center gap-2"
            onClick={() => navigate('/seller/inventory/add-stock')}
          >
            <Package className="w-6 h-6 text-primary" />
            <span>Add Stock</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto py-4 flex flex-col items-center gap-2"
            onClick={() => navigate('/seller/products/update-stock')}
          >
            <Clock className="w-6 h-6 text-primary" />
            <span>Update Stock</span>
          </Button>
        </div>
      </div>

      {/* Low Stock Alerts */}
      {lowStock.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Low Stock Alerts
          </h2>
          <div className="space-y-2">
            {lowStock.slice(0, 3).map((product) => (
              <div key={product.id} className="bg-amber-50 rounded-lg p-3 flex items-center justify-between">
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-amber-600">Only {product.stockQuantity} left</p>
                </div>
                <Button size="sm" onClick={() => navigate('/seller/products/update-stock')}>
                  Restock
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Products */}
      <div className="space-y-3">
        <h2 className="font-semibold text-lg">All Products</h2>
        <div className="space-y-2">
          {products.map((product) => (
            <div key={product.id} className="bg-card rounded-lg p-3 border border-border flex items-center justify-between">
              <div>
                <p className="font-medium">{product.name}</p>
                <p className="text-sm text-muted-foreground">{product.unit} • ₹{product.price}</p>
              </div>
              <div className="text-right">
                <p className={`font-bold ${product.stockQuantity < 50 ? 'text-amber-600' : 'text-green-600'}`}>
                  {product.stockQuantity}
                </p>
                <p className="text-xs text-muted-foreground">in stock</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SellerInventoryOverviewPage;
