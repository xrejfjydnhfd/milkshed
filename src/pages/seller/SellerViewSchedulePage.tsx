import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, MapPin, User, Package, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockSubscriptions, getUserById, getProductById } from '@/lib/mock-data';

const SellerViewSchedulePage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  const activeSubscriptions = mockSubscriptions.filter((s) => s.sellerId === 'sel_1' && s.status === 'active');

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return date;
  });

  const getDeliveriesForDate = (date: Date) => {
    return activeSubscriptions.filter((sub) => {
      const nextDelivery = new Date(sub.nextDeliveryDate);
      return nextDelivery.toDateString() === date.toDateString();
    });
  };

  const selectedDeliveries = getDeliveriesForDate(selectedDate);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Delivery Schedule</h1>
          <p className="text-muted-foreground">View upcoming subscription deliveries</p>
        </div>
      </div>

      {/* Week Calendar */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">This Week</h3>
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Full Calendar
          </Button>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {week.map((date) => {
            const deliveries = getDeliveriesForDate(date);
            const isSelected = date.toDateString() === selectedDate.toDateString();
            const isToday = date.toDateString() === today.toDateString();
            return (
              <button
                key={date.toISOString()}
                onClick={() => setSelectedDate(date)}
                className={`p-3 rounded-xl text-center transition-all ${
                  isSelected
                    ? 'bg-primary text-primary-foreground'
                    : isToday
                    ? 'bg-primary/10 border-2 border-primary'
                    : 'bg-secondary hover:bg-secondary/80'
                }`}
              >
                <p className="text-xs opacity-70">{weekDays[date.getDay()]}</p>
                <p className="text-lg font-bold">{date.getDate()}</p>
                {deliveries.length > 0 && (
                  <Badge variant="secondary" className="mt-1 text-xs">
                    {deliveries.length}
                  </Badge>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Date Deliveries */}
      <div>
        <h3 className="font-semibold mb-3">
          {selectedDate.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
          <span className="text-muted-foreground font-normal ml-2">
            ({selectedDeliveries.length} deliveries)
          </span>
        </h3>

        <div className="space-y-3">
          {selectedDeliveries.length > 0 ? (
            selectedDeliveries.map((sub) => {
              const customer = getUserById(sub.userId);
              const product = getProductById(sub.productId);
              return (
                <div key={sub.id} className="bg-card rounded-xl p-4 border border-border">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">{customer?.name}</p>
                        <p className="text-sm text-muted-foreground">{customer?.phone}</p>
                      </div>
                    </div>
                    <Badge className="bg-primary/10 text-primary">
                      <Clock className="w-3 h-3 mr-1" />
                      {sub.timeSlot}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{customer?.address}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-primary" />
                      <span className="font-medium">{product?.name}</span>
                      <span className="text-muted-foreground">x{sub.quantityLitres}L</span>
                    </div>
                    <Button size="sm" variant="ghost">
                      <Eye className="w-4 h-4 mr-1" />
                      Details
                    </Button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-card rounded-xl border border-border p-8 text-center">
              <Calendar className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">No deliveries scheduled for this date</p>
            </div>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-primary">{activeSubscriptions.length}</p>
          <p className="text-xs text-muted-foreground">Active Subscriptions</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-amber-600">
            {activeSubscriptions.reduce((sum, s) => sum + s.quantityLitres, 0)}L
          </p>
          <p className="text-xs text-muted-foreground">Daily Delivery</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-2xl font-bold text-green-600">
            ₹{activeSubscriptions.reduce((sum, s) => sum + s.totalAmount, 0)}
          </p>
          <p className="text-xs text-muted-foreground">Monthly Revenue</p>
        </div>
      </div>
    </div>
  );
};

export default SellerViewSchedulePage;
