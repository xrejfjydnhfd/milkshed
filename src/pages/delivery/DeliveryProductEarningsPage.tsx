import React, { useState } from 'react';
import { ArrowLeft, Package, IndianRupee, TrendingUp, Calendar, Milk, ChevronsUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const DeliveryProductEarningsPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('today');

  const productEarnings = {
    today: [
      { name: 'Doodh (Milk)', icon: '🥛', deliveries: 12, earning: 180, commission: 15 },
      { name: 'Dahi (Curd)', icon: '🥣', deliveries: 8, earning: 120, commission: 15 },
      { name: 'Paneer', icon: '🧀', deliveries: 5, earning: 100, commission: 20 },
      { name: 'Ghee', icon: '🫙', deliveries: 3, earning: 90, commission: 30 },
      { name: 'Butter', icon: '🧈', deliveries: 4, earning: 60, commission: 15 },
      { name: 'Lassi', icon: '🥤', deliveries: 6, earning: 60, commission: 10 },
    ],
    week: [
      { name: 'Doodh (Milk)', icon: '🥛', deliveries: 85, earning: 1275, commission: 15 },
      { name: 'Dahi (Curd)', icon: '🥣', deliveries: 52, earning: 780, commission: 15 },
      { name: 'Paneer', icon: '🧀', deliveries: 28, earning: 560, commission: 20 },
      { name: 'Ghee', icon: '🫙', deliveries: 18, earning: 540, commission: 30 },
      { name: 'Butter', icon: '🧈', deliveries: 22, earning: 330, commission: 15 },
      { name: 'Lassi', icon: '🥤', deliveries: 35, earning: 350, commission: 10 },
    ],
    month: [
      { name: 'Doodh (Milk)', icon: '🥛', deliveries: 350, earning: 5250, commission: 15 },
      { name: 'Dahi (Curd)', icon: '🥣', deliveries: 210, earning: 3150, commission: 15 },
      { name: 'Paneer', icon: '🧀', deliveries: 120, earning: 2400, commission: 20 },
      { name: 'Ghee', icon: '🫙', deliveries: 75, earning: 2250, commission: 30 },
      { name: 'Butter', icon: '🧈', deliveries: 90, earning: 1350, commission: 15 },
      { name: 'Lassi', icon: '🥤', deliveries: 140, earning: 1400, commission: 10 },
    ],
  };

  const currentData = productEarnings[activeTab as keyof typeof productEarnings];
  const totalEarning = currentData.reduce((sum, item) => sum + item.earning, 0);
  const totalDeliveries = currentData.reduce((sum, item) => sum + item.deliveries, 0);

  const getProductColor = (name: string) => {
    if (name.includes('Doodh') || name.includes('Milk')) return 'bg-blue-100 text-blue-700';
    if (name.includes('Dahi') || name.includes('Curd')) return 'bg-purple-100 text-purple-700';
    if (name.includes('Paneer')) return 'bg-yellow-100 text-yellow-700';
    if (name.includes('Ghee')) return 'bg-amber-100 text-amber-700';
    if (name.includes('Butter')) return 'bg-orange-100 text-orange-700';
    return 'bg-green-100 text-green-700';
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-xl">Product-wise Earnings</h1>
      </div>

      {/* Summary Card */}
      <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Total Earnings</p>
              <p className="text-3xl font-bold">₹{totalEarning.toLocaleString()}</p>
              <p className="text-sm text-white/80 mt-1">{totalDeliveries} deliveries</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <IndianRupee className="w-8 h-8" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Period Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="week">This Week</TabsTrigger>
          <TabsTrigger value="month">This Month</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-3">
          {/* Product List */}
          {currentData
            .sort((a, b) => b.earning - a.earning)
            .map((product, index) => (
              <Card key={product.name}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${getProductColor(product.name)}`}>
                        {product.icon}
                      </div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Package className="w-3 h-3" />
                          <span>{product.deliveries} deliveries</span>
                          <span>•</span>
                          <span>₹{product.commission}/delivery</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">₹{product.earning}</p>
                      {index === 0 && (
                        <Badge className="bg-yellow-100 text-yellow-700 text-xs">
                          <ChevronsUp className="w-3 h-3 mr-1" />
                          Top Earner
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>
      </Tabs>

      {/* Commission Info */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <TrendingUp className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-800">Commission Structure</p>
              <p className="text-xs text-blue-700 mt-1">
                Your commission varies by product type. Higher value items like Ghee (₹30/delivery) earn more than basic items like Milk (₹15/delivery).
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeliveryProductEarningsPage;
