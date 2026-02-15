import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, Phone, Navigation, Clock, Package, 
  CheckCircle, XCircle, AlertCircle, CreditCard,
  MessageCircle, User, Truck, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { DeliveryOrder } from '@/hooks/useDeliveryOrders';

interface DeliveryOrderCardProps {
  order: DeliveryOrder;
  onNavigate?: () => void;
  onCall?: () => void;
  onWhatsApp?: () => void;
  showFullDetails?: boolean;
  onCardClick?: () => void;
}

const DeliveryOrderCard: React.FC<DeliveryOrderCardProps> = ({
  order,
  onNavigate,
  onCall,
  onWhatsApp,
  showFullDetails = false,
  onCardClick,
}) => {
  const navigate = useNavigate();

  // Get payment status badge with clear visual indicators
  const getPaymentBadge = () => {
    if (order.payment_mode === 'cod') {
      if (order.status === 'delivered') {
        return (
          <Badge className="bg-green-600 text-white shadow-sm">
            ✅ COD Collected
          </Badge>
        );
      }
      return (
        <Badge className="bg-orange-500 text-white shadow-md animate-pulse">
          🟡 COD - ₹{order.total_amount}
        </Badge>
      );
    }
    
    if (order.payment_status === 'paid') {
      return (
        <Badge className="bg-green-500 text-white shadow-sm">
          ✅ PAID
        </Badge>
      );
    }
    
    if (order.payment_status === 'failed') {
      return (
        <Badge className="bg-red-500 text-white shadow-sm">
          ❌ FAILED
        </Badge>
      );
    }
    
    return (
      <Badge className="bg-yellow-500 text-white shadow-sm">
        ⏳ PENDING
      </Badge>
    );
  };

  // Get status badge with icons
  const getStatusBadge = () => {
    const statusConfig: Record<string, { label: string; className: string; icon: React.ReactNode }> = {
      pending: { label: 'Pending', className: 'bg-gray-500', icon: <Clock className="w-3 h-3" /> },
      assigned: { label: 'Assigned', className: 'bg-blue-500', icon: <Truck className="w-3 h-3" /> },
      picked: { label: 'Picked Up', className: 'bg-indigo-500', icon: <Package className="w-3 h-3" /> },
      delivering: { label: 'On The Way', className: 'bg-orange-500', icon: <Navigation className="w-3 h-3" /> },
      arrived: { label: 'Arrived', className: 'bg-purple-500', icon: <MapPin className="w-3 h-3" /> },
      delivered: { label: 'Delivered', className: 'bg-green-500', icon: <CheckCircle className="w-3 h-3" /> },
      cancelled: { label: 'Cancelled', className: 'bg-red-500', icon: <XCircle className="w-3 h-3" /> },
      failed: { label: 'Failed', className: 'bg-red-600', icon: <AlertCircle className="w-3 h-3" /> },
    };

    const config = statusConfig[order.status] || { label: order.status, className: 'bg-gray-500', icon: null };
    
    return (
      <Badge className={cn('text-white flex items-center gap-1 shadow-sm', config.className)}>
        {config.icon}
        {config.label}
      </Badge>
    );
  };

  // Get card border/background color based on payment status and order status
  const getCardStyles = () => {
    if (order.status === 'cancelled' || order.status === 'failed') {
      return 'border-l-4 border-l-red-500 border-red-200 bg-red-50/50';
    }
    if (order.status === 'delivered') {
      return 'border-l-4 border-l-green-500 border-green-200 bg-green-50/50';
    }
    if (order.isNew) {
      return 'border-l-4 border-l-blue-500 border-blue-300 bg-gradient-to-r from-blue-50 to-white ring-2 ring-blue-400/30 animate-pulse';
    }
    if (order.payment_mode === 'cod' && order.payment_status !== 'paid') {
      return 'border-l-4 border-l-orange-500 border-orange-200 bg-orange-50/30';
    }
    if (order.payment_status === 'paid') {
      return 'border-l-4 border-l-green-500 border-green-200 bg-green-50/30';
    }
    if (order.payment_status === 'failed') {
      return 'border-l-4 border-l-red-500 border-red-200 bg-red-50/30';
    }
    return 'border-l-4 border-l-gray-300';
  };

  // Handle phone call
  const handleCall = () => {
    if (order.customer_phone) {
      window.open(`tel:${order.customer_phone}`, '_self');
    }
    onCall?.();
  };

  // Handle WhatsApp
  const handleWhatsApp = () => {
    if (order.customer_phone) {
      const message = `Hello! I'm your delivery partner for order #${order.order_number}. I'll be delivering your order soon.`;
      window.open(`https://wa.me/91${order.customer_phone}?text=${encodeURIComponent(message)}`, '_blank');
    }
    onWhatsApp?.();
  };

  // Handle navigate to maps
  const handleNavigate = () => {
    const address = encodeURIComponent(order.delivery_address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
    onNavigate?.();
  };

  return (
    <Card 
      className={cn('overflow-hidden transition-all hover:shadow-lg cursor-pointer', getCardStyles())}
      onClick={onCardClick}
    >
      <CardContent className="p-4">
        {/* NEW ORDER Badge */}
        {order.isNew && (
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-center py-1.5 -mx-4 -mt-4 mb-3 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span className="font-bold text-sm">🆕 NEW ORDER</span>
            <Sparkles className="w-4 h-4" />
          </div>
        )}

        {/* Header with Order Number and Badges */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">#{order.order_number}</span>
              {order.is_subscription && (
                <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                  📅 Subscription
                </Badge>
              )}
              {order.order_type === 'one-time' && (
                <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                  🛒 One-time
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {order.time_slot || 'No slot'}
              </p>
              {order.delivery_date && (
                <p className="text-xs text-muted-foreground">
                  📅 {new Date(order.delivery_date).toLocaleDateString('en-IN')}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            {getStatusBadge()}
            {getPaymentBadge()}
          </div>
        </div>

        {/* Customer Details */}
        <div className="bg-muted/50 rounded-lg p-3 mb-3">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-4 h-4 text-primary" />
            <span className="font-semibold">{order.customer_name}</span>
          </div>
          
          {/* Phone Numbers */}
          <div className="space-y-1 mb-2">
            <p className="text-sm flex items-center gap-2">
              <Phone className="w-3 h-3 text-muted-foreground" />
              {order.customer_phone || 'No phone'}
            </p>
            {order.customer_alternate_phone && (
              <p className="text-sm flex items-center gap-2">
                <Phone className="w-3 h-3 text-muted-foreground" />
                {order.customer_alternate_phone} (Alt)
              </p>
            )}
          </div>

          {/* Address Details */}
          <div className="space-y-1">
            <p className="text-sm flex items-start gap-2">
              <MapPin className="w-3 h-3 text-muted-foreground mt-1 flex-shrink-0" />
              <span className="line-clamp-2">{order.delivery_address}</span>
            </p>
            {showFullDetails && order.address_details && (
              <div className="text-xs text-muted-foreground pl-5 space-y-0.5">
                {order.address_details.house_flat && <p>🏠 {order.address_details.house_flat}</p>}
                {order.address_details.street_locality && <p>🛣️ {order.address_details.street_locality}</p>}
                {order.address_details.landmark && <p>📍 Landmark: {order.address_details.landmark}</p>}
                {order.address_details.area_zone && <p>🏘️ Area: {order.address_details.area_zone}</p>}
                {order.address_details.pincode && <p>📮 Pincode: {order.address_details.pincode}</p>}
              </div>
            )}
          </div>

          {order.delivery_notes && (
            <p className="text-xs text-muted-foreground mt-2 italic">
              📝 Note: {order.delivery_notes}
            </p>
          )}
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-lg p-3 border mb-3">
          <p className="text-xs font-semibold text-muted-foreground mb-2">ORDER ITEMS</p>
          {order.items && order.items.length > 0 ? (
            <div className="space-y-1">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span>{item.product_name} × {item.quantity}</span>
                  <span className="font-medium">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No items</p>
          )}
          
          {/* Total */}
          <div className="border-t mt-2 pt-2 flex justify-between font-bold">
            <span>Total Amount</span>
            <span className="text-primary">₹{order.total_amount}</span>
          </div>
        </div>

        {/* COD Collection Alert */}
        {order.payment_mode === 'cod' && order.status !== 'delivered' && (
          <div className="bg-orange-100 rounded-lg p-3 mb-3 flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-orange-600" />
            <div>
              <p className="font-semibold text-orange-800 text-sm">Collect Cash on Delivery</p>
              <p className="text-orange-700 font-bold">₹{order.total_amount}</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {!['delivered', 'cancelled', 'failed'].includes(order.status) && (
          <div className="flex gap-2">
            <Button 
              size="sm" 
              className="flex-1 bg-orange-500 hover:bg-orange-600"
              onClick={() => navigate(`/delivery/task/${order.id}`)}
            >
              <Package className="w-4 h-4 mr-1" />
              View Details
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              className="px-3"
              onClick={handleCall}
            >
              <Phone className="w-4 h-4" />
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              className="px-3 text-green-600 border-green-300 hover:bg-green-50"
              onClick={handleWhatsApp}
            >
              <MessageCircle className="w-4 h-4" />
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              className="px-3 text-blue-600 border-blue-300 hover:bg-blue-50"
              onClick={handleNavigate}
            >
              <Navigation className="w-4 h-4" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DeliveryOrderCard;
