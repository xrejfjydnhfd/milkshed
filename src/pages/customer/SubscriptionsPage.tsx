import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Clock, Minus, Plus, Check, ChevronRight, Sparkles, Smartphone, Banknote, Wallet, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { mockSellers, mockProducts, getSellerById } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useFirebaseAuth } from '@/hooks/useFirebaseAuth';

const timeSlots = [
  '05:00 - 06:00',
  '06:00 - 07:00',
  '07:00 - 08:00',
  '08:00 - 09:00',
  '09:00 - 10:00',
];

const durationOptions = [
  { months: 1, label: '1 Month', discount: 0 },
  { months: 3, label: '3 Months', discount: 5 },
  { months: 6, label: '6 Months', discount: 10 },
  { months: 12, label: '12 Months', discount: 20 },
];

const SubscriptionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useFirebaseAuth();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 'processing' | 'success'>(1);
  const [selectedSeller, setSelectedSeller] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(timeSlots[1]);
  const [selectedDuration, setSelectedDuration] = useState(3);
  const [paymentMethod, setPaymentMethod] = useState<'phonepe' | 'wallet' | 'cod'>('phonepe');
  const [loading, setLoading] = useState(false);
  const [walletBalance] = useState(1250); // Would come from actual wallet
  const [subscriptionId, setSubscriptionId] = useState<string | null>(null);

  // Address fields
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    houseNo: '',
    street: '',
    landmark: '',
    city: '',
    pincode: '',
  });

  const seller = selectedSeller ? getSellerById(selectedSeller) : null;
  const products = selectedSeller
    ? mockProducts.filter((p) => p.sellerId === selectedSeller)
    : [];
  const product = selectedProduct
    ? mockProducts.find((p) => p.id === selectedProduct)
    : null;

  const durationInfo = durationOptions.find((d) => d.months === selectedDuration);
  const dailyPrice = product ? product.price * quantity : 0;
  const monthlyPrice = dailyPrice * 30;
  const totalPrice = monthlyPrice * selectedDuration;
  const discountAmount = (totalPrice * (durationInfo?.discount || 0)) / 100;
  const finalPrice = totalPrice - discountAmount;

  const UPI_ID = '8827937871-5@axl';
  const WHATSAPP_NUMBER = '918827937871';

  const getFullAddress = () => {
    return `${address.houseNo}, ${address.street}, ${address.landmark ? address.landmark + ', ' : ''}${address.city} - ${address.pincode}`;
  };

  const sendWhatsAppNotification = (subId: string) => {
    const message = `🥛 *NEW SUBSCRIPTION ORDER*

📋 *Subscription ID:* ${subId}

👤 *Customer Details:*
• Name: ${address.fullName}
• Phone: ${address.phone}

📍 *Delivery Address:*
${getFullAddress()}

🛒 *Subscription Details:*
• Product: ${product?.name}
• Quantity: ${quantity}L/day
• Time Slot: ${selectedTimeSlot}
• Duration: ${durationInfo?.label}
• Dairy: ${seller?.name}

💰 *Payment:*
• Total Amount: ₹${finalPrice}
• Payment Mode: ${paymentMethod === 'phonepe' ? 'PhonePe (Online)' : paymentMethod === 'wallet' ? 'Wallet' : 'Cash on Delivery'}
• Status: ${paymentMethod === 'cod' ? '🟡 COD' : '✅ PAID'}

📅 *Start Date:* ${new Date(Date.now() + 86400000).toLocaleDateString('en-IN')}

Thank you for subscribing! 🙏`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handlePhonePayPayment = async () => {
    // Create UPI payment URL
    const upiUrl = `upi://pay?pa=${UPI_ID}&pn=DoodhWala&am=${finalPrice}&cu=INR&tn=Subscription-${Date.now()}`;
    
    // Open UPI app
    window.location.href = upiUrl;
    
    // Show processing state
    setStep('processing');
    
    // Simulate payment verification (in real app, verify via backend)
    setTimeout(() => {
      handleSubscriptionSuccess('online');
    }, 3000);
  };

  const handleWalletPayment = () => {
    if (walletBalance < finalPrice) {
      toast({
        title: 'Insufficient Balance',
        description: `Your wallet balance is ₹${walletBalance}. Please add money or choose another payment method.`,
        variant: 'destructive',
      });
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      handleSubscriptionSuccess('wallet');
    }, 1500);
  };

  const handleCODSubscription = () => {
    setLoading(true);
    setTimeout(() => {
      handleSubscriptionSuccess('cod');
    }, 1000);
  };

  const handleSubscriptionSuccess = async (paymentType: 'online' | 'wallet' | 'cod') => {
    const subId = `SUB${Date.now()}`;
    setSubscriptionId(subId);
    
    // Save to Supabase
    try {
      if (user) {
        const startDate = new Date(Date.now() + 86400000).toISOString().split('T')[0];
        
        await supabase.from('subscriptions').insert({
          customer_id: user.uid,
          product_name: product?.name || '',
          product_id: product?.id,
          seller_id: seller?.id,
          quantity: quantity,
          frequency: 'daily',
          time_slot: selectedTimeSlot,
          delivery_address: getFullAddress(),
          price_per_delivery: dailyPrice,
          start_date: startDate,
          next_delivery_date: startDate,
          status: 'active',
        });
      }
    } catch (error) {
      console.error('Error saving subscription:', error);
    }
    
    setLoading(false);
    setStep('success');
    
    toast({
      title: 'Subscription Activated! 🎉',
      description: `Your daily milk delivery starts tomorrow at ${selectedTimeSlot}`,
    });
    
    // Send WhatsApp notification
    sendWhatsAppNotification(subId);
  };

  const handleSubscribe = () => {
    if (!address.fullName || !address.phone || !address.houseNo || !address.city || !address.pincode) {
      toast({
        title: 'Incomplete Address',
        description: 'Please fill all required address fields',
        variant: 'destructive',
      });
      return;
    }

    if (paymentMethod === 'phonepe') {
      handlePhonePayPayment();
    } else if (paymentMethod === 'wallet') {
      handleWalletPayment();
    } else {
      handleCODSubscription();
    }
  };

  // Success Screen
  if (step === 'success') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center animate-fade-in px-4">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6 animate-bounce">
          <Check className="w-12 h-12 text-primary" />
        </div>
        <h1 className="font-display font-bold text-2xl mb-2">Subscription Activated! 🎉</h1>
        <p className="text-muted-foreground mb-2">
          Your daily milk delivery will start from tomorrow
        </p>
        <p className="text-sm text-muted-foreground mb-6">
          Subscription ID: <span className="font-mono font-semibold">{subscriptionId}</span>
        </p>
        
        <div className="bg-card rounded-xl border border-border p-4 w-full max-w-sm mb-6">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Product</span>
              <span>{product?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Quantity</span>
              <span>{quantity}L/day</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Time Slot</span>
              <span>{selectedTimeSlot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Duration</span>
              <span>{durationInfo?.label}</span>
            </div>
            <div className="flex justify-between font-semibold pt-2 border-t border-border">
              <span>Total Paid</span>
              <span className="text-primary">₹{finalPrice}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3 w-full max-w-sm">
          <Button variant="outline" className="flex-1" onClick={() => navigate('/app/my-subscriptions')}>
            View Subscriptions
          </Button>
          <Button className="flex-1" onClick={() => navigate('/app')}>
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  // Processing Screen
  if (step === 'processing') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center animate-fade-in px-4">
        <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center mb-6 animate-pulse">
          <Smartphone className="w-10 h-10 text-purple-600" />
        </div>
        <h2 className="font-display font-bold text-xl mb-2">Processing Payment...</h2>
        <p className="text-muted-foreground mb-4">
          Complete payment in your UPI app
        </p>
        <p className="text-sm text-muted-foreground">
          Amount: <span className="font-bold text-primary">₹{finalPrice}</span>
        </p>
        <p className="text-sm text-muted-foreground">
          UPI ID: <span className="font-mono">{UPI_ID}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        {step > 1 && (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setStep((step as number - 1) as 1 | 2 | 3 | 4)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        )}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CalendarDays className="w-6 h-6 text-accent" />
            <h1 className="font-display font-bold text-2xl">Daily Subscription</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Get fresh milk delivered daily at your preferred time
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4].map((s) => (
          <React.Fragment key={s}>
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all',
                (step as number) >= s
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground'
              )}
            >
              {(step as number) > s ? <Check className="w-4 h-4" /> : s}
            </div>
            {s < 4 && (
              <div
                className={cn(
                  'flex-1 h-1 rounded-full transition-all',
                  (step as number) > s ? 'bg-primary' : 'bg-secondary'
                )}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step 1: Select Dairy */}
      {step === 1 && (
        <div className="space-y-4 animate-slide-up">
          <h2 className="font-semibold">Select a Dairy</h2>
          <div className="grid gap-3">
            {mockSellers.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setSelectedSeller(s.id);
                  setStep(2);
                }}
                className={cn(
                  'bg-card rounded-xl p-4 border text-left transition-all hover:border-primary/50',
                  selectedSeller === s.id ? 'border-primary' : 'border-border'
                )}
              >
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-dairy-green-light flex items-center justify-center shrink-0">
                    <span className="font-display font-bold text-primary text-lg">
                      {s.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{s.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {s.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      ⭐ {s.rating} • {s.totalOrders.toLocaleString()} orders
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Select Product & Quantity */}
      {step === 2 && seller && (
        <div className="space-y-6 animate-slide-up">
          <div className="bg-dairy-green-light rounded-xl p-4">
            <p className="text-sm font-medium">Selected Dairy</p>
            <p className="font-semibold">{seller.name}</p>
          </div>

          {/* Product Selection */}
          <div className="space-y-3">
            <h2 className="font-semibold">Select Milk Type</h2>
            {products.length > 0 ? (
              products.slice(0, 5).map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProduct(p.id)}
                  className={cn(
                    'w-full bg-card rounded-xl p-4 border text-left transition-all',
                    selectedProduct === p.id
                      ? 'border-primary bg-dairy-green-light'
                      : 'border-border hover:border-primary/30'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center">
                        <span className="text-2xl">🥛</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">{p.name}</h3>
                        <p className="text-sm text-muted-foreground">{p.unit}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-primary">
                        ₹{p.price}/L
                      </p>
                      {selectedProduct === p.id && (
                        <Check className="w-5 h-5 text-primary ml-auto" />
                      )}
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <p className="text-muted-foreground">No milk products available</p>
            )}
          </div>

          {/* Quantity */}
          {selectedProduct && (
            <div className="space-y-3">
              <h2 className="font-semibold">Quantity (Litres/day)</h2>
              <div className="flex items-center justify-center gap-4 bg-card rounded-xl p-4 border border-border">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="font-display font-bold text-3xl w-16 text-center">
                  {quantity}
                </span>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {selectedProduct && (
            <Button
              variant="hero"
              size="lg"
              className="w-full"
              onClick={() => setStep(3)}
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      )}

      {/* Step 3: Time Slot & Duration */}
      {step === 3 && product && (
        <div className="space-y-6 animate-slide-up">
          {/* Time Slot */}
          <div className="space-y-3">
            <h2 className="font-semibold flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Delivery Time Slot
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setSelectedTimeSlot(slot)}
                  className={cn(
                    'p-3 rounded-xl border text-sm font-medium transition-all',
                    selectedTimeSlot === slot
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card border-border hover:border-primary/30'
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div className="space-y-3">
            <h2 className="font-semibold flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-accent" />
              Subscription Duration
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {durationOptions.map((d) => (
                <button
                  key={d.months}
                  onClick={() => setSelectedDuration(d.months)}
                  className={cn(
                    'p-4 rounded-xl border text-left transition-all relative overflow-hidden',
                    selectedDuration === d.months
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card border-border hover:border-primary/30'
                  )}
                >
                  <p className="font-semibold">{d.label}</p>
                  {d.discount > 0 && (
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full mt-1',
                        selectedDuration === d.months
                          ? 'bg-primary-foreground/20 text-primary-foreground'
                          : 'bg-accent/20 text-accent'
                      )}
                    >
                      <Sparkles className="w-3 h-3" />
                      Save {d.discount}%
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-card rounded-xl p-4 border border-border space-y-3">
            <h3 className="font-semibold">Subscription Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Product</span>
                <span>{product.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quantity</span>
                <span>{quantity} Litre/day</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Daily Cost</span>
                <span>₹{dailyPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span>{durationInfo?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total</span>
                <span>₹{totalPrice}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-primary">
                  <span>Discount ({durationInfo?.discount}%)</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="border-t border-border pt-2 flex justify-between font-semibold text-base">
                <span>Final Amount</span>
                <span className="text-primary">₹{finalPrice}</span>
              </div>
            </div>
          </div>

          <Button
            variant="hero"
            size="lg"
            className="w-full"
            onClick={() => setStep(4)}
          >
            Continue to Payment
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Step 4: Address & Payment */}
      {step === 4 && product && (
        <div className="space-y-6 animate-slide-up">
          {/* Delivery Address */}
          <div className="space-y-4">
            <h2 className="font-semibold">Delivery Address</h2>
            <div className="grid gap-3">
              <Input
                placeholder="Full Name *"
                value={address.fullName}
                onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
              />
              <Input
                placeholder="Mobile Number *"
                type="tel"
                value={address.phone}
                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="House/Flat No *"
                  value={address.houseNo}
                  onChange={(e) => setAddress({ ...address, houseNo: e.target.value })}
                />
                <Input
                  placeholder="Street/Locality"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                />
              </div>
              <Input
                placeholder="Landmark (Optional)"
                value={address.landmark}
                onChange={(e) => setAddress({ ...address, landmark: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="City *"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                />
                <Input
                  placeholder="Pincode *"
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-3">
            <h2 className="font-semibold">Payment Method</h2>
            <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as 'phonepe' | 'wallet' | 'cod')} className="space-y-3">
              {/* PhonePe */}
              <div
                className={cn(
                  'flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all',
                  paymentMethod === 'phonepe' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                )}
                onClick={() => setPaymentMethod('phonepe')}
              >
                <RadioGroupItem value="phonepe" id="phonepe" />
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <Label htmlFor="phonepe" className="font-medium cursor-pointer">PhonePe</Label>
                  <p className="text-sm text-muted-foreground">Pay via PhonePe UPI</p>
                </div>
              </div>

              {/* Wallet */}
              <div
                className={cn(
                  'flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all',
                  paymentMethod === 'wallet' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                )}
                onClick={() => setPaymentMethod('wallet')}
              >
                <RadioGroupItem value="wallet" id="wallet" />
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <Label htmlFor="wallet" className="font-medium cursor-pointer">Wallet</Label>
                  <p className="text-sm text-muted-foreground">
                    Balance: <span className={walletBalance >= finalPrice ? 'text-green-600' : 'text-red-600'}>₹{walletBalance}</span>
                  </p>
                </div>
                {walletBalance < finalPrice && (
                  <span className="text-xs text-red-600 font-medium">Insufficient</span>
                )}
              </div>

              {/* COD */}
              <div
                className={cn(
                  'flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all',
                  paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                )}
                onClick={() => setPaymentMethod('cod')}
              >
                <RadioGroupItem value="cod" id="cod" />
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <Banknote className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <Label htmlFor="cod" className="font-medium cursor-pointer">Cash on Delivery</Label>
                  <p className="text-sm text-muted-foreground">Pay monthly in cash</p>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Final Summary */}
          <div className="bg-card rounded-xl p-4 border border-border space-y-3">
            <div className="flex items-center gap-3 pb-3 border-b border-border">
              <div className="w-12 h-12 rounded-xl bg-dairy-green-light flex items-center justify-center">
                <span className="text-2xl">🥛</span>
              </div>
              <div>
                <p className="font-semibold">{product.name}</p>
                <p className="text-sm text-muted-foreground">{quantity}L/day • {selectedTimeSlot}</p>
              </div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Dairy</span>
              <span>{seller?.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Duration</span>
              <span>{durationInfo?.label}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-sm text-primary">
                <span>Discount</span>
                <span>-₹{discountAmount}</span>
              </div>
            )}
            <div className="flex justify-between font-bold pt-2 border-t border-border">
              <span>Total Amount</span>
              <span className="text-primary">₹{finalPrice}</span>
            </div>
          </div>

          <Button
            variant="accent"
            size="xl"
            className="w-full"
            onClick={handleSubscribe}
            disabled={loading}
          >
            {loading ? 'Processing...' : `Subscribe & Pay ₹${finalPrice}`}
          </Button>
        </div>
      )}
    </div>
  );
};

export default SubscriptionsPage;