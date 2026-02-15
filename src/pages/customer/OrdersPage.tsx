import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Clock, CheckCircle, XCircle, ChevronRight, Download, RotateCcw, MapPin, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  date: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  items: OrderItem[];
  total: number;
  sellerName: string;
  deliveryAddress: string;
  paymentMethod: string;
  deliveryBoy?: string;
}

const OrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');

  const orders: Order[] = [
    {
      id: 'ORD001',
      date: '2024-12-06',
      status: 'out_for_delivery',
      items: [
        { name: 'Full Cream Milk 1L', quantity: 2, price: 70 },
        { name: 'Paneer 200g', quantity: 1, price: 80 },
      ],
      total: 220,
      sellerName: 'Fresh Dairy Farm',
      deliveryAddress: '123, Green Park, Sector 15',
      paymentMethod: 'UPI',
      deliveryBoy: 'Rajesh Kumar',
    },
    {
      id: 'ORD002',
      date: '2024-12-05',
      status: 'delivered',
      items: [
        { name: 'Toned Milk 500ml', quantity: 4, price: 28 },
        { name: 'Curd 400g', quantity: 2, price: 45 },
      ],
      total: 202,
      sellerName: 'Gokul Dairy',
      deliveryAddress: '123, Green Park, Sector 15',
      paymentMethod: 'Card',
    },
    {
      id: 'ORD003',
      date: '2024-12-04',
      status: 'cancelled',
      items: [
        { name: 'Double Toned Milk 1L', quantity: 1, price: 58 },
      ],
      total: 58,
      sellerName: 'Mother Dairy',
      deliveryAddress: '123, Green Park, Sector 15',
      paymentMethod: 'COD',
    },
    {
      id: 'ORD004',
      date: '2024-12-03',
      status: 'delivered',
      items: [
        { name: 'Ghee 500g', quantity: 1, price: 320 },
        { name: 'Butter 100g', quantity: 2, price: 55 },
      ],
      total: 430,
      sellerName: 'Fresh Dairy Farm',
      deliveryAddress: '123, Green Park, Sector 15',
      paymentMethod: 'Wallet',
    },
  ];

  const getStatusBadge = (status: Order['status']) => {
    const statusConfig = {
      pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700' },
      confirmed: { label: 'Confirmed', className: 'bg-blue-100 text-blue-700' },
      preparing: { label: 'Preparing', className: 'bg-purple-100 text-purple-700' },
      out_for_delivery: { label: 'Out for Delivery', className: 'bg-orange-100 text-orange-700' },
      delivered: { label: 'Delivered', className: 'bg-green-100 text-green-700' },
      cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-700' },
    };
    const config = statusConfig[status];
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'out_for_delivery':
        return <MapPin className="w-5 h-5 text-orange-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(order => {
        if (activeTab === 'active') return ['pending', 'confirmed', 'preparing', 'out_for_delivery'].includes(order.status);
        if (activeTab === 'completed') return order.status === 'delivered';
        if (activeTab === 'cancelled') return order.status === 'cancelled';
        return true;
      });

  return (
    <div className="p-4 space-y-4 pb-24">
      <h1 className="font-display text-2xl font-bold">My Orders</h1>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-3">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No orders found</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <Card key={order.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      {getStatusIcon(order.status)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">#{order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.date}</p>
                        </div>
                        {getStatusBadge(order.status)}
                      </div>

                      <p className="text-sm font-medium mb-1">{order.sellerName}</p>
                      
                      <div className="bg-muted/50 rounded-lg p-2 mb-3">
                        {order.items.map((item, index) => (
                          <p key={index} className="text-sm">
                            {item.quantity}x {item.name}
                          </p>
                        ))}
                        <p className="text-sm font-bold text-primary mt-1">₹{order.total}</p>
                      </div>

                      {order.status === 'out_for_delivery' && order.deliveryBoy && (
                        <p className="text-sm text-muted-foreground mb-2">
                          Delivery by: {order.deliveryBoy}
                        </p>
                      )}

                      <div className="flex gap-2">
                        {order.status === 'delivered' && (
                          <>
                            <Button size="sm" variant="outline" className="flex-1">
                              <Download className="w-4 h-4 mr-1" />
                              Invoice
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1">
                              <RotateCcw className="w-4 h-4 mr-1" />
                              Reorder
                            </Button>
                            <Button size="sm" variant="outline" className="px-3">
                              <Star className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                        {order.status === 'out_for_delivery' && (
                          <Button 
                            size="sm" 
                            className="flex-1 bg-primary"
                            onClick={() => navigate(`/app/orders/${order.id}/track`)}
                          >
                            <MapPin className="w-4 h-4 mr-1" />
                            Track Order
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default OrdersPage;
