import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, MapPin, Phone, Navigation, Camera, CheckCircle, 
  Clock, Package, User, CreditCard, MessageCircle, AlertTriangle,
  Copy, ExternalLink, PenTool
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useDeliveryOrders, DeliveryOrder } from '@/hooks/useDeliveryOrders';
import { Skeleton } from '@/components/ui/skeleton';
import SignaturePad from '@/components/delivery/SignaturePad';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const DeliveryTaskDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { orders, loading, updateOrderStatus, verifyDeliveryOTP } = useDeliveryOrders();
  
  const [order, setOrder] = useState<DeliveryOrder | null>(null);
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [showProofDialog, setShowProofDialog] = useState(false);
  const [showSignatureDialog, setShowSignatureDialog] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [otp, setOtp] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [signatureData, setSignatureData] = useState<string | null>(null);

  useEffect(() => {
    const foundOrder = orders.find(o => o.id === id);
    if (foundOrder) {
      setOrder(foundOrder);
    }
  }, [orders, id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4">
          <Skeleton className="h-8 w-48 bg-white/20" />
        </header>
        <div className="p-4 space-y-4">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Order Not Found</h2>
          <Button onClick={() => navigate('/delivery/tasks')}>Back to Tasks</Button>
        </div>
      </div>
    );
  }

  const getStatusStep = () => {
    switch (order.status) {
      case 'assigned': return 1;
      case 'picked': return 2;
      case 'delivering': return 3;
      case 'arrived': return 4;
      case 'delivered': return 5;
      default: return 1;
    }
  };

  const handleStatusUpdate = async (newStatus: DeliveryOrder['status']) => {
    setIsProcessing(true);
    const result = await updateOrderStatus(order.id, newStatus);
    setIsProcessing(false);

    if (result.success) {
      setOrder(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const handlePickup = () => handleStatusUpdate('picked');
  
  const handleOnTheWay = () => handleStatusUpdate('delivering');

  const handleArrived = () => {
    handleStatusUpdate('arrived');
    setShowOtpDialog(true);
  };

  const handleVerifyOtp = async () => {
    const isValid = await verifyDeliveryOTP(order.id, otp);
    
    if (isValid) {
      setShowOtpDialog(false);
      
      // For COD orders, show payment confirmation, otherwise show signature
      if (order.payment_mode === 'cod') {
        setShowProofDialog(true);
      } else {
        // For prepaid orders, show signature dialog
        setShowSignatureDialog(true);
      }
    } else {
      toast({ 
        title: 'Invalid OTP', 
        description: 'Please enter correct OTP', 
        variant: 'destructive' 
      });
    }
  };

  const handleSignatureSave = (signature: string) => {
    setSignatureData(signature);
    setShowSignatureDialog(false);
    handleDelivered();
  };

  const handleDelivered = async () => {
    setShowProofDialog(false);
    await handleStatusUpdate('delivered');
    toast({ 
      title: '✅ Delivery Completed!', 
      description: 'Great job! Move to next delivery.' 
    });
    setTimeout(() => navigate('/delivery/tasks'), 2000);
  };

  const handleCancelDelivery = async () => {
    await handleStatusUpdate('failed');
    setShowCancelDialog(false);
    toast({ 
      title: 'Delivery Marked as Failed', 
      description: 'Admin will reassign this order' 
    });
    navigate('/delivery/tasks');
  };

  // Helper functions
  const handleCall = () => {
    if (order.customer_phone) {
      window.open(`tel:${order.customer_phone}`, '_self');
    }
  };

  const handleWhatsApp = () => {
    if (order.customer_phone) {
      const message = `Hello! I'm your delivery partner for order #${order.order_number}. I'm on my way!`;
      window.open(`https://wa.me/91${order.customer_phone}?text=${encodeURIComponent(message)}`, '_blank');
    }
  };

  const handleNavigate = () => {
    const address = encodeURIComponent(order.delivery_address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied!', description: 'Copied to clipboard' });
  };

  // Payment badge
  const getPaymentBadge = () => {
    if (order.payment_mode === 'cod') {
      return (
        <Badge className="bg-orange-500 text-white text-base px-4 py-1">
          🟡 COD - Collect ₹{order.total_amount}
        </Badge>
      );
    }
    
    if (order.payment_status === 'paid') {
      return (
        <Badge className="bg-green-500 text-white text-base px-4 py-1">
          ✅ PAID ONLINE
        </Badge>
      );
    }
    
    return (
      <Badge className="bg-red-500 text-white text-base px-4 py-1">
        ❌ PAYMENT PENDING
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="text-white hover:bg-white/20">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-bold">Order #{order.order_number}</h1>
            <p className="text-sm text-white/80">{order.time_slot || 'No slot specified'}</p>
          </div>
          {getPaymentBadge()}
        </div>
      </header>

      <div className="p-4 space-y-4 pb-32">
        {/* Progress Steps */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              {['Pickup', 'On Way', 'Arrived', 'Verify', 'Done'].map((step, index) => (
                <div key={step} className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    index + 1 <= getStatusStep() 
                      ? 'bg-orange-500 text-white' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {index + 1 <= getStatusStep() ? <CheckCircle className="w-4 h-4" /> : index + 1}
                  </div>
                  <span className={`text-xs mt-1 ${index + 1 <= getStatusStep() ? 'text-orange-500 font-medium' : 'text-muted-foreground'}`}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer Details Card - FULL DETAILS */}
        <Card className="border-orange-200 bg-orange-50/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <User className="w-4 h-4 text-orange-500" />
              Customer Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Customer Name */}
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg">{order.customer_name}</h3>
              {order.is_subscription && (
                <Badge className="bg-purple-100 text-purple-700">📅 Subscription</Badge>
              )}
            </div>

            {/* Phone Numbers */}
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-white rounded-lg p-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-green-600" />
                  <span className="font-medium">{order.customer_phone || 'No phone'}</span>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" onClick={() => copyToClipboard(order.customer_phone || '')}>
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-green-600" onClick={handleCall}>
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-green-600" onClick={handleWhatsApp}>
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {order.customer_alternate_phone && (
                <div className="flex items-center justify-between bg-white rounded-lg p-2">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-blue-600" />
                    <span>{order.customer_alternate_phone} (Alternate)</span>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => window.open(`tel:${order.customer_alternate_phone}`, '_self')}>
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>

            {/* Full Address Details */}
            <div className="bg-white rounded-lg p-3 space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-medium">{order.delivery_address}</p>
                </div>
              </div>

              {order.address_details && (
                <div className="text-sm text-muted-foreground space-y-1 pl-6">
                  {order.address_details.house_flat && (
                    <p>🏠 House/Flat: <span className="text-foreground">{order.address_details.house_flat}</span></p>
                  )}
                  {order.address_details.street_locality && (
                    <p>🛣️ Street: <span className="text-foreground">{order.address_details.street_locality}</span></p>
                  )}
                  {order.address_details.landmark && (
                    <p>📍 Landmark: <span className="text-foreground">{order.address_details.landmark}</span></p>
                  )}
                  {order.address_details.area_zone && (
                    <p>🏘️ Area: <span className="text-foreground">{order.address_details.area_zone}</span></p>
                  )}
                  {order.address_details.pincode && (
                    <p>📮 Pincode: <span className="text-foreground">{order.address_details.pincode}</span></p>
                  )}
                </div>
              )}

              <Button 
                className="w-full mt-2 bg-blue-500 hover:bg-blue-600" 
                onClick={handleNavigate}
              >
                <Navigation className="w-4 h-4 mr-2" />
                Open in Google Maps
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Delivery Notes */}
            {order.delivery_notes && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm font-medium text-yellow-800">📝 Delivery Instructions:</p>
                <p className="text-sm text-yellow-700 mt-1">{order.delivery_notes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Seller Info (for pickup) */}
        {order.status === 'assigned' && (
          <Card className="border-blue-200 bg-blue-50/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Package className="w-4 h-4 text-blue-500" />
                Pickup Location
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <h3 className="font-semibold">{order.seller_name || 'Fresh Dairy'}</h3>
              <p className="text-sm text-muted-foreground">{order.seller_address || 'Seller address'}</p>
              {order.seller_phone && (
                <p className="text-sm flex items-center gap-2">
                  <Phone className="w-3 h-3" />
                  {order.seller_phone}
                </p>
              )}
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Phone className="w-4 h-4 mr-1" />
                  Call Seller
                </Button>
                <Button size="sm" className="flex-1 bg-blue-500 hover:bg-blue-600">
                  <Navigation className="w-4 h-4 mr-1" />
                  Navigate
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Order Items */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Package className="w-4 h-4" />
              Order Items
              {order.is_subscription && (
                <Badge variant="secondary" className="ml-2">
                  {order.subscription_type || 'Daily'}
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {order.items && order.items.length > 0 ? (
                order.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div>
                      <p className="font-medium">{item.product_name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">₹{item.price * item.quantity}</p>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-sm">No items available</p>
              )}
            </div>
            <div className="border-t pt-3 mt-3 space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{order.total_amount - (order.delivery_charge || 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span className={order.delivery_charge ? '' : 'text-green-600'}>
                  {order.delivery_charge ? `₹${order.delivery_charge}` : 'FREE'}
                </span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2">
                <span>Total</span>
                <span className="text-primary">₹{order.total_amount}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Info */}
        <Card className={order.payment_mode === 'cod' ? 'border-orange-300 bg-orange-50' : 'border-green-300 bg-green-50'}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CreditCard className={`w-8 h-8 ${order.payment_mode === 'cod' ? 'text-orange-600' : 'text-green-600'}`} />
              <div className="flex-1">
                <p className={`font-semibold ${order.payment_mode === 'cod' ? 'text-orange-800' : 'text-green-800'}`}>
                  {order.payment_mode === 'cod' ? '💵 Cash on Delivery' : '✅ Paid Online'}
                </p>
                <p className={`text-2xl font-bold ${order.payment_mode === 'cod' ? 'text-orange-600' : 'text-green-600'}`}>
                  ₹{order.total_amount}
                </p>
                {order.payment_mode === 'cod' && order.status !== 'delivered' && (
                  <p className="text-sm text-orange-700 mt-1">
                    ⚠️ Collect this amount before marking as delivered
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cancel Button */}
        {!['delivered', 'cancelled', 'failed'].includes(order.status) && (
          <Button 
            variant="outline" 
            className="w-full border-red-300 text-red-600 hover:bg-red-50"
            onClick={() => setShowCancelDialog(true)}
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            Report Issue / Can't Deliver
          </Button>
        )}
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-card border-t">
        {order.status === 'assigned' && (
          <Button 
            className="w-full h-12 text-base bg-blue-500 hover:bg-blue-600" 
            onClick={handlePickup}
            disabled={isProcessing}
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            {isProcessing ? 'Processing...' : 'Confirm Pickup'}
          </Button>
        )}
        {order.status === 'picked' && (
          <Button 
            className="w-full h-12 text-base bg-orange-500 hover:bg-orange-600" 
            onClick={handleOnTheWay}
            disabled={isProcessing}
          >
            <Navigation className="w-5 h-5 mr-2" />
            {isProcessing ? 'Processing...' : 'Start Delivery'}
          </Button>
        )}
        {order.status === 'delivering' && (
          <Button 
            className="w-full h-12 text-base bg-purple-500 hover:bg-purple-600" 
            onClick={handleArrived}
            disabled={isProcessing}
          >
            <MapPin className="w-5 h-5 mr-2" />
            {isProcessing ? 'Processing...' : "I've Arrived"}
          </Button>
        )}
        {order.status === 'arrived' && (
          <Button 
            className="w-full h-12 text-base bg-green-500 hover:bg-green-600" 
            onClick={() => setShowOtpDialog(true)}
            disabled={isProcessing}
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Complete Delivery
          </Button>
        )}
        {order.status === 'delivered' && (
          <Button className="w-full h-12 text-base bg-green-500" disabled>
            <CheckCircle className="w-5 h-5 mr-2" />
            ✅ Delivered Successfully
          </Button>
        )}
      </div>

      {/* OTP Dialog */}
      <Dialog open={showOtpDialog} onOpenChange={setShowOtpDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Verify Delivery OTP</DialogTitle>
            <DialogDescription>
              Ask customer for the 4-digit OTP sent to their phone
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              type="text"
              placeholder="Enter OTP (1234)"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
              className="text-center text-2xl tracking-widest h-14"
              maxLength={4}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowOtpDialog(false)}>Cancel</Button>
            <Button onClick={handleVerifyOtp} disabled={otp.length !== 4}>Verify</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Proof of Delivery / COD Collection Dialog */}
      <Dialog open={showProofDialog} onOpenChange={setShowProofDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {order.payment_mode === 'cod' ? 'Confirm Cash Collection' : 'Proof of Delivery'}
            </DialogTitle>
            <DialogDescription>
              {order.payment_mode === 'cod' 
                ? `Confirm you have collected ₹${order.total_amount} from customer`
                : 'Take a photo of the delivered items as proof'}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {order.payment_mode === 'cod' ? (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <CreditCard className="w-12 h-12 text-green-600 mx-auto mb-3" />
                  <p className="text-3xl font-bold text-green-600">₹{order.total_amount}</p>
                  <p className="text-sm text-green-700 mt-2">Cash Collected</p>
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  After confirming, you'll need to get customer's signature
                </p>
              </div>
            ) : (
              <div className="border-2 border-dashed border-muted rounded-xl p-8 text-center">
                <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Tap to take photo</p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowProofDialog(false)}>Cancel</Button>
            <Button 
              onClick={() => {
                setShowProofDialog(false);
                setShowSignatureDialog(true);
              }} 
              className="bg-green-500 hover:bg-green-600"
            >
              {order.payment_mode === 'cod' ? 'Proceed to Signature' : 'Complete Delivery'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Customer Signature Dialog */}
      <Dialog open={showSignatureDialog} onOpenChange={setShowSignatureDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <PenTool className="w-5 h-5 text-primary" />
              Customer Signature
            </DialogTitle>
            <DialogDescription>
              Ask customer to sign below as proof of delivery
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <SignaturePad 
              onSave={handleSignatureSave}
              onClear={() => setSignatureData(null)}
              width={350}
              height={180}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Cancel/Failed Delivery Dialog */}
      <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Report Delivery Issue</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you can't complete this delivery? The order will be sent back to admin for reassignment.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Go Back</AlertDialogCancel>
            <AlertDialogAction 
              className="bg-red-500 hover:bg-red-600"
              onClick={handleCancelDelivery}
            >
              Mark as Failed
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DeliveryTaskDetailPage;
