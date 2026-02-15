import React, { useState } from 'react';
import { CreditCard, Plus, Trash2, CheckCircle, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';

interface PaymentMethod {
  id: string;
  type: 'card' | 'upi';
  name: string;
  details: string;
  isDefault: boolean;
}

const PaymentMethodsPage: React.FC = () => {
  const [methods, setMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'upi',
      name: 'PhonePe',
      details: 'rahul@ybl',
      isDefault: true,
    },
    {
      id: '2',
      type: 'card',
      name: 'HDFC Credit Card',
      details: '**** **** **** 4242',
      isDefault: false,
    },
  ]);

  const [showDialog, setShowDialog] = useState(false);
  const [formType, setFormType] = useState<'card' | 'upi'>('upi');
  const [formData, setFormData] = useState({
    upiId: '',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const handleAddUPI = () => {
    if (!formData.upiId) {
      toast({ title: 'Please enter UPI ID', variant: 'destructive' });
      return;
    }
    const newMethod: PaymentMethod = {
      id: Date.now().toString(),
      type: 'upi',
      name: 'UPI',
      details: formData.upiId,
      isDefault: methods.length === 0,
    };
    setMethods([...methods, newMethod]);
    toast({ title: 'UPI added successfully' });
    setShowDialog(false);
    setFormData({ upiId: '', cardNumber: '', cardName: '', expiry: '', cvv: '' });
  };

  const handleAddCard = () => {
    if (!formData.cardNumber || !formData.cardName || !formData.expiry) {
      toast({ title: 'Please fill all card details', variant: 'destructive' });
      return;
    }
    const newMethod: PaymentMethod = {
      id: Date.now().toString(),
      type: 'card',
      name: formData.cardName,
      details: '**** **** **** ' + formData.cardNumber.slice(-4),
      isDefault: methods.length === 0,
    };
    setMethods([...methods, newMethod]);
    toast({ title: 'Card added successfully' });
    setShowDialog(false);
    setFormData({ upiId: '', cardNumber: '', cardName: '', expiry: '', cvv: '' });
  };

  const handleDelete = (id: string) => {
    setMethods(methods.filter(m => m.id !== id));
    toast({ title: 'Payment method removed' });
  };

  const handleSetDefault = (id: string) => {
    setMethods(methods.map(m => ({ ...m, isDefault: m.id === id })));
    toast({ title: 'Default payment method updated' });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl">Payment Methods</h1>
          <p className="text-muted-foreground text-sm">Manage your payment options</p>
        </div>
        <Button onClick={() => setShowDialog(true)}>
          <Plus className="w-4 h-4 mr-1" />
          Add New
        </Button>
      </div>

      {/* Payment Methods List */}
      <div className="space-y-4">
        {methods.map((method, index) => (
          <div
            key={method.id}
            className="bg-card rounded-xl border border-border p-4 animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                method.type === 'upi' ? 'bg-purple-100' : 'bg-blue-100'
              }`}>
                {method.type === 'upi' ? (
                  <Smartphone className="w-6 h-6 text-purple-600" />
                ) : (
                  <CreditCard className="w-6 h-6 text-blue-600" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{method.name}</p>
                  {method.isDefault && (
                    <Badge variant="secondary" className="text-xs">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Default
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{method.details}</p>
              </div>
              <div className="flex gap-2">
                {!method.isDefault && (
                  <Button variant="outline" size="sm" onClick={() => handleSetDefault(method.id)}>
                    Set Default
                  </Button>
                )}
                <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleDelete(method.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}

        {methods.length === 0 && (
          <div className="text-center py-12">
            <CreditCard className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">No payment methods saved</p>
            <Button onClick={() => setShowDialog(true)}>
              <Plus className="w-4 h-4 mr-1" />
              Add Payment Method
            </Button>
          </div>
        )}
      </div>

      {/* Add Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Payment Method</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex gap-2">
              <Button
                variant={formType === 'upi' ? 'default' : 'outline'}
                onClick={() => setFormType('upi')}
                className="flex-1"
              >
                <Smartphone className="w-4 h-4 mr-2" />
                UPI
              </Button>
              <Button
                variant={formType === 'card' ? 'default' : 'outline'}
                onClick={() => setFormType('card')}
                className="flex-1"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Card
              </Button>
            </div>

            {formType === 'upi' ? (
              <div className="space-y-2">
                <Label>UPI ID</Label>
                <Input
                  value={formData.upiId}
                  onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                  placeholder="example@upi"
                />
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <Label>Card Number</Label>
                  <Input
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Cardholder Name</Label>
                  <Input
                    value={formData.cardName}
                    onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                    placeholder="Name on card"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Expiry Date</Label>
                    <Input
                      value={formData.expiry}
                      onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>CVV</Label>
                    <Input
                      type="password"
                      value={formData.cvv}
                      onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                      placeholder="***"
                      maxLength={4}
                    />
                  </div>
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Cancel</Button>
            <Button onClick={formType === 'upi' ? handleAddUPI : handleAddCard}>
              Add {formType === 'upi' ? 'UPI' : 'Card'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PaymentMethodsPage;
