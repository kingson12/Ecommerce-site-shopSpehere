import { useState, useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { ChevronRight, ShoppingBag, Sparkles, Star, Gift, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface CTASectionProps {
  variant?: 'primary' | 'secondary' | 'gradient';
  title?: string;
  subtitle?: string;
  primaryButton?: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
}

export function CTASection({ 
  variant = 'primary',
  title = "Ready to Start Shopping?",
  subtitle = "Discover authentic Nigerian products with quality guarantee and fast delivery to your doorstep.",
  primaryButton = { text: "Browse Products", href: "/products" },
  secondaryButton = { text: "Learn More", href: "/contact" }
}: CTASectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [sparklePositions, setSparklePositions] = useState<Array<{ x: number; y: number; delay: number }>>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate random sparkle positions
    const sparkles = Array.from({ length: 6 }, (_, i) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2
    }));
    setSparklePositions(sparkles);

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/5 border-primary/20';
      case 'secondary':
        return 'bg-gradient-to-br from-secondary/10 via-primary/5 to-secondary/5 border-secondary/20';
      case 'gradient':
        return 'bg-gradient-to-br from-primary/20 via-secondary/10 to-primary/10 border-primary/30';
      default:
        return 'bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/5 border-primary/20';
    }
  };

  return (
    <section 
      ref={sectionRef}
      className={`relative overflow-hidden rounded-3xl border backdrop-blur-sm ${getVariantClasses()} transition-all duration-1000 ${
        isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
      }`}
      data-testid="cta-section"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {sparklePositions.map((sparkle, index) => (
          <div
            key={index}
            className="absolute opacity-30"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              animationDelay: `${sparkle.delay}s`
            }}
          >
            <Sparkles 
              className={`w-4 h-4 text-primary animate-pulse ${
                isVisible ? 'animate-bounce' : ''
              }`}
              style={{ animationDuration: '2s' }}
            />
          </div>
        ))}
        
        {/* Floating Elements */}
        <div className="absolute top-8 right-8 opacity-20">
          <div className={`transform transition-transform duration-3000 ${isVisible ? 'rotate-12 scale-110' : 'rotate-0 scale-100'}`}>
            <ShoppingBag className="w-16 h-16 text-primary" />
          </div>
        </div>
        
        <div className="absolute bottom-8 left-8 opacity-20">
          <div className={`transform transition-transform duration-3000 delay-500 ${isVisible ? '-rotate-12 scale-110' : 'rotate-0 scale-100'}`}>
            <Gift className="w-12 h-12 text-secondary" />
          </div>
        </div>

        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-secondary/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 p-8 md:p-12 lg:p-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
          }`}>
            <Badge variant="secondary" className="px-4 py-2 bg-primary/20 text-primary border-primary/30">
              <Star className="w-4 h-4 mr-2" />
              <span className="font-semibold">Nigeria's #1 Marketplace</span>
            </Badge>
          </div>

          {/* Main Content */}
          <div className={`space-y-6 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
          }`}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              {title}
              <span className="inline-block ml-2 animate-bounce">
                <Zap className="w-8 h-8 md:w-10 md:h-10 text-primary" />
              </span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Action Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-600 ${
            isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
          }`}>
            <Link href={primaryButton.href} className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto h-14 px-8 text-lg font-semibold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group"
                data-testid="cta-primary-button"
              >
                <ShoppingBag className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                {primaryButton.text}
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>
            
            <Link href={secondaryButton.href} className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-14 px-8 text-lg font-semibold rounded-xl border-2 hover:bg-primary/5 transform hover:scale-105 transition-all duration-300 group"
                data-testid="cta-secondary-button"
              >
                {secondaryButton.text}
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>
          </div>

          {/* Stats or Features */}
          <div className={`grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 transition-all duration-700 delay-800 ${
            isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
          }`}>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto">
                <ShoppingBag className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold text-foreground">10,000+ Products</h4>
              <p className="text-sm text-muted-foreground">Authentic Nigerian items</p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mx-auto">
                <Star className="w-6 h-6 text-secondary" />
              </div>
              <h4 className="font-bold text-foreground">5-Star Service</h4>
              <p className="text-sm text-muted-foreground">Customer satisfaction guaranteed</p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold text-foreground">Fast Delivery</h4>
              <p className="text-sm text-muted-foreground">Same-day in Lagos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}