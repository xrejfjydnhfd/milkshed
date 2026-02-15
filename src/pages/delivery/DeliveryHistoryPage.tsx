import React, { useState } from 'react';
import { ArrowLeft, Calendar, Package, MapPin, Clock, IndianRupee, CheckCircle, XCircle, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface DeliveryRecord {
  id: string;
  orderId: string;
  customerName: string;
  address: string;
  items: string;
  amount: number;
  paymentMode: 'cod' | 'prepaid';
  status: 'delivered' | 'cancelled' | 'returned';
  deliveredAt: string;
  distance: string;
  earnings: number;
}

const DeliveryHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [dateFilter, setDateFilter] = useState('week');

  const deliveries: DeliveryRecord[] = [
    { id: '1', orderId: 'ORD1234', customerName: 'Rahul Sharma', address: 'B-42, Sector 15, Gurugram', items: '2x Full Cream Milk, 1x Paneer', amount: 280, paymentMode: 'cod', status: 'delivered', deliveredAt: '2024-01-08 07:30 AM', distance: '1.2 km', earnings: 25 },
    { id: '2', orderId: 'ORD1235', customerName: 'Priya Singh', address: 'C-15, DLF Phase 2', items: '1x Toned Milk, 1x Curd', amount: 120, paymentMode: 'prepaid', status: 'delivered', deliveredAt: '2024-01-08 08:15 AM', distance: '0.8 km', earnings: 20 },
    { id: '3', orderId: 'ORD1236', customerName: 'Amit Patel', address: 'A-23, Sector 14', items: '3x Full Cream Milk', amount: 195, paymentMode: 'cod', status: 'cancelled', deliveredAt: '2024-01-08 09:00 AM', distance: '1.5 km', earnings: 0 },
    { id: '4', orderId: 'ORD1237', customerName: 'Neha Gupta', address: 'Tower A, Golf Course Road', items: '1x Ghee, 2x Paneer', amount: 950, paymentMode: 'prepaid', status: 'delivered', deliveredAt: '2024-01-07 07:45 AM', distance: '2.1 km', earnings: 35 },
    { id: '5', orderId: 'ORD1238', customerName: 'Rajesh Kumar', address: 'D-Block, Sushant Lok', items: '2x Double Toned Milk', amount: 100, paymentMode: 'cod', status: 'delivered', deliveredAt: '2024-01-07 08:30 AM', distance: '1.0 km', earnings: 18 },
  ];

  const filteredDeliveries = (status: string) => {
    if (status === 'all') return deliveries;
    return deliveries.filter(d => d.status === status);
  };

  const totalDelivered = deliveries.filter(d => d.status === 'delivered').length;
  const totalCancelled = deliveries.filter(d => d.status === 'cancelled').length;
  const totalEarnings = deliveries.reduce((sum, d) => sum + d.earnings, 0);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return <Badge className="bg-green-500"><CheckCircle className="w-3 h-3 mr-1" /> Delivered</Badge>;
      case 'cancelled':
        return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" /> Cancelled</Badge>;
      case 'returned':
        return <Badge variant="secondary">Returned</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-xl">Delivery History</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-3 text-center">
            <Package className="w-5 h-5 mx-auto text-green-500 mb-1" />
            <p className="text-xl font-bold">{totalDelivered}</p>
            <p className="text-xs text-muted-foreground">Delivered</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <XCircle className="w-5 h-5 mx-auto text-red-500 mb-1" />
            <p className="text-xl font-bold">{totalCancelled}</p>
            <p className="text-xs text-muted-foreground">Cancelled</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <IndianRupee className="w-5 h-5 mx-auto text-amber-500 mb-1" />
            <p className="text-xl font-bold">₹{totalEarnings}</p>
            <p className="text-xs text-muted-foreground">Earned</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex items-center justify-between">
        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger className="w-[140px]">
            <Calendar className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="all">All Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        {['all', 'delivered', 'cancelled'].map(status => (
          <TabsContent key={status} value={status} className="space-y-3 mt-4">
            {filteredDeliveries(status).length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Package className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">No deliveries found</p>
                </CardContent>
              </Card>
            ) : (
              filteredDeliveries(status).map(delivery => (
                <Card key={delivery.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold">{delivery.customerName}</p>
                        <p className="text-xs text-muted-foreground">#{delivery.orderId}</p>
                      </div>
                      {getStatusBadge(delivery.status)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="truncate">{delivery.address}</span>
                    </div>
                    <p className="text-sm mb-3">{delivery.items}</p>
                    <div className="flex items-center justify-between text-sm pt-3 border-t border-border">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          {delivery.deliveredAt}
                        </span>
                        <span>{delivery.distance}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="text-xs">
                          {delivery.paymentMode === 'cod' ? 'COD' : 'Prepaid'}
                        </Badge>
                        {delivery.status === 'delivered' && (
                          <span className="font-semibold text-green-600">+₹{delivery.earnings}</span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default DeliveryHistoryPage;
