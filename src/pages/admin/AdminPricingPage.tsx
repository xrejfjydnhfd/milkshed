import React, { useEffect, useState } from 'react';
import {
  IndianRupee, Save, Truck, Package, Percent, AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { deliveryFeeRules, categories } from '@/lib/product-data';
import { usePricingSettings } from '@/hooks/usePricingSettings';

const AdminPricingPage: React.FC = () => {
  const { toast } = useToast();
  const { pricing, savePricing } = usePricingSettings();
  
  // Delivery Fee Settings
  const [deliverySettings, setDeliverySettings] = useState({
    milkDahiUpTo15Kg: pricing?.delivery?.milkDahiUpTo15Kg ?? deliveryFeeRules.milkDahiUpTo15Kg,
    milkDahiAbove15Kg: pricing?.delivery?.milkDahiAbove15Kg ?? deliveryFeeRules.milkDahiAbove15Kg,
    paneerDeliveryFee: pricing?.delivery?.paneerDeliveryFee ?? deliveryFeeRules.paneerDeliveryFee,
    defaultDeliveryFee: pricing?.delivery?.defaultDeliveryFee ?? deliveryFeeRules.defaultDeliveryFee,
    freeDeliveryThreshold: pricing?.delivery?.freeDeliveryThreshold ?? deliveryFeeRules.freeDeliveryThreshold,
  });

  // Product Prices (Admin Editable)
  const [productPrices, setProductPrices] = useState({
    buffaloMilk: pricing?.products?.buffaloMilk ?? 70,
    cowMilk: pricing?.products?.cowMilk ?? 60,
    fullCreamMilk: pricing?.products?.fullCreamMilk ?? 68,
    tonedMilk: pricing?.products?.tonedMilk ?? 55,
    freshDahi: pricing?.products?.freshDahi ?? 45,
    freshPaneer200g: pricing?.products?.freshPaneer200g ?? 100,
    malaiPaneer200g: pricing?.products?.malaiPaneer200g ?? 120,
    desiGhee500g: pricing?.products?.desiGhee500g ?? 650,
    cowGhee500g: pricing?.products?.cowGhee500g ?? 750,
  });

  useEffect(() => {
    if (!pricing) return;
    setDeliverySettings({
      milkDahiUpTo15Kg: pricing.delivery.milkDahiUpTo15Kg,
      milkDahiAbove15Kg: pricing.delivery.milkDahiAbove15Kg,
      paneerDeliveryFee: pricing.delivery.paneerDeliveryFee,
      defaultDeliveryFee: pricing.delivery.defaultDeliveryFee,
      freeDeliveryThreshold: pricing.delivery.freeDeliveryThreshold,
    });
    setProductPrices((prev) => ({ ...prev, ...(pricing.products || {}) }));
  }, [pricing]);

  const handleSaveDeliverySettings = async () => {
    const next = {
      delivery: deliverySettings,
      products: productPrices,
    };
    const { error } = await savePricing(next);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
      return;
    }
    toast({ title: 'Settings Saved', description: 'Delivery fee settings updated successfully' });
  };

  const handleSaveProductPrices = async () => {
    const next = {
      delivery: deliverySettings,
      products: productPrices,
    };
    const { error } = await savePricing(next);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
      return;
    }
    toast({ title: 'Prices Updated', description: 'Product prices have been updated' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl">Pricing & Delivery Settings</h1>
        <p className="text-muted-foreground">Set product prices and delivery fees for all apps</p>
      </div>

      {/* Delivery Fee Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="w-5 h-5" />
            Delivery Fee Rules
          </CardTitle>
          <CardDescription>
            Configure delivery charges based on weight and product type
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Milk & Dahi Delivery */}
          <div className="bg-secondary/40 rounded-xl p-4 space-y-4">
            <h4 className="font-semibold flex items-center gap-2">
              🥛 Milk & Dahi Delivery
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">
                  1 - 15 kg Delivery Fee (₹)
                </label>
                <Input
                  type="number"
                  value={deliverySettings.milkDahiUpTo15Kg}
                  onChange={(e) => setDeliverySettings({
                    ...deliverySettings,
                    milkDahiUpTo15Kg: parseInt(e.target.value) || 0
                  })}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">
                  Above 15 kg Delivery Fee (₹)
                </label>
                <div className="relative mt-1">
                  <Input
                    type="number"
                    value={deliverySettings.milkDahiAbove15Kg}
                    onChange={(e) => setDeliverySettings({
                      ...deliverySettings,
                      milkDahiAbove15Kg: parseInt(e.target.value) || 0
                    })}
                  />
                  {deliverySettings.milkDahiAbove15Kg === 0 && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-primary font-medium">
                      FREE
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-3 text-sm">
              <p className="text-muted-foreground">
                ✅ 1-15 kg = ₹{deliverySettings.milkDahiUpTo15Kg} delivery fee
              </p>
              <p className="text-primary font-medium">
                ✅ Above 15 kg = {deliverySettings.milkDahiAbove15Kg === 0 ? 'FREE Delivery!' : `₹${deliverySettings.milkDahiAbove15Kg}`}
              </p>
            </div>
          </div>

          {/* Paneer Delivery */}
          <div className="bg-secondary/40 rounded-xl p-4 space-y-4">
            <h4 className="font-semibold flex items-center gap-2">
              🧀 Paneer Delivery
            </h4>
            <div>
              <label className="text-sm text-muted-foreground">
                Paneer Delivery Fee (₹)
              </label>
              <Input
                type="number"
                value={deliverySettings.paneerDeliveryFee}
                onChange={(e) => setDeliverySettings({
                  ...deliverySettings,
                  paneerDeliveryFee: parseInt(e.target.value) || 0
                })}
                className="mt-1 max-w-xs"
              />
            </div>
          </div>

          {/* Default Delivery */}
          <div className="bg-secondary/40 rounded-xl p-4 space-y-4">
            <h4 className="font-semibold flex items-center gap-2">
              📦 Other Products
            </h4>
            <div>
              <label className="text-sm text-muted-foreground">
                Default Delivery Fee (₹)
              </label>
              <Input
                type="number"
                value={deliverySettings.defaultDeliveryFee}
                onChange={(e) => setDeliverySettings({
                  ...deliverySettings,
                  defaultDeliveryFee: parseInt(e.target.value) || 0
                })}
                className="mt-1 max-w-xs"
              />
            </div>
          </div>

          <Button onClick={handleSaveDeliverySettings}>
            <Save className="w-4 h-4 mr-2" />
            Save Delivery Settings
          </Button>
        </CardContent>
      </Card>

      {/* Product Prices */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IndianRupee className="w-5 h-5" />
            Product Prices
          </CardTitle>
          <CardDescription>
            Set prices for all products. These will reflect in Customer App.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Milk Prices */}
          <div className="space-y-4">
            <h4 className="font-semibold">🥛 Milk Prices (per Litre)</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Buffalo Doodh</label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    value={productPrices.buffaloMilk}
                    onChange={(e) => setProductPrices({
                      ...productPrices,
                      buffaloMilk: parseInt(e.target.value) || 0
                    })}
                    className="pl-8"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Cow Doodh</label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    value={productPrices.cowMilk}
                    onChange={(e) => setProductPrices({
                      ...productPrices,
                      cowMilk: parseInt(e.target.value) || 0
                    })}
                    className="pl-8"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Full Cream Milk</label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    value={productPrices.fullCreamMilk}
                    onChange={(e) => setProductPrices({
                      ...productPrices,
                      fullCreamMilk: parseInt(e.target.value) || 0
                    })}
                    className="pl-8"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Toned Milk</label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    value={productPrices.tonedMilk}
                    onChange={(e) => setProductPrices({
                      ...productPrices,
                      tonedMilk: parseInt(e.target.value) || 0
                    })}
                    className="pl-8"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dahi & Paneer Prices */}
          <div className="space-y-4">
            <h4 className="font-semibold">🧀 Dahi & Paneer Prices</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Fresh Dahi (500g)</label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    value={productPrices.freshDahi}
                    onChange={(e) => setProductPrices({
                      ...productPrices,
                      freshDahi: parseInt(e.target.value) || 0
                    })}
                    className="pl-8"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Fresh Paneer (200g)</label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    value={productPrices.freshPaneer200g}
                    onChange={(e) => setProductPrices({
                      ...productPrices,
                      freshPaneer200g: parseInt(e.target.value) || 0
                    })}
                    className="pl-8"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Malai Paneer (200g)</label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    value={productPrices.malaiPaneer200g}
                    onChange={(e) => setProductPrices({
                      ...productPrices,
                      malaiPaneer200g: parseInt(e.target.value) || 0
                    })}
                    className="pl-8"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Ghee Prices */}
          <div className="space-y-4">
            <h4 className="font-semibold">🫕 Ghee Prices (500g)</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Desi Ghee</label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    value={productPrices.desiGhee500g}
                    onChange={(e) => setProductPrices({
                      ...productPrices,
                      desiGhee500g: parseInt(e.target.value) || 0
                    })}
                    className="pl-8"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Cow Ghee (A2)</label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    value={productPrices.cowGhee500g}
                    onChange={(e) => setProductPrices({
                      ...productPrices,
                      cowGhee500g: parseInt(e.target.value) || 0
                    })}
                    className="pl-8"
                  />
                </div>
              </div>
            </div>
          </div>

          <Button onClick={handleSaveProductPrices}>
            <Save className="w-4 h-4 mr-2" />
            Save All Prices
          </Button>
        </CardContent>
      </Card>

      {/* Info Box */}
       <div className="bg-secondary/40 border border-border rounded-xl p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
        <div>
          <h4 className="font-semibold">Price Changes</h4>
          <p className="text-sm text-muted-foreground">
            Price changes will reflect immediately in the Customer App. Make sure to notify
            customers about any major price updates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminPricingPage;
