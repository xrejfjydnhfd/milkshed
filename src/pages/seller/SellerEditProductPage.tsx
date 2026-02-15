import React, { useState } from 'react';
import { ArrowLeft, Save, Trash2, Upload, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate, useParams } from 'react-router-dom';
import { mockProducts } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

const SellerEditProductPage: React.FC = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  const product = mockProducts.find((p) => p.id === productId) || mockProducts[0];

  const [formData, setFormData] = useState({
    name: product?.name || '',
    category: product?.category || '',
    description: product?.description || '',
    price: product?.price || 0,
    unit: product?.unit || 'litre',
    stockQuantity: product?.stockQuantity || 0,
    minStock: 50,
    isActive: product?.inStock ?? true,
    isSubscriptionAvailable: true as boolean,
  });

  const handleSave = () => {
    toast({
      title: 'Product Updated',
      description: 'Product details have been saved successfully.',
    });
    navigate('/seller/products');
  };

  const handleDelete = () => {
    toast({
      title: 'Product Deleted',
      description: 'Product has been removed from your catalog.',
      variant: 'destructive',
    });
    navigate('/seller/products');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Edit Product</h1>
          <p className="text-muted-foreground">Update product details</p>
        </div>
      </div>

      {/* Product Image */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <Label className="text-base font-semibold mb-4 block">Product Images</Label>
        <div className="flex gap-4">
          <div className="w-24 h-24 rounded-xl bg-primary/10 flex items-center justify-center text-4xl">
            🥛
          </div>
          <Button variant="outline" className="h-24">
            <Camera className="w-5 h-5 mr-2" />
            Add Image
          </Button>
        </div>
      </div>

      {/* Basic Info */}
      <div className="bg-card rounded-xl p-6 border border-border space-y-4">
        <h2 className="font-semibold text-lg">Basic Information</h2>
        
        <div className="space-y-2">
          <Label>Product Name</Label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Category</Label>
          <Select
            value={formData.category}
            onValueChange={(v) => setFormData({ ...formData, category: v })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="full-cream">Full Cream Milk</SelectItem>
              <SelectItem value="toned">Toned Milk</SelectItem>
              <SelectItem value="double-toned">Double Toned Milk</SelectItem>
              <SelectItem value="skimmed">Skimmed Milk</SelectItem>
              <SelectItem value="curd">Curd</SelectItem>
              <SelectItem value="paneer">Paneer</SelectItem>
              <SelectItem value="buttermilk">Buttermilk</SelectItem>
              <SelectItem value="ghee">Ghee</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Description</Label>
          <Textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
          />
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-card rounded-xl p-6 border border-border space-y-4">
        <h2 className="font-semibold text-lg">Pricing & Inventory</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Price (₹)</Label>
            <Input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
            />
          </div>
          <div className="space-y-2">
            <Label>Unit</Label>
            <Select
              value={formData.unit}
              onValueChange={(v) => setFormData({ ...formData, unit: v })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="litre">Litre</SelectItem>
                <SelectItem value="kg">Kilogram</SelectItem>
                <SelectItem value="piece">Piece</SelectItem>
                <SelectItem value="pack">Pack</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Current Stock</Label>
            <Input
              type="number"
              value={formData.stockQuantity}
              onChange={(e) => setFormData({ ...formData, stockQuantity: parseInt(e.target.value) })}
            />
          </div>
          <div className="space-y-2">
            <Label>Min Stock Alert</Label>
            <Input
              type="number"
              value={formData.minStock}
              onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) })}
            />
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="bg-card rounded-xl p-6 border border-border space-y-4">
        <h2 className="font-semibold text-lg">Settings</h2>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Active</p>
            <p className="text-sm text-muted-foreground">Product is visible to customers</p>
          </div>
          <Switch
            checked={formData.isActive}
            onCheckedChange={(v) => setFormData({ ...formData, isActive: !!v })}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Subscription Available</p>
            <p className="text-sm text-muted-foreground">Customers can subscribe to this product</p>
          </div>
          <Switch
            checked={formData.isSubscriptionAvailable}
            onCheckedChange={(v) => setFormData({ ...formData, isSubscriptionAvailable: !!v })}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="destructive" className="flex-1" onClick={handleDelete}>
          <Trash2 className="w-4 h-4 mr-2" />
          Delete Product
        </Button>
        <Button className="flex-1" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default SellerEditProductPage;
