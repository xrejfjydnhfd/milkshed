import React, { useState } from 'react';
import { MapPin, Plus, Home, Briefcase, Heart, Edit, Trash2, Check } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

interface Address {
  id: string;
  tag: 'home' | 'work' | 'other';
  line1: string;
  line2: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

const AddressesPage: React.FC = () => {
  const { toast } = useToast();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      tag: 'home',
      line1: '123, Green Park Apartments',
      line2: 'Sector 15, Near City Mall',
      city: 'Gurugram',
      pincode: '122001',
      isDefault: true,
    },
    {
      id: '2',
      tag: 'work',
      line1: 'Office 405, Tech Park',
      line2: 'Cyber City, DLF Phase 2',
      city: 'Gurugram',
      pincode: '122002',
      isDefault: false,
    },
  ]);

  const [formData, setFormData] = useState({
    tag: 'home' as Address['tag'],
    line1: '',
    line2: '',
    city: '',
    pincode: '',
  });

  const getTagIcon = (tag: Address['tag']) => {
    switch (tag) {
      case 'home': return Home;
      case 'work': return Briefcase;
      default: return Heart;
    }
  };

  const handleSetDefault = (id: string) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === id,
    })));
    toast({ title: 'Default address updated' });
  };

  const handleDelete = (id: string) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id));
    toast({ title: 'Address deleted' });
  };

  const handleSave = () => {
    if (!formData.line1 || !formData.city || !formData.pincode) {
      toast({ title: 'Please fill all required fields', variant: 'destructive' });
      return;
    }

    if (editingAddress) {
      setAddresses(prev => prev.map(addr => 
        addr.id === editingAddress.id 
          ? { ...addr, ...formData }
          : addr
      ));
      toast({ title: 'Address updated' });
    } else {
      const newAddress: Address = {
        id: Date.now().toString(),
        ...formData,
        isDefault: addresses.length === 0,
      };
      setAddresses(prev => [...prev, newAddress]);
      toast({ title: 'Address added' });
    }

    setShowAddDialog(false);
    setEditingAddress(null);
    setFormData({ tag: 'home', line1: '', line2: '', city: '', pincode: '' });
  };

  const openEditDialog = (address: Address) => {
    setEditingAddress(address);
    setFormData({
      tag: address.tag,
      line1: address.line1,
      line2: address.line2,
      city: address.city,
      pincode: address.pincode,
    });
    setShowAddDialog(true);
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">My Addresses</h1>
        <Button size="sm" onClick={() => setShowAddDialog(true)}>
          <Plus className="w-4 h-4 mr-1" />
          Add New
        </Button>
      </div>

      {addresses.length === 0 ? (
        <div className="text-center py-12">
          <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground mb-4">No addresses saved</p>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-1" />
            Add Address
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {addresses.map((address) => {
            const TagIcon = getTagIcon(address.tag);
            return (
              <Card key={address.id} className={address.isDefault ? 'border-primary' : ''}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      address.isDefault ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    }`}>
                      <TagIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold capitalize">{address.tag}</span>
                        {address.isDefault && (
                          <Badge variant="secondary" className="text-xs">Default</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{address.line1}</p>
                      <p className="text-sm text-muted-foreground">{address.line2}</p>
                      <p className="text-sm text-muted-foreground">{address.city} - {address.pincode}</p>
                      
                      <div className="flex gap-2 mt-3">
                        {!address.isDefault && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleSetDefault(address.id)}
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Set Default
                          </Button>
                        )}
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => openEditDialog(address)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          className="text-destructive"
                          onClick={() => handleDelete(address.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingAddress ? 'Edit Address' : 'Add New Address'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex gap-2">
              {(['home', 'work', 'other'] as const).map((tag) => {
                const TagIcon = getTagIcon(tag);
                return (
                  <Button
                    key={tag}
                    variant={formData.tag === tag ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFormData(prev => ({ ...prev, tag }))}
                    className="flex-1 capitalize"
                  >
                    <TagIcon className="w-4 h-4 mr-1" />
                    {tag}
                  </Button>
                );
              })}
            </div>
            <Input
              placeholder="House/Flat No., Building Name *"
              value={formData.line1}
              onChange={(e) => setFormData(prev => ({ ...prev, line1: e.target.value }))}
            />
            <Input
              placeholder="Street, Area, Landmark"
              value={formData.line2}
              onChange={(e) => setFormData(prev => ({ ...prev, line2: e.target.value }))}
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                placeholder="City *"
                value={formData.city}
                onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
              />
              <Input
                placeholder="Pincode *"
                value={formData.pincode}
                onChange={(e) => setFormData(prev => ({ ...prev, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) }))}
                maxLength={6}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowAddDialog(false);
              setEditingAddress(null);
            }}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              {editingAddress ? 'Update' : 'Save'} Address
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddressesPage;
