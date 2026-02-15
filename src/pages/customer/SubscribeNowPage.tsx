import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock, Smartphone, Banknote, CalendarDays, Wallet, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { getSellerById, getProductsBySeller } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useFirebaseAuth } from '@/hooks/useFirebaseAuth';
import { cn } from '@/lib/utils';

const SubscribeNowPage: React.FC = () => {
  const navigate = useNavigate();
  const { sellerId } = useParams<{ sellerId: string }>();
  const { user } = useFirebaseAuth();
  const seller = getSellerById(sellerId || 'sel_1');
  const products = getProductsBySeller(sellerId || 'sel_1');

  const [step, setStep] = useState<'product' | 'plan' | 'address' | 'payment' | 'processing' | 'success'>('product');
  const [selectedProduct, setSelectedProduct] = useState(products[0]?.id || '');
  const [selectedPlan, setSelectedPlan] = useState('3');
  const [selectedTime, setSelectedTime] = useState('06:00 - 07:00');
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'phonepe' | 'wallet' | 'cod'>('phonepe');
  const [loading, setLoading] = useState(false);
  const [subscriptionId, setSubscriptionId] = useState<string | null>(null);
  const [walletBalance] = useState(1250);

  // Address
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    houseNo: '',
    street: '',
    landmark: '',
    city: '',
    pincode: '',
  });

  const plans = [
    { months: 1, discount: 0, label: '1 Month' },
    { months: 2, discount: 5, label: '2 Months' },
    { months: 3, discount: 10, label: '3 Months' },
    { months: 6, discount: 15, label: '6 Months' },
    { months: 12, discount: 20, label: '12 Months' },
  ];

  const timeSlots = [
    '05:00 - 06:00',
    '06:00 - 07:00',
    '07:00 - 08:00',
    '08:00 - 09:00',
  ];

  const selectedProductData = products.find(p => p.id === selectedProduct);
  const selectedPlanData = plans.find(p => p.months.toString() === selectedPlan);
  const dailyPrice = (selectedProductData?.price || 0) * quantity;
  const monthlyPrice = dailyPrice * 30;
  const totalPrice = monthlyPrice * (selectedPlanData?.months || 1);
  const discount = totalPrice * ((selectedPlanData?.discount || 0) / 100);
  const finalPrice = totalPrice - discount;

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
• Product: ${selectedProductData?.name}
• Quantity: ${quantity}L/day
• Time Slot: ${selectedTime}
• Duration: ${selectedPlanData?.label}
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

  const handlePhonePayPayment = () => {
    const upiUrl = `upi://pay?pa=${UPI_ID}&pn=DoodhWala&am=${finalPrice}&cu=INR&tn=Subscription-${Date.now()}`;
    window.location.href = upiUrl;
    setStep('processing');
    
    setTimeout(() => {
      handleSubscriptionSuccess('online');
    }, 3000);
  };

  const handleWalletPayment = () => {
    if (walletBalance < finalPrice) {
      toast({
        title: 'Insufficient Balance',
        description: `Wallet balance is ₹${walletBalance}. Please add money.`,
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

    try {
      if (user) {
        const startDate = new Date(Date.now() + 86400000).toISOString().split('T')[0];
        
        await supabase.from('subscriptions').insert({
          customer_id: user.uid,
          product_name: selectedProductData?.name || '',
          product_id: selectedProductData?.id,
          seller_id: seller?.id,
          quantity: quantity,
          frequency: 'daily',
          time_slot: selectedTime,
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
      description: `Daily delivery starts tomorrow at ${selectedTime}`,
    });

    sendWhatsAppNotification(subId);
  };

  const handleSubscribe = () => {
    if (!address.fullName || !address.phone || !address.houseNo || !address.city || !address.pincode) {
      toast({
        title: 'Incomplete Address',
        description: 'Please fill all required fields',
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
        <p className="text-muted-foreground mb-2">Your daily milk delivery starts tomorrow</p>
        <p className="text-sm text-muted-foreground mb-6">
          ID: <span className="font-mono font-semibold">{subscriptionId}</span>
        </p>
        
        <div className="bg-card rounded-xl border border-border p-4 w-full max-w-sm mb-6 text-left">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Product</span>
              <span>{selectedProductData?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Quantity</span>
              <span>{quantity}L/day</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Time</span>
              <span>{selectedTime}</span>
            </div>
            <div className="flex justify-between font-semibold pt-2 border-t">
              <span>Total Paid</span>
              <span className="text-primary">₹{finalPrice.toFixed(0)}</span>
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
        <p className="text-muted-foreground mb-4">Complete payment in your UPI app</p>
        <p className="text-sm">Amount: <span className="font-bold text-primary">₹{finalPrice.toFixed(0)}</span></p>
        <p className="text-sm text-muted-foreground">UPI: {UPI_ID}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => {
            if (step === 'product') navigate(-1);
            else if (step === 'plan') setStep('product');
            else if (step === 'address') setStep('plan');
            else if (step === 'payment') setStep('address');
          }}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="font-display font-bold text-2xl">Subscribe Now</h1>
          <p className="text-sm text-muted-foreground">{seller?.name || 'Fresh Farm Dairy'}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2">
        <div className={`flex-1 h-1.5 rounded-full ${['product', 'plan', 'address', 'payment'].includes(step) ? 'bg-primary' : 'bg-secondary'}`} />
        <div className={`flex-1 h-1.5 rounded-full ${['plan', 'address', 'payment'].includes(step) ? 'bg-primary' : 'bg-secondary'}`} />
        <div className={`flex-1 h-1.5 rounded-full ${['address', 'payment'].includes(step) ? 'bg-primary' : 'bg-secondary'}`} />
        <div className={`flex-1 h-1.5 rounded-full ${step === 'payment' ? 'bg-primary' : 'bg-secondary'}`} />
      </div>

      {/* Step 1: Product Selection */}
      {step === 'product' && (
        <>
          <div className="space-y-3">
            <h3 className="font-semibold">Select Product</h3>
            <RadioGroup value={selectedProduct} onValueChange={setSelectedProduct} className="space-y-3">
              {products.slice(0, 5).map((product) => (
                <div
                  key={product.id}
                  className={cn(
                    'flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all',
                    selectedProduct === product.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                  )}
                  onClick={() => setSelectedProduct(product.id)}
                >
                  <RadioGroupItem value={product.id} id={product.id} />
                  <div className="w-12 h-12 rounded-xl bg-dairy-green-light flex items-center justify-center">
                    <span className="text-2xl">🥛</span>
                  </div>
                  <div className="flex-1">
                    <Label htmlFor={product.id} className="font-medium cursor-pointer">{product.name}</Label>
                    <p className="text-sm text-muted-foreground">{product.description}</p>
                  </div>
                  <span className="font-bold text-primary">₹{product.price}/{product.unit}</span>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Daily Quantity</h3>
            <div className="flex items-center justify-center gap-4 bg-card rounded-xl p-4 border">
              <Button size="icon" variant="outline" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus className="w-4 h-4" />
              </Button>
              <span className="font-display font-bold text-3xl w-16 text-center">{quantity}L</span>
              <Button size="icon" variant="outline" onClick={() => setQuantity(quantity + 1)}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <Button className="w-full" size="lg" onClick={() => setStep('plan')}>
            Continue
          </Button>
        </>
      )}

      {/* Step 2: Plan Selection */}
      {step === 'plan' && (
        <>
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              Select Duration
            </h3>
            <RadioGroup value={selectedPlan} onValueChange={setSelectedPlan} className="grid grid-cols-2 gap-3">
              {plans.map((plan) => (
                <div
                  key={plan.months}
                  className={cn(
                    'p-4 rounded-xl border cursor-pointer transition-all text-center',
                    selectedPlan === plan.months.toString() ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                  )}
                  onClick={() => setSelectedPlan(plan.months.toString())}
                >
                  <RadioGroupItem value={plan.months.toString()} className="sr-only" />
                  <p className="font-bold text-lg">{plan.label}</p>
                  {plan.discount > 0 && (
                    <span className="text-xs text-primary font-medium">Save {plan.discount}%</span>
                  )}
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Preferred Time Slot
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {timeSlots.map((slot) => (
                <Button
                  key={slot}
                  variant={selectedTime === slot ? 'default' : 'outline'}
                  onClick={() => setSelectedTime(slot)}
                >
                  {slot}
                </Button>
              ))}
            </div>
          </div>

          {/* Price Summary */}
          <div className="bg-card rounded-xl border p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Daily ({quantity}L × ₹{selectedProductData?.price})</span>
              <span>₹{dailyPrice}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Monthly (30 days)</span>
              <span>₹{monthlyPrice}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total ({selectedPlanData?.months} months)</span>
              <span>₹{totalPrice}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm text-primary">
                <span>Discount ({selectedPlanData?.discount}%)</span>
                <span>-₹{discount.toFixed(0)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold pt-2 border-t">
              <span>Final Amount</span>
              <span className="text-primary">₹{finalPrice.toFixed(0)}</span>
            </div>
          </div>

          <Button className="w-full" size="lg" onClick={() => setStep('address')}>
            Continue
          </Button>
        </>
      )}

      {/* Step 3: Address */}
      {step === 'address' && (
        <>
          <div className="space-y-4">
            <h3 className="font-semibold">Delivery Address</h3>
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
                placeholder="Landmark"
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

          <Button className="w-full" size="lg" onClick={() => setStep('payment')}>
            Continue to Payment
          </Button>
        </>
      )}

      {/* Step 4: Payment */}
      {step === 'payment' && (
        <>
          <div className="space-y-3">
            <h3 className="font-semibold">Select Payment Method</h3>
            <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as 'phonepe' | 'wallet' | 'cod')} className="space-y-3">
              <div
                className={cn(
                  'flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all',
                  paymentMethod === 'phonepe' ? 'border-primary bg-primary/5' : 'border-border'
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

              <div
                className={cn(
                  'flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all',
                  paymentMethod === 'wallet' ? 'border-primary bg-primary/5' : 'border-border'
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
              </div>

              <div
                className={cn(
                  'flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all',
                  paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-border'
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
          <div className="bg-card rounded-xl border p-4 space-y-2">
            <div className="flex items-center gap-3 pb-3 border-b">
              <div className="w-12 h-12 rounded-xl bg-dairy-green-light flex items-center justify-center">
                <span className="text-2xl">🥛</span>
              </div>
              <div>
                <p className="font-semibold">{selectedProductData?.name}</p>
                <p className="text-sm text-muted-foreground">{quantity}L/day • {selectedTime}</p>
              </div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Duration</span>
              <span>{selectedPlanData?.label}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              <span className="truncate max-w-[180px]">{getFullAddress()}</span>
            </div>
            <div className="flex justify-between font-bold pt-2 border-t">
              <span>Total</span>
              <span className="text-primary">₹{finalPrice.toFixed(0)}</span>
            </div>
          </div>

          <Button className="w-full" size="lg" onClick={handleSubscribe} disabled={loading}>
            {loading ? 'Processing...' : `Subscribe & Pay ₹${finalPrice.toFixed(0)}`}
          </Button>
        </>
      )}
    </div>
  );
};

export default SubscribeNowPage;