import React from 'react';
import { Link } from 'react-router-dom';
import { Milk, Users, Store, Truck, ChevronRight, Sparkles, ShieldCheck, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
              <Milk className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl">MilkDrop</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/auth" className="text-sm font-medium hover:text-primary transition-colors">
              Customer App
            </Link>
            <Link to="/seller/auth" className="text-sm font-medium hover:text-primary transition-colors">
              Seller Portal
            </Link>
            <Link to="/delivery/auth" className="text-sm font-medium hover:text-primary transition-colors">
              Delivery Partner
            </Link>
            <Link to="/admin" className="text-sm font-medium hover:text-primary transition-colors">
              Admin Panel
            </Link>
          </nav>
          <Button variant="hero" asChild>
            <Link to="/app">Get Started</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-dairy-green-light text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              Fresh Milk Delivery Platform
            </div>
            <h1 className="font-display font-bold text-4xl md:text-6xl mb-6 animate-slide-up">
              Fresh Milk, Delivered{' '}
              <span className="text-gradient">Daily</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
              Connect local dairies with customers for fresh, daily milk delivery. 
              Subscribe to monthly plans and never run out of milk again.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
              <Button variant="hero" size="xl" asChild>
                <Link to="/app">
                  <Users className="w-5 h-5 mr-2" />
                  Customer App
                </Link>
              </Button>
              <Button variant="accent" size="xl" asChild>
                <Link to="/seller">
                  <Store className="w-5 h-5 mr-2" />
                  Seller Portal
                </Link>
              </Button>
              <Button size="xl" className="bg-orange-500 hover:bg-orange-600 text-white" asChild>
                <Link to="/delivery">
                  <Truck className="w-5 h-5 mr-2" />
                  Delivery Boy
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/admin">
                  <ShieldCheck className="w-5 h-5 mr-2" />
                  Admin Panel
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl mb-4">Platform Modules</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A complete ecosystem for milk delivery connecting customers, sellers, and delivery partners.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Customer App */}
            <Link
              to="/app"
              className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2 group-hover:text-primary transition-colors">
                Customer App
              </h3>
              <p className="text-muted-foreground mb-4 text-sm">
                Browse dairies, order products, and subscribe to daily milk delivery.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-primary" />
                  Browse nearby dairies
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-primary" />
                  1-12 month subscriptions
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-primary" />
                  Order tracking
                </li>
              </ul>
              <span className="inline-flex items-center gap-1 text-primary font-medium text-sm group-hover:gap-2 transition-all">
                Open App <ChevronRight className="w-4 h-4" />
              </span>
            </Link>

            {/* Seller Portal */}
            <Link
              to="/seller"
              className="group bg-card rounded-2xl p-6 border border-border hover:border-accent/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Store className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2 group-hover:text-accent transition-colors">
                Seller Portal
              </h3>
              <p className="text-muted-foreground mb-4 text-sm">
                Manage products, approve subscriptions, and track deliveries.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-accent" />
                  Product management
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-accent" />
                  Subscription approvals
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-accent" />
                  Delivery assignments
                </li>
              </ul>
              <span className="inline-flex items-center gap-1 text-accent font-medium text-sm group-hover:gap-2 transition-all">
                Open Portal <ChevronRight className="w-4 h-4" />
              </span>
            </Link>

            {/* Delivery Boy App */}
            <Link
              to="/delivery"
              className="group bg-card rounded-2xl p-6 border border-border hover:border-orange-500/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Truck className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2 group-hover:text-orange-500 transition-colors">
                Delivery Boy App
              </h3>
              <p className="text-muted-foreground mb-4 text-sm">
                Manage deliveries, navigate routes, and track earnings.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-orange-500" />
                  Real-time order alerts
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-orange-500" />
                  GPS navigation
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-orange-500" />
                  Earnings & COD tracking
                </li>
              </ul>
              <span className="inline-flex items-center gap-1 text-orange-500 font-medium text-sm group-hover:gap-2 transition-all">
                Open App <ChevronRight className="w-4 h-4" />
              </span>
            </Link>

            {/* Admin Panel */}
            <Link
              to="/admin"
              className="group bg-card rounded-2xl p-6 border border-border hover:border-sky/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-sky flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2 group-hover:text-sky transition-colors">
                Admin Panel
              </h3>
              <p className="text-muted-foreground mb-4 text-sm">
                Complete oversight of users, sellers, orders, and analytics.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-sky" />
                  User management
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-sky" />
                  Seller verification
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-sky" />
                  Reports & analytics
                </li>
              </ul>
              <span className="inline-flex items-center gap-1 text-sky font-medium text-sm group-hover:gap-2 transition-all">
                Open Panel <ChevronRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Subscription Feature */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-dairy-green-dark rounded-3xl p-8 md:p-12 text-primary-foreground relative overflow-hidden">
            <div className="relative z-10 max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-6 h-6" />
                <span className="font-medium">Monthly Subscriptions</span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                Subscribe & Save up to 20%
              </h2>
              <p className="text-primary-foreground/80 mb-6">
                Choose your quantity, time slot, and duration (1-12 months). Get fresh milk delivered 
                daily at your doorstep without the hassle of ordering every day.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="bg-primary-foreground/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-sm font-medium">Daily Delivery</p>
                </div>
                <div className="bg-primary-foreground/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-sm font-medium">Flexible Time Slots</p>
                </div>
                <div className="bg-primary-foreground/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-sm font-medium">Auto-Renewal</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary-foreground/10 rounded-full" />
            <div className="absolute right-10 top-10 w-32 h-32 bg-primary-foreground/10 rounded-full" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/50 border-t border-border py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center">
              <Milk className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg">MilkDrop</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Fresh milk delivery platform. Built with ❤️
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
