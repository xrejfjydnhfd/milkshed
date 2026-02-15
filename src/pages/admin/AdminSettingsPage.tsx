import React, { useState } from 'react';
import { Settings, Bell, Shield, CreditCard, Globe, Mail, Save, Database, Percent } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

const AdminSettingsPage: React.FC = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const [settings, setSettings] = useState({
    platformName: 'MilkDrop',
    supportEmail: 'support@milkdrop.com',
    supportPhone: '1800-123-4567',
    currency: 'INR',
    timezone: 'Asia/Kolkata',
    defaultCommission: '10',
    minOrderAmount: '50',
    deliveryRadius: '10',
    notifications: {
      newSeller: true,
      newOrder: true,
      lowStock: true,
      paymentFailed: true,
    },
    razorpayKeyId: '',
    razorpayKeySecret: '',
    smsApiKey: '',
    emailApiKey: '',
    maintenanceMode: false,
    allowNewRegistrations: true,
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: 'Settings Saved', description: 'Platform settings updated successfully' });
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Configure platform settings</p>
        </div>
        <Button onClick={handleSave} disabled={loading}>
          {loading ? 'Saving...' : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        {/* General */}
        <TabsContent value="general">
          <div className="bg-card rounded-xl p-6 border border-border space-y-6">
            <h2 className="font-semibold flex items-center gap-2">
              <Globe className="w-5 h-5" />
              General Settings
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Platform Name</Label>
                <Input
                  value={settings.platformName}
                  onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Support Email</Label>
                <Input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Support Phone</Label>
                <Input
                  value={settings.supportPhone}
                  onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select value={settings.timezone} onValueChange={(v) => setSettings({ ...settings, timezone: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                    <SelectItem value="UTC">UTC</SelectItem>
                    <SelectItem value="America/New_York">America/New York</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Currency</Label>
                <Select value={settings.currency} onValueChange={(v) => setSettings({ ...settings, currency: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR (₹)</SelectItem>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Business */}
        <TabsContent value="business">
          <div className="bg-card rounded-xl p-6 border border-border space-y-6">
            <h2 className="font-semibold flex items-center gap-2">
              <Percent className="w-5 h-5" />
              Business Settings
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Default Commission Rate (%)</Label>
                <Input
                  type="number"
                  value={settings.defaultCommission}
                  onChange={(e) => setSettings({ ...settings, defaultCommission: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Minimum Order Amount (₹)</Label>
                <Input
                  type="number"
                  value={settings.minOrderAmount}
                  onChange={(e) => setSettings({ ...settings, minOrderAmount: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Default Delivery Radius (km)</Label>
                <Input
                  type="number"
                  value={settings.deliveryRadius}
                  onChange={(e) => setSettings({ ...settings, deliveryRadius: e.target.value })}
                />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications">
          <div className="bg-card rounded-xl p-6 border border-border space-y-6">
            <h2 className="font-semibold flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Settings
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">New Seller Registration</p>
                  <p className="text-sm text-muted-foreground">Get notified when a new seller registers</p>
                </div>
                <Switch
                  checked={settings.notifications.newSeller}
                  onCheckedChange={(checked) => setSettings({
                    ...settings,
                    notifications: { ...settings.notifications, newSeller: checked }
                  })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">New Orders</p>
                  <p className="text-sm text-muted-foreground">Get notified for new orders</p>
                </div>
                <Switch
                  checked={settings.notifications.newOrder}
                  onCheckedChange={(checked) => setSettings({
                    ...settings,
                    notifications: { ...settings.notifications, newOrder: checked }
                  })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Low Stock Alerts</p>
                  <p className="text-sm text-muted-foreground">Get notified when products are low in stock</p>
                </div>
                <Switch
                  checked={settings.notifications.lowStock}
                  onCheckedChange={(checked) => setSettings({
                    ...settings,
                    notifications: { ...settings.notifications, lowStock: checked }
                  })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Payment Failed</p>
                  <p className="text-sm text-muted-foreground">Get notified when payments fail</p>
                </div>
                <Switch
                  checked={settings.notifications.paymentFailed}
                  onCheckedChange={(checked) => setSettings({
                    ...settings,
                    notifications: { ...settings.notifications, paymentFailed: checked }
                  })}
                />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Integrations */}
        <TabsContent value="integrations">
          <div className="space-y-6">
            <div className="bg-card rounded-xl p-6 border border-border space-y-4">
              <h2 className="font-semibold flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Gateway (Razorpay)
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>API Key ID</Label>
                  <Input
                    type="password"
                    value={settings.razorpayKeyId}
                    onChange={(e) => setSettings({ ...settings, razorpayKeyId: e.target.value })}
                    placeholder="rzp_test_xxxxx"
                  />
                </div>
                <div className="space-y-2">
                  <Label>API Key Secret</Label>
                  <Input
                    type="password"
                    value={settings.razorpayKeySecret}
                    onChange={(e) => setSettings({ ...settings, razorpayKeySecret: e.target.value })}
                    placeholder="Enter secret key"
                  />
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border space-y-4">
              <h2 className="font-semibold flex items-center gap-2">
                <Mail className="w-5 h-5" />
                SMS & Email
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>SMS API Key</Label>
                  <Input
                    type="password"
                    value={settings.smsApiKey}
                    onChange={(e) => setSettings({ ...settings, smsApiKey: e.target.value })}
                    placeholder="Enter SMS API key"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email API Key</Label>
                  <Input
                    type="password"
                    value={settings.emailApiKey}
                    onChange={(e) => setSettings({ ...settings, emailApiKey: e.target.value })}
                    placeholder="Enter Email API key"
                  />
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security">
          <div className="bg-card rounded-xl p-6 border border-border space-y-6">
            <h2 className="font-semibold flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security Settings
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Maintenance Mode</p>
                  <p className="text-sm text-muted-foreground">Put the platform in maintenance mode</p>
                </div>
                <Switch
                  checked={settings.maintenanceMode}
                  onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Allow New Registrations</p>
                  <p className="text-sm text-muted-foreground">Allow new users and sellers to register</p>
                </div>
                <Switch
                  checked={settings.allowNewRegistrations}
                  onCheckedChange={(checked) => setSettings({ ...settings, allowNewRegistrations: checked })}
                />
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminSettingsPage;
