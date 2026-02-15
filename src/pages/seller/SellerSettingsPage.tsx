import React, { useState } from 'react';
import { Store, User, Bell, Clock, MapPin, Phone, Mail, Save, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const SellerSettingsPage: React.FC = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const [settings, setSettings] = useState({
    dairyName: 'Fresh Farm Dairy',
    ownerName: 'Rajesh Kumar',
    phone: '9876543210',
    email: 'freshfarm@example.com',
    address: '123 Milk Street, Dairy Colony, Mumbai 400001',
    description: 'Premium quality milk and dairy products delivered fresh to your doorstep.',
    openTime: '05:00',
    closeTime: '21:00',
    notifications: {
      newOrders: true,
      subscriptions: true,
      payments: true,
      marketing: false,
    },
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: 'Settings Saved', description: 'Your settings have been updated successfully' });
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your dairy settings</p>
      </div>

      {/* Profile Photo */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Camera className="w-5 h-5" />
          Dairy Photo
        </h2>
        <div className="flex items-center gap-4">
          <div className="w-24 h-24 rounded-xl bg-primary/10 flex items-center justify-center">
            <Store className="w-12 h-12 text-primary" />
          </div>
          <div>
            <Button variant="outline" size="sm">Upload Photo</Button>
            <p className="text-sm text-muted-foreground mt-2">JPG, PNG up to 5MB</p>
          </div>
        </div>
      </div>

      {/* Basic Info */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Store className="w-5 h-5" />
          Dairy Information
        </h2>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Dairy Name</Label>
              <Input
                value={settings.dairyName}
                onChange={(e) => setSettings({ ...settings, dairyName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Owner Name</Label>
              <Input
                value={settings.ownerName}
                onChange={(e) => setSettings({ ...settings, ownerName: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={settings.description}
              onChange={(e) => setSettings({ ...settings, description: e.target.value })}
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5" />
          Contact Information
        </h2>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Address</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Textarea
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="pl-10"
                rows={2}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Business Hours */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Business Hours
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Opening Time</Label>
            <Input
              type="time"
              value={settings.openTime}
              onChange={(e) => setSettings({ ...settings, openTime: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Closing Time</Label>
            <Input
              type="time"
              value={settings.closeTime}
              onChange={(e) => setSettings({ ...settings, closeTime: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Notifications
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">New Orders</p>
              <p className="text-sm text-muted-foreground">Get notified for new orders</p>
            </div>
            <Switch
              checked={settings.notifications.newOrders}
              onCheckedChange={(checked) => setSettings({
                ...settings,
                notifications: { ...settings.notifications, newOrders: checked }
              })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Subscription Requests</p>
              <p className="text-sm text-muted-foreground">Get notified for new subscription requests</p>
            </div>
            <Switch
              checked={settings.notifications.subscriptions}
              onCheckedChange={(checked) => setSettings({
                ...settings,
                notifications: { ...settings.notifications, subscriptions: checked }
              })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Payment Updates</p>
              <p className="text-sm text-muted-foreground">Get notified for payment status</p>
            </div>
            <Switch
              checked={settings.notifications.payments}
              onCheckedChange={(checked) => setSettings({
                ...settings,
                notifications: { ...settings.notifications, payments: checked }
              })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Marketing</p>
              <p className="text-sm text-muted-foreground">Receive promotional updates</p>
            </div>
            <Switch
              checked={settings.notifications.marketing}
              onCheckedChange={(checked) => setSettings({
                ...settings,
                notifications: { ...settings.notifications, marketing: checked }
              })}
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={loading} className="min-w-32">
          {loading ? 'Saving...' : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default SellerSettingsPage;
