import React, { useState } from 'react';
import { ArrowLeft, Search, Truck, Phone, MapPin, Package, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders, mockDeliveryBoys, getUserById, getProductById } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

const SellerAssignDeliveryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  
  const confirmedOrders = mockOrders.filter((o) => o.status === 'confirmed');
  const availableDeliveryBoys = mockDeliveryBoys.filter((d) => d.isAvailable);

  const filteredOrders = confirmedOrders.filter((order) => {
    const customer = getUserById(order.userId);
    return customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleAssign = (orderId: string, deliveryBoyId: string) => {
    setAssignments((prev) => ({ ...prev, [orderId]: deliveryBoyId }));
  };

  const handleConfirmAssignment = () => {
    const assignedCount = Object.keys(assignments).length;
    toast({
      title: 'Deliveries Assigned',
      description: `${assignedCount} orders have been assigned to delivery partners.`,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Assign Delivery</h1>
          <p className="text-muted-foreground">{confirmedOrders.length} orders to assign</p>
        </div>
      </div>

      {/* Delivery Boys Status */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">Available Delivery Partners</h3>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {mockDeliveryBoys.map((db) => (
            <div
              key={db.id}
              className={`flex-shrink-0 p-3 rounded-xl border ${
                db.isAvailable ? 'border-primary bg-primary/5' : 'border-border bg-muted/50'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">{db.name}</p>
                  <Badge
                    variant="outline"
                    className={db.isAvailable ? 'text-green-600 border-green-600' : 'text-amber-600 border-amber-600'}
                  >
                    {db.isAvailable ? 'Available' : 'Busy'}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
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
            <div key={order.id} className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold">Order #{order.id.slice(-6)}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <User className="w-3 h-3" />
                    <span>{customer?.name}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{customer?.address?.substring(0, 30)}...</span>
                  </div>
                </div>
                <p className="font-bold text-primary">₹{order.totalAmount}</p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-border">
                <Select
                  value={assignments[order.id] || ''}
                  onValueChange={(v) => handleAssign(order.id, v)}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select delivery partner" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableDeliveryBoys.map((db) => (
                      <SelectItem key={db.id} value={db.id}>
                        {db.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {assignments[order.id] && (
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => {
                      const db = mockDeliveryBoys.find((d) => d.id === assignments[order.id]);
                      if (db) window.location.href = `tel:${db.phone}`;
                    }}
                  >
                    <Phone className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-8 text-center">
          <Package className="w-12 h-12 mx-auto mb-3 text-primary" />
          <p className="font-semibold text-primary">No Orders to Assign</p>
          <p className="text-sm text-muted-foreground">All orders have been assigned</p>
        </div>
      )}

      {Object.keys(assignments).length > 0 && (
        <div className="fixed bottom-20 left-0 right-0 p-4 bg-background border-t border-border">
          <Button className="w-full" size="lg" onClick={handleConfirmAssignment}>
            <Truck className="w-5 h-5 mr-2" />
            Confirm {Object.keys(assignments).length} Assignments
          </Button>
        </div>
      )}
    </div>
  );
};

export default SellerAssignDeliveryPage;
