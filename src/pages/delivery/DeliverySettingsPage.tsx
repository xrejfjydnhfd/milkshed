import React, { useState } from 'react';
import { ArrowLeft, Bell, Moon, Globe, Shield, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';

const DeliverySettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    notifications: true,
    orderAlerts: true,
    darkMode: false,
    locationTracking: true,
    autoAccept: false,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    toast({ title: 'Setting Updated', description: `${key} has been ${!settings[key] ? 'enabled' : 'disabled'}` });
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-xl">Settings</h1>
      </div>

      <div className="space-y-4">
        <Card>
          <CardContent className="p-0 divide-y divide-border">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-xs text-muted-foreground">Receive order alerts</p>
                </div>
              </div>
              <Switch checked={settings.notifications} onCheckedChange={() => handleToggle('notifications')} />
            </div>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="font-medium">Order Sound Alerts</p>
                  <p className="text-xs text-muted-foreground">Play sound for new orders</p>
                </div>
              </div>
              <Switch checked={settings.orderAlerts} onCheckedChange={() => handleToggle('orderAlerts')} />
            </div>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <Moon className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-xs text-muted-foreground">Switch to dark theme</p>
                </div>
              </div>
              <Switch checked={settings.darkMode} onCheckedChange={() => handleToggle('darkMode')} />
            </div>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="font-medium">Location Tracking</p>
                  <p className="text-xs text-muted-foreground">Allow GPS tracking during deliveries</p>
                </div>
              </div>
              <Switch checked={settings.locationTracking} onCheckedChange={() => handleToggle('locationTracking')} />
            </div>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="font-medium">Auto-Accept Orders</p>
                  <p className="text-xs text-muted-foreground">Automatically accept new orders</p>
                </div>
              </div>
              <Switch checked={settings.autoAccept} onCheckedChange={() => handleToggle('autoAccept')} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0 divide-y divide-border">
            <button className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-gray-500" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Language</p>
                  <p className="text-xs text-muted-foreground">English (India)</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DeliverySettingsPage;
