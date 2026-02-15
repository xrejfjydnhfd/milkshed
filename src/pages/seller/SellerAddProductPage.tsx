import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Upload, X, Image as ImageIcon, Save, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';

const SellerAddProductPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    subCategory: '',
    price: '',
    originalPrice: '',
    unit: '',
    stockQuantity: '',
    minStockAlert: '50',
    isActive: true,
    isOrganic: false,
    expiryDays: '',
    batchNumber: '',
    nutritionInfo: {
      fat: '',
      protein: '',
      calcium: '',
      calories: '',
    },
  });

  const categories = [
    { value: 'milk', label: 'Milk', subCategories: ['Full Cream', 'Toned', 'Double Toned', 'Skimmed', 'Flavoured'] },
    { value: 'curd', label: 'Curd (Dahi)', subCategories: ['Plain Curd', 'Greek Yogurt', 'Flavoured Yogurt'] },
    { value: 'paneer', label: 'Paneer', subCategories: ['Regular Paneer', 'Malai Paneer', 'Low Fat Paneer'] },
    { value: 'ghee', label: 'Ghee', subCategories: ['Cow Ghee', 'Buffalo Ghee', 'Organic Ghee'] },
    { value: 'butter', label: 'Butter', subCategories: ['Salted', 'Unsalted', 'White Butter'] },
    { value: 'cheese', label: 'Cheese', subCategories: ['Cheddar', 'Mozzarella', 'Processed Cheese', 'Cottage Cheese'] },
    { value: 'cream', label: 'Cream', subCategories: ['Fresh Cream', 'Whipping Cream'] },
    { value: 'other', label: 'Other Dairy', subCategories: ['Buttermilk', 'Lassi', 'Khoya', 'Rabdi'] },
  ];

  const selectedCategory = categories.find(c => c.value === formData.category);

  const handleImageUpload = () => {
    // Simulate image upload
    const newImage = `https://picsum.photos/200/200?random=${images.length + 1}`;
    setImages([...images, newImage]);
    toast({ title: 'Image uploaded successfully' });
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.category || !formData.price) {
      toast({ 
        title: 'Please fill required fields', 
        description: 'Name, category, and price are required',
        variant: 'destructive' 
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ 
        title: 'Product added successfully',
        description: `${formData.name} has been added to your inventory`
      });
      navigate('/seller/products');
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/seller/products')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="font-display font-bold text-2xl">Add New Product</h1>
          <p className="text-muted-foreground">Fill in the product details below</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Product Name *</Label>
                <Input 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                  placeholder="e.g., Full Cream Milk 1L"
                  className="h-12"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea 
                  value={formData.description} 
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
                  placeholder="Describe your product in detail..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category *</Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={(v) => setFormData({ ...formData, category: v, subCategory: '' })}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Sub-Category</Label>
                  <Select 
                    value={formData.subCategory} 
                    onValueChange={(v) => setFormData({ ...formData, subCategory: v })}
                    disabled={!selectedCategory}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select sub-category" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedCategory?.subCategories.map(sub => (
                        <SelectItem key={sub} value={sub.toLowerCase().replace(' ', '-')}>{sub}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Images */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Product Images</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, idx) => (
                  <div key={idx} className="relative aspect-square rounded-xl overflow-hidden bg-secondary">
                    <img src={img} alt={`Product ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    {idx === 0 && (
                      <Badge className="absolute bottom-2 left-2">Primary</Badge>
                    )}
                  </div>
                ))}
                {images.length < 5 && (
                  <button
                    type="button"
                    onClick={handleImageUpload}
                    className="aspect-square rounded-xl border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-2 hover:border-primary hover:bg-primary/5 transition-colors"
                  >
                    <Upload className="w-8 h-8 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Upload</span>
                  </button>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Upload up to 5 images. First image will be used as the primary display image.
              </p>
            </CardContent>
          </Card>

          {/* Pricing & Inventory */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Pricing & Inventory</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Selling Price (₹) *</Label>
                  <Input 
                    type="number" 
                    value={formData.price} 
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })} 
                    placeholder="0"
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Original Price (₹)</Label>
                  <Input 
                    type="number" 
                    value={formData.originalPrice} 
                    onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })} 
                    placeholder="0"
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Unit *</Label>
                  <Select 
                    value={formData.unit} 
                    onValueChange={(v) => setFormData({ ...formData, unit: v })}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="500ml">500ml</SelectItem>
                      <SelectItem value="1L">1 Litre</SelectItem>
                      <SelectItem value="2L">2 Litre</SelectItem>
                      <SelectItem value="250g">250g</SelectItem>
                      <SelectItem value="500g">500g</SelectItem>
                      <SelectItem value="1kg">1 Kg</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Stock Quantity</Label>
                  <Input 
                    type="number" 
                    value={formData.stockQuantity} 
                    onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })} 
                    placeholder="0"
                    className="h-12"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Min Stock Alert Level</Label>
                  <Input 
                    type="number" 
                    value={formData.minStockAlert} 
                    onChange={(e) => setFormData({ ...formData, minStockAlert: e.target.value })} 
                    placeholder="50"
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Batch Number</Label>
                  <Input 
                    value={formData.batchNumber} 
                    onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })} 
                    placeholder="e.g., BATCH-001"
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Expiry (Days from production)</Label>
                  <Input 
                    type="number" 
                    value={formData.expiryDays} 
                    onChange={(e) => setFormData({ ...formData, expiryDays: e.target.value })} 
                    placeholder="e.g., 2"
                    className="h-12"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Nutrition Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Nutrition Information (per 100ml/100g)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Fat (g)</Label>
                  <Input 
                    type="number" 
                    step="0.1"
                    value={formData.nutritionInfo.fat} 
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      nutritionInfo: { ...formData.nutritionInfo, fat: e.target.value }
                    })} 
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Protein (g)</Label>
                  <Input 
                    type="number" 
                    step="0.1"
                    value={formData.nutritionInfo.protein} 
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      nutritionInfo: { ...formData.nutritionInfo, protein: e.target.value }
                    })} 
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Calcium (mg)</Label>
                  <Input 
                    type="number" 
                    value={formData.nutritionInfo.calcium} 
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      nutritionInfo: { ...formData.nutritionInfo, calcium: e.target.value }
                    })} 
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Calories (kcal)</Label>
                  <Input 
                    type="number" 
                    value={formData.nutritionInfo.calories} 
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      nutritionInfo: { ...formData.nutritionInfo, calories: e.target.value }
                    })} 
                    placeholder="0"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Product Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Active</p>
                  <p className="text-sm text-muted-foreground">Product is visible to customers</p>
                </div>
                <Switch 
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Organic</p>
                  <p className="text-sm text-muted-foreground">Mark as organic product</p>
                </div>
                <Switch 
                  checked={formData.isOrganic}
                  onCheckedChange={(checked) => setFormData({ ...formData, isOrganic: checked })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Preview Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-secondary rounded-xl p-4">
                <div className="aspect-square rounded-xl bg-background flex items-center justify-center mb-3">
                  {images.length > 0 ? (
                    <img src={images[0]} alt="Preview" className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <ImageIcon className="w-12 h-12 text-muted-foreground" />
                  )}
                </div>
                <h3 className="font-semibold">{formData.name || 'Product Name'}</h3>
                <p className="text-sm text-muted-foreground">{formData.unit || 'Unit'}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="font-bold text-primary">
                    ₹{formData.price || '0'}
                  </span>
                  {formData.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ₹{formData.originalPrice}
                    </span>
                  )}
                </div>
                {formData.isOrganic && (
                  <Badge className="mt-2 bg-green-100 text-green-700">🌿 Organic</Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="space-y-3">
            <Button 
              type="submit" 
              className="w-full h-12" 
              disabled={loading}
            >
              {loading ? (
                'Adding Product...'
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Product
                </>
              )}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              className="w-full" 
              onClick={() => navigate('/seller/products')}
            >
              Cancel
            </Button>
          </div>

          {/* Help */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium">Tips for better listings</p>
                  <ul className="mt-1 list-disc list-inside text-blue-700 space-y-1">
                    <li>Add multiple high-quality images</li>
                    <li>Write detailed descriptions</li>
                    <li>Set competitive pricing</li>
                    <li>Keep stock levels updated</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
};

export default SellerAddProductPage;
