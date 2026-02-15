import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, TrendingUp, Calendar, IndianRupee, Heart, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useFirebaseAuth } from '@/hooks/useFirebaseAuth';
import { useFirebaseOrders } from '@/hooks/useFirebaseDatabase';

const TotalOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useFirebaseAuth();
  const { orders, loading: ordersLoading } = useFirebaseOrders(user?.uid, 'customer');
  
  const isLoading = authLoading || ordersLoading;

  const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const completedOrders = orders.filter(o => o.orderStatus === 'delivered').length;
  const activeOrders = orders.filter(o => !['delivered', 'cancelled'].includes(o.orderStatus)).length;

  // Calculate monthly data from real orders
  const getMonthlyData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    const last6Months = [];
    
    for (let i = 5; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12;
      const monthOrders = orders.filter(order => {
        const orderMonth = new Date(order.createdAt).getMonth();
        return orderMonth === monthIndex;
      });
      
      last6Months.push({
        month: months[monthIndex],
        orders: monthOrders.length,
        amount: monthOrders.reduce((sum, o) => sum + o.totalAmount, 0)
      });
    }
    
    return last6Months;
  };

  // Calculate favorite items from order history
  const getFavoriteItems = () => {
    const itemCounts: Record<string, { name: string; count: number }> = {};
    
    orders.forEach(order => {
      order.items.forEach(item => {
        if (itemCounts[item.productId]) {
          itemCounts[item.productId].count += item.quantity;
        } else {
          itemCounts[item.productId] = { name: item.productName, count: item.quantity };
        }
      });
    });
    
    return Object.values(itemCounts)
      .sort((a, b) => b.count - a.count)
      .slice(0, 4)
      .map(item => ({
        name: item.name,
        orders: item.count,
        emoji: item.name.toLowerCase().includes('milk') ? '🥛' : 
               item.name.toLowerCase().includes('paneer') ? '🧀' :
               item.name.toLowerCase().includes('ghee') ? '🫕' :
               item.name.toLowerCase().includes('curd') || item.name.toLowerCase().includes('dahi') ? '🥣' : '📦'
      }));
  };

  const monthlyData = getMonthlyData();
  const favoriteItems = getFavoriteItems();
  const maxOrders = Math.max(...monthlyData.map(d => d.orders), 1);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="space-y-6 animate-fade-in pb-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-display font-bold text-2xl">Order Statistics</h1>
        </div>
        <div className="text-center py-12">
          <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-4">Please login to view your orders</p>
          <Button onClick={() => navigate('/auth')}>Login</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Order Statistics</h1>
          <p className="text-sm text-muted-foreground">Your ordering history</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
          <CardContent className="p-4">
            <ShoppingBag className="w-8 h-8 text-primary mb-2" />
            <p className="font-display font-bold text-3xl">{orders.length}</p>
            <p className="text-sm text-muted-foreground">Total Orders</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-accent/10 to-accent/5">
          <CardContent className="p-4">
            <IndianRupee className="w-8 h-8 text-accent mb-2" />
            <p className="font-display font-bold text-3xl">₹{totalSpent.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Total Spent</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <TrendingUp className="w-8 h-8 text-primary mb-2" />
            <p className="font-display font-bold text-3xl">{completedOrders}</p>
            <p className="text-sm text-muted-foreground">Completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <Calendar className="w-8 h-8 text-amber mb-2" />
            <p className="font-display font-bold text-3xl">{activeOrders}</p>
            <p className="text-sm text-muted-foreground">Active</p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Monthly Orders
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between h-40 gap-2">
            {monthlyData.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
                <div 
                  className="w-full bg-primary/20 rounded-t-lg transition-all hover:bg-primary/30 relative group"
                  style={{ height: `${(data.orders / maxOrders) * 100}%`, minHeight: data.orders > 0 ? '8px' : '2px' }}
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {data.orders} orders
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{data.month}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div>
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="font-display font-bold text-xl">₹{monthlyData[monthlyData.length - 1]?.amount.toLocaleString() || 0}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Avg. Order</p>
              <p className="font-display font-bold text-xl">
                ₹{orders.length > 0 ? Math.round(totalSpent / orders.length).toLocaleString() : 0}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Favorite Items */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Heart className="w-5 h-5 text-destructive" />
            Your Favorites
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {favoriteItems.length === 0 ? (
            <p className="text-center text-muted-foreground py-4">No order history yet</p>
          ) : (
            favoriteItems.map((item, idx) => (
              <div 
                key={item.name}
                className="flex items-center gap-3 p-3 bg-secondary/30 rounded-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-dairy-green-light flex items-center justify-center">
                  <span className="text-xl">{item.emoji}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">Ordered {item.orders} times</p>
                </div>
                <span className="font-bold text-primary">#{idx + 1}</span>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="flex gap-3">
        <Button 
          variant="outline" 
          className="flex-1"
          onClick={() => navigate('/app/my-orders')}
        >
          View All Orders
        </Button>
        <Button 
          className="flex-1"
          onClick={() => navigate('/app/search')}
        >
          Order Again
        </Button>
      </div>
    </div>
  );
};

export default TotalOrdersPage;
