import React, { useState } from 'react';
import { ArrowLeft, Phone, MessageSquare, User, MapPin, Package, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockDeliveryBoys } from '@/lib/mock-data';

const SellerCallDeliveryPage: React.FC = () => {
  const navigate = useNavigate();

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleMessage = (phone: string) => {
    window.location.href = `sms:${phone}`;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Contact Delivery Partners</h1>
          <p className="text-muted-foreground">{mockDeliveryBoys.length} delivery partners</p>
        </div>
      </div>

      <div className="space-y-3">
        {mockDeliveryBoys.map((db) => (
          <div key={db.id} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-7 h-7 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{db.name}</h3>
                    <p className="text-sm text-muted-foreground">{db.vehicleNumber}</p>
                  </div>
                  <Badge
                    variant="outline"
                    className={db.isAvailable ? 'text-green-600 border-green-600' : 'text-amber-600 border-amber-600'}
                  >
                    {db.isAvailable ? 'Available' : 'On Delivery'}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4 text-center">
              <div className="p-2 bg-secondary/50 rounded-lg">
                <p className="text-lg font-bold text-primary">{db.totalDeliveries}</p>
                <p className="text-xs text-muted-foreground">Deliveries</p>
              </div>
              <div className="p-2 bg-secondary/50 rounded-lg">
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <p className="text-lg font-bold">{db.rating}</p>
                </div>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
              <div className="p-2 bg-secondary/50 rounded-lg">
                <p className="text-lg font-bold text-green-600">₹{db.earnings}</p>
                <p className="text-xs text-muted-foreground">Earnings</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1" onClick={() => handleCall(db.phone)}>
                <Phone className="w-4 h-4 mr-2" />
                Call
              </Button>
              <Button variant="outline" className="flex-1" onClick={() => handleMessage(db.phone)}>
                <MessageSquare className="w-4 h-4 mr-2" />
                Message
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerCallDeliveryPage;
