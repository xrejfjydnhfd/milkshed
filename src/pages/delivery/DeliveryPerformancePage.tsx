import React, { useState } from 'react';
import { ArrowLeft, Star, Clock, TrendingUp, Package, CheckCircle, XCircle, Calendar, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const DeliveryPerformancePage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const performanceData = {
    rating: 4.8,
    totalRatings: 856,
    onTimePercentage: 96,
    totalDeliveries: 1250,
    successfulDeliveries: 1180,
    failedDeliveries: 70,
    cancelledDeliveries: 45,
    avgDeliveryTime: 18, // minutes
    activeHoursToday: 6.5,
    activeHoursWeek: 38,
    activeHoursMonth: 156,
  };

  const ratingBreakdown = [
    { stars: 5, count: 650, percentage: 76 },
    { stars: 4, count: 150, percentage: 18 },
    { stars: 3, count: 40, percentage: 4 },
    { stars: 2, count: 10, percentage: 1 },
    { stars: 1, count: 6, percentage: 1 },
  ];

  const recentReviews = [
    { id: 1, rating: 5, comment: 'Very fast delivery! Product was in good condition.', customer: 'Rahul S.', date: '2 hours ago' },
    { id: 2, rating: 5, comment: 'Excellent service, always on time.', customer: 'Priya M.', date: '5 hours ago' },
    { id: 3, rating: 4, comment: 'Good delivery but was 5 minutes late.', customer: 'Amit K.', date: 'Yesterday' },
    { id: 4, rating: 5, comment: 'Best delivery partner!', customer: 'Sneha R.', date: '2 days ago' },
  ];

  const weeklyStats = [
    { day: 'Mon', deliveries: 18, hours: 6 },
    { day: 'Tue', deliveries: 22, hours: 7 },
    { day: 'Wed', deliveries: 15, hours: 5 },
    { day: 'Thu', deliveries: 20, hours: 6.5 },
    { day: 'Fri', deliveries: 25, hours: 8 },
    { day: 'Sat', deliveries: 28, hours: 8 },
    { day: 'Sun', deliveries: 12, hours: 4 },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-xl">Performance & Ratings</h1>
      </div>

      {/* Overall Rating Card */}
      <Card className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Overall Rating</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-4xl font-bold">{performanceData.rating}</p>
                <Star className="w-8 h-8 fill-white" />
              </div>
              <p className="text-sm text-white/80 mt-1">{performanceData.totalRatings} ratings</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                <Award className="w-10 h-10" />
              </div>
              <p className="text-xs mt-2">Top Performer</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{performanceData.onTimePercentage}%</p>
                <p className="text-xs text-muted-foreground">On-Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{performanceData.totalDeliveries}</p>
                <p className="text-xs text-muted-foreground">Total Deliveries</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-600">{performanceData.avgDeliveryTime}min</p>
                <p className="text-xs text-muted-foreground">Avg Delivery</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-600">{performanceData.activeHoursToday}h</p>
                <p className="text-xs text-muted-foreground">Active Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="hours">Active Hours</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          {/* Delivery Stats */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Delivery Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Successful</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-green-600">{performanceData.successfulDeliveries}</span>
                  <Badge className="bg-green-100 text-green-700">94%</Badge>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-500" />
                  <span>Failed</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-red-600">{performanceData.failedDeliveries}</span>
                  <Badge className="bg-red-100 text-red-700">6%</Badge>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-orange-500" />
                  <span>Cancelled</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-orange-600">{performanceData.cancelledDeliveries}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rating Breakdown */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Rating Distribution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {ratingBreakdown.map((item) => (
                <div key={item.stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-16">
                    <span className="text-sm">{item.stars}</span>
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  </div>
                  <div className="flex-1">
                    <Progress value={item.percentage} className="h-2" />
                  </div>
                  <span className="text-sm text-muted-foreground w-12 text-right">{item.count}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="mt-4 space-y-3">
          {recentReviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex">{renderStars(review.rating)}</div>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">"{review.comment}"</p>
                <p className="text-xs font-medium">- {review.customer}</p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="hours" className="mt-4 space-y-4">
          {/* Active Hours Summary */}
          <div className="grid grid-cols-3 gap-3">
            <Card>
              <CardContent className="p-3 text-center">
                <p className="text-xl font-bold">{performanceData.activeHoursToday}h</p>
                <p className="text-xs text-muted-foreground">Today</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 text-center">
                <p className="text-xl font-bold">{performanceData.activeHoursWeek}h</p>
                <p className="text-xs text-muted-foreground">This Week</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 text-center">
                <p className="text-xl font-bold">{performanceData.activeHoursMonth}h</p>
                <p className="text-xs text-muted-foreground">This Month</p>
              </CardContent>
            </Card>
          </div>

          {/* Weekly Breakdown */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                This Week
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {weeklyStats.map((day) => (
                  <div key={day.day} className="flex items-center justify-between py-2 border-b last:border-0">
                    <span className="font-medium">{day.day}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">{day.deliveries} deliveries</span>
                      <Badge variant="secondary">{day.hours}h</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DeliveryPerformancePage;
