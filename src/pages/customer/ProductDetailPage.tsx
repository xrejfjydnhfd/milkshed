import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Star, ShoppingCart, Heart, Share2, Truck, 
  Clock, Shield, ChevronRight, Minus, Plus, Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockProducts, getSellerById } from '@/lib/mock-data';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedWeight, setSelectedWeight] = useState('1 Litre');
  const [isFavorite, setIsFavorite] = useState(false);

  const product = mockProducts.find(p => p.id === productId);
  const seller = product ? getSellerById(product.sellerId) : null;

  if (!product || !seller) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Product not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate(-1)}>
          Go Back
        </Button>
      </div>
    );
  }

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

  const weightOptions = ['500 ml', '1 Litre', '2 Litres', '5 Litres'];

  const reviews = [
    { id: 1, name: 'Rahul S.', rating: 5, comment: 'Fresh and tasty! Best quality milk.', date: '2 days ago' },
    { id: 2, name: 'Priya P.', rating: 4, comment: 'Good quality, timely delivery.', date: '5 days ago' },
    { id: 3, name: 'Amit K.', rating: 5, comment: 'Highly recommended!', date: '1 week ago' },
  ];

  const ingredients = ['100% Pure Milk', 'No Preservatives', 'No Artificial Colors', 'Pasteurized'];

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast({
      title: 'Added to Cart',
      description: `${quantity}x ${product.name} added to your cart`,
    });
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate('/app/cart');
  };

  return (
    <div className="animate-fade-in pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart className={cn('w-5 h-5', isFavorite && 'fill-destructive text-destructive')} />
          </Button>
          <Button variant="ghost" size="icon">
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Product Image */}
      <div className="bg-dairy-green-light rounded-2xl h-64 flex items-center justify-center mb-6">
        <span className="text-8xl">{categoryEmojis[product.category] || '📦'}</span>
      </div>

      {/* Product Info */}
      <div className="space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="secondary" className="text-xs">
              {seller.name}
            </Badge>
            {product.inStock && (
              <Badge className="bg-primary/10 text-primary text-xs">In Stock</Badge>
            )}
          </div>
          <h1 className="font-display font-bold text-2xl">{product.name}</h1>
          <p className="text-muted-foreground mt-1">{product.description}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-amber-light px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 text-amber fill-amber" />
            <span className="font-semibold text-amber">{seller.rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">({reviews.length} reviews)</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="font-display font-bold text-3xl text-primary">₹{product.price}</span>
          <span className="text-muted-foreground text-sm">/{product.unit}</span>
        </div>

        {/* Weight Options */}
        <div>
          <p className="font-medium mb-2">Select Weight</p>
          <div className="flex flex-wrap gap-2">
            {weightOptions.map((weight) => (
              <button
                key={weight}
                onClick={() => setSelectedWeight(weight)}
                className={cn(
                  'px-4 py-2 rounded-lg border text-sm font-medium transition-all',
                  selectedWeight === weight
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card border-border hover:border-primary'
                )}
              >
                {weight}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div>
          <p className="font-medium mb-2">Quantity</p>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-secondary rounded-lg">
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="w-10 text-center font-semibold">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <span className="text-muted-foreground text-sm">
              Total: ₹{product.price * quantity}
            </span>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-card rounded-xl p-4 border border-border space-y-3">
          <div className="flex items-center gap-3">
            <Truck className="w-5 h-5 text-primary" />
            <div>
              <p className="font-medium text-sm">Free Delivery</p>
              <p className="text-xs text-muted-foreground">On orders above ₹200</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-primary" />
            <div>
              <p className="font-medium text-sm">Delivery by Tomorrow</p>
              <p className="text-xs text-muted-foreground">6:00 AM - 8:00 AM</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-primary" />
            <div>
              <p className="font-medium text-sm">Quality Assured</p>
              <p className="text-xs text-muted-foreground">100% Fresh & Hygienic</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="reviews" className="mt-6">
          <TabsList className="w-full">
            <TabsTrigger value="reviews" className="flex-1">Reviews</TabsTrigger>
            <TabsTrigger value="ingredients" className="flex-1">Ingredients</TabsTrigger>
          </TabsList>
          <TabsContent value="reviews" className="mt-4 space-y-3">
            {reviews.map((review) => (
              <div key={review.id} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{review.name}</span>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          'w-3 h-3',
                          i < review.rating ? 'text-amber fill-amber' : 'text-muted-foreground'
                        )}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{review.comment}</p>
                <p className="text-xs text-muted-foreground mt-2">{review.date}</p>
              </div>
            ))}
          </TabsContent>
          <TabsContent value="ingredients" className="mt-4">
            <div className="bg-card rounded-xl p-4 border border-border">
              <ul className="space-y-2">
                {ingredients.map((ingredient, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-sm">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 flex gap-3">
        <Button 
          variant="outline" 
          className="flex-1"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
        <Button 
          className="flex-1"
          onClick={handleBuyNow}
        >
          Buy Now
        </Button>
      </div>
    </div>
  );
};

export default ProductDetailPage;