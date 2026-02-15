import React, { useState } from 'react';
import { User, Phone, Mail, CreditCard, FileText, Star, Settings, LogOut, ChevronRight, Shield, Bell, HelpCircle, Truck, TrendingUp, Clock, Package, MapPin, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

const DeliveryProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [notifications, setNotifications] = useState(true);

  const profile = {
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    email: 'rajesh.k@email.com',
    vehicleType: 'Bike',
    vehicleNumber: 'BR 12 AB 1234',
    rating: 4.8,
    totalDeliveries: 1250,
    memberSince: 'Mar 2024',
    verified: true,
    area: 'Siwan',
    onTimePercentage: 96,
  };

  const stats = [
    { label: 'Total Deliveries', value: '1,250', path: '/delivery/history' },
    { label: 'This Month', value: '156', path: '/delivery/history' },
    { label: 'Rating', value: '4.8 ⭐', path: '/delivery/performance' },
    { label: 'On-Time', value: '96%', path: '/delivery/performance' },
  ];

  const documents = [
    { name: 'Driving License', status: 'verified', expiry: 'Dec 2025' },
    { name: 'Aadhar Card', status: 'verified', expiry: null },
    { name: 'PAN Card', status: 'verified', expiry: null },
    { name: 'Vehicle RC', status: 'pending', expiry: null },
  ];

  const menuItems = [
    { icon: TrendingUp, label: 'Performance & Ratings', path: '/delivery/performance', badge: '4.8 ⭐' },
    { icon: Package, label: 'Product-wise Earnings', path: '/delivery/product-earnings' },
    { icon: Clock, label: 'Active Hours', path: '/delivery/performance' },
    { icon: MapPin, label: 'My Area', path: '/delivery/area', badge: profile.area },
    { icon: Truck, label: 'Vehicle Details', path: '/delivery/vehicle' },
    { icon: CreditCard, label: 'Bank Details', path: '/delivery/bank' },
    { icon: FileText, label: 'Documents', path: '/delivery/documents' },
    { icon: Wallet, label: 'Wallet & Earnings', path: '/delivery/wallet' },
    { icon: Bell, label: 'Notifications', toggle: true },
    { icon: HelpCircle, label: 'Help & Support', path: '/delivery/help' },
    { icon: Settings, label: 'Settings', path: '/delivery/settings' },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({ title: 'Logged Out', description: 'See you soon!' });
    navigate('/delivery/auth');
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      {/* Profile Header */}
      <Card className="overflow-hidden">
        <div className="h-20 bg-gradient-to-r from-orange-500 to-orange-600" />
        <CardContent className="relative pt-0">
          <div className="flex items-end gap-4 -mt-10">
            <div className="w-20 h-20 rounded-2xl bg-white border-4 border-white shadow-lg flex items-center justify-center">
              <User className="w-10 h-10 text-orange-500" />
            </div>
            <div className="pb-2">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl font-bold">{profile.name}</h2>
                {profile.verified && (
                  <Shield className="w-5 h-5 text-green-500" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">Partner since {profile.memberSince}</p>
            </div>
          </div>
          
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Phone className="w-4 h-4" />
              {profile.phone}
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-medium">{profile.rating}</span>
            </div>
            <Badge variant="secondary" className="bg-orange-100 text-orange-700">
              <MapPin className="w-3 h-3 mr-1" />
              {profile.area}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-2">
        {stats.map((stat) => (
          <Card 
            key={stat.label} 
            className="cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() => navigate(stat.path)}
          >
            <CardContent className="p-3 text-center">
              <p className="text-lg font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Vehicle Info */}
      <Card className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => navigate('/delivery/vehicle')}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Truck className="w-4 h-4" />
            Vehicle Information
            <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">{profile.vehicleType}</p>
              <p className="text-sm text-muted-foreground">{profile.vehicleNumber}</p>
            </div>
            <Badge variant="secondary">Active</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Documents Status */}
      <Card className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => navigate('/delivery/documents')}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Documents
            <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {documents.map((doc) => (
            <div key={doc.name} className="flex items-center justify-between py-2 border-b last:border-0">
              <div>
                <p className="font-medium">{doc.name}</p>
                {doc.expiry && (
                  <p className="text-xs text-muted-foreground">Expires: {doc.expiry}</p>
                )}
              </div>
              <Badge 
                variant={doc.status === 'verified' ? 'default' : 'secondary'}
                className={doc.status === 'verified' ? 'bg-green-500' : ''}
              >
                {doc.status === 'verified' ? 'Verified' : 'Pending'}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Menu Items */}
      <Card>
        <CardContent className="p-2">
          {menuItems.map((item, index) => (
            <div key={item.label}>
              <button
                className="w-full flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors"
                onClick={() => !item.toggle && item.path && navigate(item.path)}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                  <span className="font-medium">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <Badge variant="secondary" className="text-xs">{item.badge}</Badge>
                  )}
                  {item.toggle ? (
                    <Switch 
                      checked={notifications} 
                      onCheckedChange={setNotifications}
                    />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
              </button>
              {index < menuItems.length - 1 && <div className="border-b mx-3" />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Logout */}
      <Button 
        variant="outline" 
        className="w-full text-destructive border-destructive hover:bg-destructive/10"
        onClick={handleLogout}
      >
        <LogOut className="w-4 h-4 mr-2" />
        Logout
      </Button>
    </div>
  );
};

export default DeliveryProfilePage;
