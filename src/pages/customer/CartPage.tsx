import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight, ShoppingBag, Tag, Truck, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeFromCart, clearCart, totalAmount } = useCart();
  const [couponCode, setCouponCode] = React.useState('');
  const [couponApplied, setCouponApplied] = React.useState(false);
  const [discount, setDiscount] = React.useState(0);

  const deliveryFee = totalAmount > 200 ? 0 : 30;
  const tax = Math.round(totalAmount * 0.05);
  const finalAmount = totalAmount + deliveryFee + tax - discount;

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

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'FRESH10') {
      const discountAmount = Math.round(totalAmount * 0.1);
      setDiscount(discountAmount);
      setCouponApplied(true);
      toast({
        title: 'Coupon Applied!',
        description: `You saved ₹${discountAmount}`,
      });
    } else if (couponCode) {
      toast({
        title: 'Invalid Coupon',
        description: 'Please enter a valid coupon code',
        variant: 'destructive',
      });
    }
  };

  const handleProceedToCheckout = () => {
    navigate('/app/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
        <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
          <ShoppingCart className="w-10 h-10 text-muted-foreground" />
        </div>
        <h2 className="font-display font-bold text-xl mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6 max-w-xs">
          Looks like you haven't added any products yet. Start shopping!
        </p>
        <Button asChild>
          <Link to="/app/search">
            <ShoppingBag className="w-4 h-4 mr-2" />
            Browse Products
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl">Your Cart</h1>
          <p className="text-sm text-muted-foreground">{items.length} items</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-destructive hover:text-destructive"
          onClick={clearCart}
        >
          <Trash2 className="w-4 h-4 mr-1" />
          Clear
        </Button>
      </div>

      {/* Cart Items */}
      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={item.product.id}
            className="bg-card rounded-xl p-4 border border-border animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-xl bg-dairy-green-light flex items-center justify-center shrink-0">
                <span className="text-2xl">{categoryEmojis[item.product.category] || '📦'}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-sm line-clamp-1">
                      {item.product.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">{item.product.unit}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => removeFromCart(item.product.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-display font-bold text-primary">
                    ₹{item.product.price * item.quantity}
                  </span>
                  <div className="flex items-center gap-2 bg-secondary rounded-lg">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="font-semibold w-6 text-center">{item.quantity}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Coupon Section */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-2 mb-3">
          <Tag className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Apply Coupon</h3>
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Enter coupon code"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            disabled={couponApplied}
            className="flex-1"
          />
          <Button 
            variant={couponApplied ? 'secondary' : 'default'}
            onClick={handleApplyCoupon}
            disabled={couponApplied}
          >
            {couponApplied ? 'Applied' : 'Apply'}
          </Button>
        </div>
        {couponApplied && (
          <p className="text-xs text-primary mt-2">Coupon FRESH10 applied! You saved ₹{discount}</p>
        )}
        <p className="text-xs text-muted-foreground mt-2">Try: FRESH10 for 10% off</p>
      </div>

      {/* Delivery Info */}
      <div className={cn(
        'rounded-xl p-4',
        totalAmount >= 200 ? 'bg-dairy-green-light' : 'bg-amber-light'
      )}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center">
            <Truck className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-sm">
              {totalAmount >= 200 ? 'You got FREE Delivery!' : 'Free delivery on orders above ₹200'}
            </p>
            {totalAmount < 200 && (
              <p className="text-xs text-muted-foreground">
                Add ₹{200 - totalAmount} more to get free delivery
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bill Summary */}
      <div className="bg-card rounded-xl p-4 border border-border space-y-3">
        <h3 className="font-semibold flex items-center gap-2">
          <Info className="w-4 h-4" />
          Bill Summary
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Item Total</span>
            <span>₹{totalAmount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Delivery Fee</span>
            <span className={deliveryFee === 0 ? 'text-primary font-medium' : ''}>
              {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tax (5%)</span>
            <span>₹{tax}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-primary">
              <span>Coupon Discount</span>
              <span>-₹{discount}</span>
            </div>
          )}
          <div className="border-t border-border pt-2 flex justify-between font-semibold text-base">
            <span>Total Amount</span>
            <span className="text-primary">₹{finalAmount}</span>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <Button
        variant="hero"
        size="xl"
        className="w-full"
        onClick={handleProceedToCheckout}
      >
        Proceed to Checkout
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </div>
  );
};

export default CartPage;