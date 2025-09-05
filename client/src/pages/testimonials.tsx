import { useState, useEffect } from 'react';
import { Star, Quote, User, Calendar, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CTASection } from '@/components/cta-section';
import { useToast } from '@/hooks/use-toast';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  product: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Adebayo Johnson",
    location: "Lagos, Nigeria",
    rating: 5,
    comment: "Absolutely love my new Ankara dress! The quality is exceptional and the delivery was super fast. NaijaShop has become my go-to for authentic Nigerian fashion.",
    date: "2024-01-15",
    product: "Ankara Midi Dress",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format"
  },
  {
    id: 2,
    name: "Chioma Okwu",
    location: "Abuja, Nigeria",
    rating: 5,
    comment: "The smartphone I ordered exceeded my expectations. Great price, authentic product, and excellent customer service. Highly recommend NaijaShop to everyone!",
    date: "2024-01-10",
    product: "Premium Smartphone",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b812fcae?w=150&h=150&fit=crop&crop=face&auto=format"
  },
  {
    id: 3,
    name: "Ibrahim Musa",
    location: "Kano, Nigeria",
    rating: 4,
    comment: "Great selection of fresh groceries delivered right to my doorstep. The rice quality is excellent and prices are very reasonable. Will definitely order again.",
    date: "2024-01-08",
    product: "Premium Rice 25kg",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format"
  },
  {
    id: 4,
    name: "Fatima Ahmed",
    location: "Port Harcourt, Nigeria",
    rating: 5,
    comment: "The beaded jewelry set is absolutely stunning! Perfect craftsmanship and arrived exactly as described. NaijaShop showcases the best of Nigerian artistry.",
    date: "2024-01-05",
    product: "Beaded Jewelry Set",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format"
  },
  {
    id: 5,
    name: "Emeka Okafor",
    location: "Enugu, Nigeria",
    rating: 4,
    comment: "Excellent laptop for my business needs. Fast delivery and great customer support. The payment process was smooth and secure. Thumbs up!",
    date: "2024-01-03",
    product: "Business Laptop",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format"
  },
  {
    id: 6,
    name: "Aisha Bello",
    location: "Kaduna, Nigeria",
    rating: 5,
    comment: "The palm oil is of exceptional quality - pure and fresh! Delivery was prompt and packaging was excellent. This is exactly what I've been looking for.",
    date: "2024-01-01",
    product: "Fresh Palm Oil 4L",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face&auto=format"
  }
];

export default function Testimonials() {
  const { toast } = useToast();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    name: '',
    email: '',
    product: '',
    rating: 5,
    comment: ''
  });

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.min(6, testimonials.length));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to localStorage for demo purposes
    const existingReviews = JSON.parse(localStorage.getItem('naijashop-reviews') || '[]');
    const newReview = {
      ...reviewForm,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      location: "Nigeria", // Default location
      avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format`
    };
    
    existingReviews.push(newReview);
    localStorage.setItem('naijashop-reviews', JSON.stringify(existingReviews));
    
    toast({
      title: "Review submitted!",
      description: "Thank you for your feedback. Your review has been submitted successfully.",
    });
    
    // Reset form
    setReviewForm({
      name: '',
      email: '',
      product: '',
      rating: 5,
      comment: ''
    });
    setShowReviewForm(false);
  };

  const renderStars = (rating: number, size: string = "h-5 w-5") => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`${size} ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const featuredTestimonials = testimonials.slice(0, 6);
  const visibleTestimonials = featuredTestimonials.slice(currentSlide, currentSlide + 3);
  if (visibleTestimonials.length < 3) {
    visibleTestimonials.push(...featuredTestimonials.slice(0, 3 - visibleTestimonials.length));
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 fade-in">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-block">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 relative">
            Customer Reviews
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
          </h1>
        </div>
        <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
          See what our amazing customers are saying about their shopping experience with NaijaShop
        </p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <Card className="text-center p-8 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="space-y-4">
            <div className="text-4xl font-bold text-primary">4.8</div>
            <div className="flex justify-center space-x-1">
              {renderStars(5)}
            </div>
            <p className="text-muted-foreground">Average Rating</p>
            <p className="text-sm text-muted-foreground">Based on 250+ reviews</p>
          </CardContent>
        </Card>
        
        <Card className="text-center p-8 rounded-2xl border-2 border-secondary/20 bg-gradient-to-br from-secondary/5 to-secondary/10">
          <CardContent className="space-y-4">
            <div className="text-4xl font-bold text-secondary">98%</div>
            <div className="text-lg font-semibold text-foreground">Satisfaction Rate</div>
            <p className="text-muted-foreground">Customer Satisfaction</p>
            <p className="text-sm text-muted-foreground">Highly recommend us</p>
          </CardContent>
        </Card>
        
        <Card className="text-center p-8 rounded-2xl border-2 border-accent/20 bg-gradient-to-br from-accent/5 to-accent/10">
          <CardContent className="space-y-4">
            <div className="text-4xl font-bold text-accent">24hr</div>
            <div className="text-lg font-semibold text-foreground">Fast Delivery</div>
            <p className="text-muted-foreground">Average Delivery Time</p>
            <p className="text-sm text-muted-foreground">Within Lagos</p>
          </CardContent>
        </Card>
      </div>

      {/* Featured Testimonials Slider */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-foreground mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visibleTestimonials.map((testimonial, index) => (
            <Card
              key={`${testimonial.id}-${index}`}
              className="p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-muted/10"
            >
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {testimonial.location}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex space-x-1">
                        {renderStars(testimonial.rating, "h-4 w-4")}
                      </div>
                      <Badge variant="secondary" className="text-xs px-2">
                        {testimonial.product}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
                  <p className="text-muted-foreground leading-relaxed pl-6">
                    {testimonial.comment}
                  </p>
                </div>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(testimonial.date).toLocaleDateString()}
                  </span>
                  <Badge variant="outline" className="text-xs">
                    Verified Purchase
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Slider Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {[...Array(Math.ceil(testimonials.length / 3))].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i * 3)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                Math.floor(currentSlide / 3) === i
                  ? 'bg-primary scale-125'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              data-testid={`testimonial-dot-${i}`}
            />
          ))}
        </div>
      </div>

      {/* Write Review Section */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 md:p-12">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-foreground mb-4">Share Your Experience</h3>
          <p className="text-muted-foreground text-lg">
            Help others discover great products by sharing your shopping experience
          </p>
        </div>
        
        {!showReviewForm ? (
          <div className="text-center">
            <Button
              onClick={() => setShowReviewForm(true)}
              size="lg"
              className="btn-primary px-8 py-4 text-lg font-semibold rounded-xl"
              data-testid="write-review-button"
            >
              <MessageSquare className="w-5 h-5 mr-2" />
              Write a Review
            </Button>
          </div>
        ) : (
          <Card className="max-w-2xl mx-auto rounded-2xl">
            <CardContent className="p-8">
              <form onSubmit={handleSubmitReview} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Name *</label>
                    <Input
                      value={reviewForm.name}
                      onChange={(e) => setReviewForm({...reviewForm, name: e.target.value})}
                      required
                      className="rounded-xl"
                      data-testid="review-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address *</label>
                    <Input
                      type="email"
                      value={reviewForm.email}
                      onChange={(e) => setReviewForm({...reviewForm, email: e.target.value})}
                      required
                      className="rounded-xl"
                      data-testid="review-email"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Product Name *</label>
                    <Input
                      value={reviewForm.product}
                      onChange={(e) => setReviewForm({...reviewForm, product: e.target.value})}
                      placeholder="Which product are you reviewing?"
                      required
                      className="rounded-xl"
                      data-testid="review-product"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Rating *</label>
                    <Select value={reviewForm.rating.toString()} onValueChange={(value) => setReviewForm({...reviewForm, rating: parseInt(value)})}>
                      <SelectTrigger className="rounded-xl" data-testid="review-rating">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 Stars - Excellent</SelectItem>
                        <SelectItem value="4">4 Stars - Very Good</SelectItem>
                        <SelectItem value="3">3 Stars - Good</SelectItem>
                        <SelectItem value="2">2 Stars - Fair</SelectItem>
                        <SelectItem value="1">1 Star - Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Your Review *</label>
                  <Textarea
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                    placeholder="Tell us about your experience with the product and our service..."
                    required
                    rows={4}
                    className="rounded-xl"
                    data-testid="review-comment"
                  />
                </div>
                
                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="flex-1 btn-primary py-4 rounded-xl"
                    data-testid="submit-review"
                  >
                    Submit Review
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowReviewForm(false)}
                    className="px-8 py-4 rounded-xl"
                    data-testid="cancel-review"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>

      {/* CTA Section */}
      <section className="mt-20">
        <CTASection 
          variant="primary"
          title="Join Our Happy Customers!"
          subtitle="Experience the quality and service that has made thousands of customers choose NaijaShop for their shopping needs."
          primaryButton={{ text: "Start Shopping", href: "/products" }}
          secondaryButton={{ text: "View Cart", href: "/cart" }}
        />
      </section>
    </div>
  );
}