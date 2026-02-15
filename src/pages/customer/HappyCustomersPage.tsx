import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ThumbsUp, Camera, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';

const HappyCustomersPage: React.FC = () => {
  const navigate = useNavigate();
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [newReview, setNewReview] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [writeReviewOpen, setWriteReviewOpen] = useState(false);

  const reviews = [
    {
      id: 1,
      name: 'Priya Sharma',
      location: 'Sector 15, Gurgaon',
      rating: 5,
      text: 'Excellent quality milk! Been using MilkDrop for 6 months now and never disappointed. Fresh and pure every time.',
      date: '2 days ago',
      likes: 24,
      hasPhoto: true,
    },
    {
      id: 2,
      name: 'Rahul Verma',
      location: 'MG Road, Gurgaon',
      rating: 5,
      text: 'The subscription service is amazing. Never have to worry about ordering milk. It arrives fresh every morning at 6 AM.',
      date: '1 week ago',
      likes: 18,
      hasPhoto: false,
    },
    {
      id: 3,
      name: 'Anita Joshi',
      location: 'Sector 22, Noida',
      rating: 4,
      text: 'Great service and quality. Delivery person is very punctual. Would love to see more organic options.',
      date: '2 weeks ago',
      likes: 12,
      hasPhoto: true,
    },
    {
      id: 4,
      name: 'Vikram Singh',
      location: 'Dwarka, Delhi',
      rating: 5,
      text: 'My kids love the paneer from MilkDrop. It\'s so fresh and tastes amazing. Highly recommended!',
      date: '3 weeks ago',
      likes: 31,
      hasPhoto: false,
    },
    {
      id: 5,
      name: 'Meera Patel',
      location: 'Indirapuram, Ghaziabad',
      rating: 4,
      text: 'Good quality products at reasonable prices. The app is easy to use and customer support is helpful.',
      date: '1 month ago',
      likes: 15,
      hasPhoto: true,
    },
  ];

  const stats = {
    averageRating: 4.8,
    totalReviews: 2547,
    fiveStarPercent: 78,
    fourStarPercent: 18,
    threeStarPercent: 3,
    twoStarPercent: 1,
    oneStarPercent: 0,
  };

  const filteredReviews = filterRating 
    ? reviews.filter(r => r.rating === filterRating)
    : reviews;

  const handleSubmitReview = () => {
    if (newReview.trim().length < 10) {
      toast({ title: 'Review too short', description: 'Please write at least 10 characters', variant: 'destructive' });
      return;
    }
    toast({ title: 'Review Submitted', description: 'Thank you for your feedback!' });
    setWriteReviewOpen(false);
    setNewReview('');
    setNewRating(5);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Happy Customers</h1>
          <p className="text-sm text-muted-foreground">See what our customers say</p>
        </div>
      </div>

      {/* Stats Card */}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-center">
            <p className="font-display font-bold text-4xl text-primary">{stats.averageRating}</p>
            <div className="flex justify-center mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 text-amber fill-amber" />
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{stats.totalReviews.toLocaleString()} reviews</p>
          </div>
          <div className="flex-1 space-y-1">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-2">
                <span className="text-xs w-3">{rating}</span>
                <Star className="w-3 h-3 text-amber fill-amber" />
                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-amber rounded-full"
                    style={{ width: `${stats[`${['one', 'two', 'three', 'four', 'five'][rating - 1]}StarPercent` as keyof typeof stats]}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-8">
                  {stats[`${['one', 'two', 'three', 'four', 'five'][rating - 1]}StarPercent` as keyof typeof stats]}%
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <Dialog open={writeReviewOpen} onOpenChange={setWriteReviewOpen}>
          <DialogTrigger asChild>
            <Button className="w-full">
              <Star className="w-4 h-4 mr-2" />
              Write a Review
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Write a Review</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <p className="text-sm font-medium mb-2">Your Rating</p>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setNewRating(star)}
                      className="p-1"
                    >
                      <Star 
                        className={`w-8 h-8 transition-colors ${
                          star <= newRating ? 'text-amber fill-amber' : 'text-muted-foreground'
                        }`} 
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Your Review</p>
                <Textarea
                  placeholder="Share your experience with MilkDrop..."
                  value={newReview}
                  onChange={(e) => setNewReview(e.target.value)}
                  rows={4}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  <Camera className="w-4 h-4 mr-2" />
                  Add Photo
                </Button>
              </div>
              <Button className="w-full" onClick={handleSubmitReview}>
                <Send className="w-4 h-4 mr-2" />
                Submit Review
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filter by Rating */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        <Button
          variant={filterRating === null ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilterRating(null)}
        >
          All Reviews
        </Button>
        {[5, 4, 3, 2, 1].map((rating) => (
          <Button
            key={rating}
            variant={filterRating === rating ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilterRating(rating)}
          >
            {rating} <Star className="w-3 h-3 ml-1 fill-current" />
          </Button>
        ))}
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div 
            key={review.id} 
            className="bg-card rounded-2xl border border-border p-4 animate-slide-up"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                {review.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.location}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
                <div className="flex mt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-3 h-3 ${star <= review.rating ? 'text-amber fill-amber' : 'text-muted-foreground'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3">{review.text}</p>
            
            {review.hasPhoto && (
              <div className="flex gap-2 mb-3">
                <div className="w-20 h-20 rounded-xl bg-dairy-green-light flex items-center justify-center">
                  <span className="text-3xl">🥛</span>
                </div>
              </div>
            )}
            
            <div className="flex items-center gap-4 pt-3 border-t border-border">
              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                <ThumbsUp className="w-4 h-4" />
                <span>{review.likes}</span>
              </button>
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HappyCustomersPage;
