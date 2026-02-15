import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Home, Search, ShoppingCart, User, CalendarDays, Milk, Package, MapPin, Wallet, Phone, MessageCircle, Bell } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';
import NotificationCenter from '@/components/NotificationCenter';
import NotificationPermissionBanner from '@/components/NotificationPermissionBanner';

const DELIVERY_CONTACT = '7371947117';

const CustomerLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useCart();

  const navItems = [
    { path: '/app', icon: Home, label: 'Home' },
    { path: '/app/search', icon: Search, label: 'Browse' },
    { path: '/app/orders', icon: Package, label: 'Orders' },
    { path: '/app/subscriptions', icon: CalendarDays, label: 'Subscribe' },
    { path: '/app/profile', icon: User, label: 'Profile' },
  ];

  const isActive = (path: string) => {
    if (path === '/app') return location.pathname === '/app';
    return location.pathname.startsWith(path);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hi, I need help with my order!');
    window.open(`https://wa.me/91${DELIVERY_CONTACT}?text=${message}`, '_blank');
  };

  const handleCallClick = () => {
    window.open(`tel:+91${DELIVERY_CONTACT}`, '_self');
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Quick Contact Banner */}
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground px-4 py-2">
        <div className="container mx-auto flex items-center justify-between">
          <p className="text-xs font-medium">
            📞 For quick delivery, contact us:
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center gap-1 text-xs font-semibold bg-white/20 hover:bg-white/30 rounded-full px-3 py-1 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </button>
            <button
              onClick={handleCallClick}
              className="flex items-center gap-1 text-xs font-semibold bg-white/20 hover:bg-white/30 rounded-full px-3 py-1 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Call
            </button>
          </div>
        </div>
      </div>

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Delivery to</p>
            <button 
              className="flex items-center gap-1 font-medium text-sm hover:text-primary transition-colors"
              onClick={() => navigate('/app/addresses')}
            >
              <MapPin className="w-4 h-4 text-primary" />
              Home - Sector 15, Gurugram
            </button>
          </div>
          
          <div className="flex items-center gap-1">
            <NotificationCenter />
            <button
              onClick={() => navigate('/app/wallet')}
              className="relative p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <Wallet className="w-5 h-5 text-muted-foreground" />
            </button>
            <button
              onClick={() => navigate('/app/cart')}
              className="relative p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center animate-bounce-in">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
      
      {/* Notification Permission Banner */}
      <NotificationPermissionBanner />

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-xl border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-around h-16">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-200',
                    active
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <div className="relative">
                    <item.icon className={cn('w-5 h-5', active && 'scale-110')} />
                  </div>
                  <span className={cn('text-xs font-medium', active && 'font-semibold')}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default CustomerLayout;
