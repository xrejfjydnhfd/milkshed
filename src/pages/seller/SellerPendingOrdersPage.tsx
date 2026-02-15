import React, { useState } from 'react';
import { ArrowLeft, Search, Clock, Package, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders, getUserById, getProductById, mockDeliveryBoys } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

const SellerPendingOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [showAssignDialog, setShowAssignDialog] = useState(false);
  const [orders, setOrders] = useState(mockOrders.filter((o) => o.status === 'pending'));

  const filteredOrders = orders.filter((order) => {
    const customer = getUserById(order.userId);
    return customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleAcceptOrder = (orderId: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: 'preparing' as const } : order
    ));
    setSelectedOrder(orderId);
    setShowAssignDialog(true);
    toast({
      title: 'Order Accepted',
      description: 'Now assign a delivery partner',
    });
  };

  const handleRejectOrder = (orderId: string) => {
    setOrders(prev => prev.filter(order => order.id !== orderId));
    toast({
      title: 'Order Rejected',
      description: 'The order has been rejected',
      variant: 'destructive',
    });
  };

  const handleAssignDelivery = (deliveryBoyId: string) => {
    const deliveryBoy = mockDeliveryBoys.find(db => db.id === deliveryBoyId);
    setOrders(prev => prev.filter(order => order.id !== selectedOrder));
    setShowAssignDialog(false);
    setSelectedOrder(null);
    toast({
      title: 'Delivery Assigned',
      description: `Order assigned to ${deliveryBoy?.name}`,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Pending Orders</h1>
          <p className="text-muted-foreground">{filteredOrders.length} orders awaiting action</p>
        </div>
      </div>

      <div className="bg-amber-100 rounded-xl p-4 flex items-center gap-3">
        <Clock className="w-8 h-8 text-amber-600" />
        <div>
          <p className="font-semibold text-amber-800">Pending Approval</p>
          <p className="text-sm text-amber-700">Accept or reject these orders</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search orders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-3">
        {filteredOrders.map((order) => {
          const customer = getUserById(order.userId);
          return (
            <div key={order.id} className="bg-card rounded-xl p-4 border border-amber-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold">Order #{order.id.slice(-6)}</p>
                  <p className="text-sm text-muted-foreground">{customer?.name}</p>
                  <p className="text-xs text-muted-foreground">{customer?.phone}</p>
                </div>
                <Badge className="bg-amber-100 text-amber-800">
                  <Clock className="w-3 h-3 mr-1" />
                  Pending
                </Badge>
              </div>
              <div className="space-y-1 mb-3">
                {order.items.map((item, idx) => {
                  const product = getProductById(item.productId);
                  return (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>{product?.name} x{item.quantity}</span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div>
                  <p className="font-bold text-primary">₹{order.totalAmount}</p>
                  <p className="text-xs text-muted-foreground">{order.paymentStatus}</p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleRejectOrder(order.id)}
                  >
                    Reject
                  </Button>
                  <Button 
                    size="sm"
                    onClick={() => handleAcceptOrder(order.id)}
                  >
                    Accept Order
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center">
          <Package className="w-12 h-12 mx-auto mb-3 text-primary" />
          <p className="font-semibold text-primary">No Pending Orders</p>
          <p className="text-sm text-muted-foreground">All orders have been processed</p>
        </div>
      )}

      {/* Assign Delivery Dialog */}
      <Dialog open={showAssignDialog} onOpenChange={setShowAssignDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Delivery Partner</DialogTitle>
            <DialogDescription>
              Select a delivery partner for this order
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            {mockDeliveryBoys.map((deliveryBoy) => (
              <div 
                key={deliveryBoy.id}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors"
                onClick={() => handleAssignDelivery(deliveryBoy.id)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{deliveryBoy.name}</p>
                    <p className="text-xs text-muted-foreground">{deliveryBoy.phone}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  Available
                </Badge>
              </div>
            ))}
            {mockDeliveryBoys.length === 0 && (
              <p className="text-center text-muted-foreground py-4">
                No delivery partners available
              </p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAssignDialog(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SellerPendingOrdersPage;
