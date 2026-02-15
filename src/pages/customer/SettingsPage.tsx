import React, { useState } from 'react';
import { Bell, Moon, Globe, Lock, Shield, ChevronRight, Smartphone, Mail } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

const SettingsPage: React.FC = () => {
  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false,
    orderUpdates: true,
    promotions: false,
    darkMode: false,
    language: 'English',
    twoFactor: false,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
    toast({ title: 'Setting updated' });
  };

  const settingsSections = [
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { key: 'pushNotifications', label: 'Push Notifications', description: 'Receive push notifications', icon: Smartphone },
        { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive email updates', icon: Mail },
        { key: 'smsNotifications', label: 'SMS Notifications', description: 'Receive SMS alerts', icon: Smartphone },
        { key: 'orderUpdates', label: 'Order Updates', description: 'Get updates on your orders', icon: Bell },
        { key: 'promotions', label: 'Promotions', description: 'Receive promotional offers', icon: Bell },
      ],
    },
    {
      title: 'Appearance',
      icon: Moon,
      items: [
        { key: 'darkMode', label: 'Dark Mode', description: 'Enable dark theme', icon: Moon },
      ],
    },
    {
      title: 'Security',
      icon: Shield,
      items: [
        { key: 'twoFactor', label: 'Two-Factor Authentication', description: 'Add extra security', icon: Lock },
      ],
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div>
        <h1 className="font-display font-bold text-2xl">Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your app preferences</p>
      </div>

      {settingsSections.map((section, sectionIndex) => (
        <div key={section.title} className="space-y-3 animate-slide-up" style={{ animationDelay: `${sectionIndex * 100}ms` }}>
          <div className="flex items-center gap-2 text-muted-foreground">
            <section.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{section.title}</span>
          </div>
          <div className="bg-card rounded-xl border border-border divide-y divide-border">
            {section.items.map((item) => (
              <div key={item.key} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <Label htmlFor={item.key} className="font-medium cursor-pointer">{item.label}</Label>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <Switch
                  id={item.key}
                  checked={settings[item.key as keyof typeof settings] as boolean}
                  onCheckedChange={() => handleToggle(item.key as keyof typeof settings)}
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Language */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Globe className="w-4 h-4" />
          <span className="text-sm font-medium">Language & Region</span>
        </div>
        <div className="bg-card rounded-xl border border-border">
          <button className="w-full flex items-center justify-between p-4 hover:bg-secondary transition-colors rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                <Globe className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="text-left">
                <p className="font-medium">Language</p>
                <p className="text-sm text-muted-foreground">{settings.language}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Account Actions */}
      <div className="space-y-3">
        <Button variant="outline" className="w-full">
          Change Password
        </Button>
        <Button variant="outline" className="w-full text-destructive border-destructive/30 hover:bg-destructive/10">
          Delete Account
        </Button>
      </div>
    </div>
  );
};

export default SettingsPage;
