import React, { useState } from 'react';
import { MapPin, Plus, Edit2, Trash2, Home, Briefcase, Building } from 'lucide-react';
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

interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

const SavedAddressesPage: React.FC = () => {
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      type: 'home',
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      address: '123, Green Valley Apartments, Sector 15',
      city: 'Gurgaon',
      pincode: '122001',
      isDefault: true,
    },
    {
      id: '2',
      type: 'work',
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      address: '456, Tech Park, Cyber City',
      city: 'Gurgaon',
      pincode: '122002',
      isDefault: false,
    },
  ]);

  const [showDialog, setShowDialog] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [formData, setFormData] = useState({
    type: 'home' as 'home' | 'work' | 'other',
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'home': return Home;
      case 'work': return Briefcase;
      default: return Building;
    }
  };

  const handleAddNew = () => {
    setEditingAddress(null);
    setFormData({ type: 'home', name: '', phone: '', address: '', city: '', pincode: '' });
    setShowDialog(true);
  };

  const handleEdit = (address: Address) => {
    setEditingAddress(address);
    setFormData({
      type: address.type,
      name: address.name,
      phone: address.phone,
      address: address.address,
      city: address.city,
      pincode: address.pincode,
    });
    setShowDialog(true);
  };

  const handleDelete = (id: string) => {
    setAddresses(addresses.filter(a => a.id !== id));
    toast({ title: 'Address deleted' });
  };

  const handleSetDefault = (id: string) => {
    setAddresses(addresses.map(a => ({ ...a, isDefault: a.id === id })));
    toast({ title: 'Default address updated' });
  };

  const handleSave = () => {
    if (!formData.name || !formData.phone || !formData.address || !formData.city || !formData.pincode) {
      toast({ title: 'Please fill all fields', variant: 'destructive' });
      return;
    }

    if (editingAddress) {
      setAddresses(addresses.map(a => 
        a.id === editingAddress.id 
          ? { ...a, ...formData }
          : a
      ));
      toast({ title: 'Address updated' });
    } else {
      const newAddress: Address = {
        id: Date.now().toString(),
        ...formData,
        isDefault: addresses.length === 0,
      };
      setAddresses([...addresses, newAddress]);
      toast({ title: 'Address added' });
    }
    setShowDialog(false);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl">Saved Addresses</h1>
          <p className="text-muted-foreground text-sm">{addresses.length} addresses saved</p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="w-4 h-4 mr-1" />
          Add New
        </Button>
      </div>

      {/* Addresses List */}
      <div className="space-y-4">
        {addresses.map((address, index) => {
          const TypeIcon = getTypeIcon(address.type);
          return (
            <div
              key={address.id}
              className="bg-card rounded-xl border border-border p-4 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <TypeIcon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold capitalize">{address.type}</span>
                    {address.isDefault && (
                      <Badge variant="secondary" className="text-xs">Default</Badge>
                    )}
                  </div>
                  <p className="font-medium">{address.name}</p>
                  <p className="text-sm text-muted-foreground">{address.phone}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {address.address}, {address.city} - {address.pincode}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-3 border-t border-border">
                <Button variant="outline" size="sm" onClick={() => handleEdit(address)}>
                  <Edit2 className="w-3 h-3 mr-1" />
                  Edit
                </Button>
                {!address.isDefault && (
                  <>
                    <Button variant="outline" size="sm" onClick={() => handleSetDefault(address.id)}>
                      Set Default
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleDelete(address.id)}>
                      <Trash2 className="w-3 h-3 mr-1" />
                      Delete
                    </Button>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {addresses.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">No addresses saved yet</p>
            <Button onClick={handleAddNew}>
              <Plus className="w-4 h-4 mr-1" />
              Add Address
            </Button>
          </div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingAddress ? 'Edit Address' : 'Add New Address'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex gap-2">
              {(['home', 'work', 'other'] as const).map((type) => (
                <Button
                  key={type}
                  variant={formData.type === type ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFormData({ ...formData, type })}
                  className="capitalize"
                >
                  {type}
                </Button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter name"
                />
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter phone"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Input
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="House no, Building, Street"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>City</Label>
                <Input
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Enter city"
                />
              </div>
              <div className="space-y-2">
                <Label>Pincode</Label>
                <Input
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  placeholder="Enter pincode"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Address</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SavedAddressesPage;
