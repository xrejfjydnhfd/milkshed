import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Home, Package, MapPin, Wallet, User, Truck, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import NotificationCenter from '@/components/NotificationCenter';
import NotificationPermissionBanner from '@/components/NotificationPermissionBanner';

const DeliveryLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { icon: Home, label: 'Home', path: '/delivery' },
    { icon: Package, label: 'Tasks', path: '/delivery/tasks' },
    { icon: Calendar, label: 'Subscriptions', path: '/delivery/subscriptions' },
    { icon: Wallet, label: 'Earnings', path: '/delivery/earnings' },
    { icon: User, label: 'Profile', path: '/delivery/profile' },
  ];

  const isActive = (path: string) => {
    if (path === '/delivery') return location.pathname === '/delivery';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Header */}
      <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-bold">MilkDrop Partner</h1>
              <p className="text-xs text-white/80">Delivery Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <NotificationCenter />
            <div className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
              Online
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-20">
        <Outlet />
      </main>
      
      {/* Notification Permission Banner */}
      <NotificationPermissionBanner />

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-2 py-2 z-50">
        <div className="flex justify-around items-center max-w-lg mx-auto">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all",
                isActive(item.path) 
                  ? "text-orange-500 bg-orange-500/10" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive(item.path) && "stroke-[2.5]")} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default DeliveryLayout;
