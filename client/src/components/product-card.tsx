import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/products';
import { addToCart } from '@/lib/cart';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product.id);
    window.dispatchEvent(new Event('cartUpdated'));
    
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const getBadgeInfo = () => {
    if (product.id === 1) return { text: "New", variant: "secondary" as const };
    if (product.id === 3) return { text: "Sale", variant: "destructive" as const };
    if (product.id === 5) return { text: "Hot", variant: "secondary" as const };
    if (product.id === 9) return { text: "Local", variant: "default" as const };
    if (product.id === 11) return { text: "Fresh", variant: "destructive" as const };
    return null;
  };

  const badge = getBadgeInfo();

  return (
    <Card className="product-card bg-card rounded-2xl shadow-xl overflow-hidden border border-border/50 fade-in group relative">
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
          data-testid={`product-image-${product.id}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        {badge && (
          <Badge 
            variant={badge.variant}
            className="absolute top-4 right-4 px-3 py-1 text-xs font-bold shadow-lg z-10"
            data-testid={`product-badge-${product.id}`}
          >
            {badge.text}
          </Badge>
        )}
        
        {/* Quick preview on hover */}
        <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <Button 
            onClick={handleAddToCart}
            className="w-full bg-white/90 hover:bg-white text-primary font-semibold py-3 rounded-xl shadow-lg backdrop-blur-sm"
            data-testid={`add-to-cart-${product.id}`}
          >
            Quick Add to Cart
          </Button>
        </div>
      </div>
      
      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-200" data-testid={`product-name-${product.id}`}>
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`product-description-${product.id}`}>
            {product.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between pt-2">
          <div className="space-y-1">
            <span className="text-2xl font-bold text-primary" data-testid={`product-price-${product.id}`}>
              {formatCurrency(product.price)}
            </span>
            <div className="text-xs text-muted-foreground">
              In stock: {product.inStock}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs text-green-600 font-medium">Available</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
