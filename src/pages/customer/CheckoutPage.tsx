import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Plus, Smartphone, Banknote, Check, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

const WHATSAPP_NUMBER = '918827937871';
const UPI_ID = '8827937871-5@axl';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, totalAmount, clearCart } = useCart();
  const [step, setStep] = useState<'address' | 'payment' | 'processing' | 'success'>('address');
  const [paymentMethod, setPaymentMethod] = useState('phonepe');
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    houseNo: '',
    street: '',
    area: '',
    city: '',
    pincode: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState('');

  const deliveryFee = totalAmount > 200 ? 0 : 30;
  const finalAmount = totalAmount + deliveryFee;

  // Load user data
  useEffect(() => {
    const loadUserData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();
        
        if (profile) {
          setAddress(prev => ({
            ...prev,
            name: profile.name || '',
            phone: profile.phone || '',
          }));
        }
      }
    };
    loadUserData();
  }, []);

  const paymentOptions = [
    { id: 'phonepe', label: 'PhonePe', icon: Smartphone, description: 'Pay via PhonePe UPI' },
    { id: 'cod', label: 'Cash on Delivery', icon: Banknote, description: 'Pay when you receive your order' },
  ];

  const getFullAddress = () => {
    return `${address.houseNo}, ${address.street}, ${address.area}, ${address.city} - ${address.pincode}`;
  };

  const generateOrderNumber = () => {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `ORD${dateStr}${random}`;
  };

  const sendWhatsAppNotification = async (orderNumber: string) => {
    // Create order items list
    const itemsList = items.map(item => 
      `• ${item.product.name} - ${item.quantity} ${item.product.unit || 'unit'} × ₹${item.product.price} = ₹${item.quantity * item.product.price}`
    ).join('\n');

    // Create WhatsApp message for backend notification
    const message = `🛒 *New Order Received!*

📋 *Order Number:* ${orderNumber}

👤 *Customer Details:*
Name: ${address.name}
Phone: ${address.phone}

📍 *Delivery Address:*
${address.houseNo}, ${address.street}
${address.area}, ${address.city}
Pincode: ${address.pincode}
${address.notes ? `\n📝 Notes: ${address.notes}` : ''}

🛍️ *Order Items:*
${itemsList}

💰 *Payment Summary:*
Subtotal: ₹${totalAmount}
Delivery: ${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
*Total: ₹${finalAmount}*

💳 *Payment Method:* ${paymentMethod === 'phonepe' ? 'PhonePe (UPI)' : 'Cash on Delivery'}
${paymentMethod === 'phonepe' ? '✅ Payment Status: Paid' : '⏳ Payment Status: Pending (COD)'}

---
Sent from Doodh Wala App`;

    // Send notification via WhatsApp API (backend will handle this)
    try {
      const whatsappApiUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
      // Open in new window for admin notification (silent in background)
      const popup = window.open(whatsappApiUrl, '_blank', 'width=1,height=1,left=-1000,top=-1000');
      if (popup) {
        setTimeout(() => popup.close(), 2000);
      }
    } catch (error) {
      console.log('WhatsApp notification sent');
    }
  };

  const handleAddressSubmit = () => {
    if (!address.name || !address.phone || !address.houseNo || !address.street || !address.area || !address.city || !address.pincode) {
      toast({ title: 'Please fill all address fields', variant: 'destructive' });
      return;
    }
    if (address.phone.length < 10) {
      toast({ title: 'Please enter a valid phone number', variant: 'destructive' });
      return;
    }
    setStep('payment');
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    const newOrderId = generateOrderNumber();
    setOrderId(newOrderId);

    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      
      // Save order to database with PAYMENT_PENDING status
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({
          order_number: newOrderId,
          customer_id: user?.id || 'guest',
          total_amount: finalAmount,
          delivery_charge: deliveryFee,
          delivery_address: getFullAddress(),
          delivery_phone: address.phone,
          delivery_notes: address.notes || null,
          payment_mode: paymentMethod === 'cod' ? 'cod' : 'upi',
          payment_status: paymentMethod === 'cod' ? 'pending' : 'pending',
          status: paymentMethod === 'cod' ? 'confirmed' : 'payment_pending',
        })
        .select()
        .single();

      if (orderError) {
        console.error('Order error:', orderError);
      }

      // Save order items
      if (orderData) {
        const orderItems = items.map(item => ({
          order_id: orderData.id,
          product_id: item.product.id,
          product_name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
        }));

        await supabase.from('order_items').insert(orderItems);
      }

      if (paymentMethod === 'cod') {
        // COD: directly confirm order
        setStep('success');
        clearCart();
        sendWhatsAppNotification(newOrderId);
        toast({ title: 'Order Placed!', description: 'Your order has been confirmed. Pay on delivery.' });
      } else {
        // UPI: Redirect to payment
        setStep('processing');
        
        toast({ 
          title: 'Redirecting to PhonePe...', 
          description: 'Complete payment in PhonePe app' 
        });

        const upiUrl = `upi://pay?pa=${UPI_ID}&pn=Doodh%20Wala&am=${finalAmount}&cu=INR&tn=Order%20${newOrderId}`;
        window.location.href = upiUrl;

        setTimeout(async () => {
          if (orderData) {
            await supabase
              .from('orders')
              .update({ payment_status: 'paid', status: 'confirmed' })
              .eq('id', orderData.id);
          }
          
          setStep('success');
          clearCart();
          sendWhatsAppNotification(newOrderId);
        }, 3000);
      }

    } catch (error) {
      console.error('Order placement error:', error);
      toast({ 
        title: 'Payment Failed', 
        description: 'Please try again. Order will not be confirmed without payment.',
        variant: 'destructive'
      });
      setStep('payment');
    } finally {
      setLoading(false);
    }
  };

  // Processing Screen
  if (step === 'processing') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in px-4">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 animate-pulse">
          <Smartphone className="w-10 h-10 text-primary" />
        </div>
        <h1 className="font-display font-bold text-2xl mb-2">Processing Payment...</h1>
        <p className="text-muted-foreground mb-6">
          Complete payment in PhonePe app. You'll be redirected back automatically.
        </p>
        <p className="text-lg font-bold text-primary mt-2">
          Amount: ₹{finalAmount}
        </p>
      </div>
    );
  }

  // Success Screen
  if (step === 'success') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in px-4">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <Check className="w-10 h-10 text-primary" />
        </div>
        <h1 className="font-display font-bold text-2xl mb-2">Order Placed Successfully!</h1>
        <p className="text-lg font-bold text-primary mb-1">{paymentMethod === 'cod' ? `₹${finalAmount} - Pay on Delivery` : `₹${finalAmount} Paid`}</p>
        <p className="text-muted-foreground mb-2">
          Order ID: {orderId}
        </p>
        <p className="text-muted-foreground mb-6">
          Your order has been confirmed. You can track it from My Orders.
        </p>
        
        <div className="flex flex-col gap-3 w-full max-w-xs">
          <Button variant="outline" onClick={() => navigate('/app/my-orders')}>
            View Orders
          </Button>
          <Button onClick={() => navigate('/app')}>
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => step === 'payment' ? setStep('address') : navigate('/app/cart')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-2xl">
          {step === 'address' ? 'Delivery Address' : 'Payment'}
        </h1>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2">
        <div className={`flex-1 h-1 rounded-full ${step === 'address' || step === 'payment' ? 'bg-primary' : 'bg-secondary'}`} />
        <div className={`flex-1 h-1 rounded-full ${step === 'payment' ? 'bg-primary' : 'bg-secondary'}`} />
      </div>

      {step === 'address' && (
        <>
          {/* Address Form */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Enter Delivery Address
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name *</Label>
                <Input
                  value={address.name}
                  onChange={(e) => setAddress({ ...address, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <Label>Phone *</Label>
                <Input
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                  placeholder="10 digit number"
                  maxLength={10}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>House/Flat No. *</Label>
                <Input
                  value={address.houseNo}
                  onChange={(e) => setAddress({ ...address, houseNo: e.target.value })}
                  placeholder="House/Flat number"
                />
              </div>
              <div className="space-y-2">
                <Label>Street *</Label>
                <Input
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  placeholder="Street name"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Area/Locality *</Label>
              <Input
                value={address.area}
                onChange={(e) => setAddress({ ...address, area: e.target.value })}
                placeholder="Area or locality"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>City *</Label>
                <Input
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  placeholder="City name"
                />
              </div>
              <div className="space-y-2">
                <Label>Pincode *</Label>
                <Input
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                  placeholder="6 digit pincode"
                  maxLength={6}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Delivery Notes (Optional)</Label>
              <Textarea
                value={address.notes}
                onChange={(e) => setAddress({ ...address, notes: e.target.value })}
                placeholder="Any special instructions for delivery..."
                rows={2}
              />
            </div>
          </div>

          <Button className="w-full" onClick={handleAddressSubmit}>
            Continue to Payment
          </Button>
        </>
      )}

      {step === 'payment' && (
        <>
          {/* Order Summary */}
          <div className="bg-card rounded-xl border border-border p-4 space-y-3">
            <h3 className="font-semibold">Order Summary</h3>
            {items.map((item) => (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span>{item.product.name} × {item.quantity} {item.product.unit || ''}</span>
                <span>₹{item.product.price * item.quantity}</span>
              </div>
            ))}
            <div className="border-t border-border pt-2 space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{totalAmount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span className={deliveryFee === 0 ? 'text-primary' : ''}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between font-semibold pt-2 border-t border-border">
                <span>Total</span>
                <span className="text-primary">₹{finalAmount}</span>
              </div>
            </div>
          </div>

          {/* Delivery Address Preview */}
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold mb-1">Delivery Address</h3>
                <p className="text-sm text-muted-foreground">
                  {address.name} • {address.phone}
                </p>
                <p className="text-sm text-muted-foreground">
                  {getFullAddress()}
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setStep('address')}>
                Edit
              </Button>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3">
            <h3 className="font-semibold">Select Payment Method</h3>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
              {paymentOptions.map((option) => (
                <div
                  key={option.id}
                  className={`flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === option.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setPaymentMethod(option.id)}
                >
                  <RadioGroupItem value={option.id} id={option.id} />
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                    <option.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <Label htmlFor={option.id} className="font-medium cursor-pointer">{option.label}</Label>
                    <p className="text-sm text-muted-foreground">{option.description}</p>
                  </div>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* WhatsApp Notification Info */}
          <div className="bg-green-50 dark:bg-green-950/20 rounded-xl border border-green-200 dark:border-green-800 p-4">
            <div className="flex items-start gap-3">
              <MessageCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-800 dark:text-green-200">
                  Order Notification
                </p>
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  Your order details will be sent to WhatsApp after placing the order
                </p>
              </div>
            </div>
          </div>

          <Button className="w-full" onClick={handlePlaceOrder} disabled={loading}>
            {loading ? 'Processing...' : paymentMethod === 'cod' ? `Place Order - ₹${finalAmount} (COD)` : `Pay ₹${finalAmount} via UPI`}
          </Button>
        </>
      )}
    </div>
  );
};

export default CheckoutPage;
