import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CartItem } from '@/lib/types';
import { getCartFromStorage, updateQuantity, removeFromCart, getCartTotal } from '@/lib/cart';
import { formatCurrency } from '@/lib/products';
import { CTASection } from '@/components/cta-section';

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setCartItems(getCartFromStorage());
  }, []);

  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    const updatedCart = updateQuantity(productId, newQuantity);
    setCartItems(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleRemoveItem = (productId: number) => {
    const updatedCart = removeFromCart(productId);
    setCartItems(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const total = getCartTotal(cartItems);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 fade-in">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8" data-testid="cart-title">
          Shopping Cart
        </h1>
        
        <div className="text-center py-16" data-testid="cart-empty">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="text-muted-foreground text-3xl" />
          </div>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8">Add some products to your cart to see them here</p>
          <Link href="/">
            <Button className="btn-primary px-6 py-3 font-medium" data-testid="continue-shopping-empty">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="cart-title">
          Shopping Cart
        </h1>
        <p className="text-muted-foreground text-lg">Review your items and proceed to checkout</p>
      </div>
      
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="space-y-6" data-testid="cart-items">
            {cartItems.map((item) => (
              <Card key={item.id} className="cart-item slide-in p-6 border border-border/50 rounded-xl bg-card hover:shadow-md transition-all duration-300">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                  <div className="flex items-center space-x-4 flex-1">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-xl shadow-md"
                      data-testid={`cart-item-image-${item.id}`}
                    />
                    
                    <div className="flex-1 space-y-2">
                      <h3 className="text-xl font-bold text-foreground" data-testid={`cart-item-name-${item.id}`}>
                        {item.name}
                      </h3>
                      <p className="text-lg font-semibold text-primary" data-testid={`cart-item-price-${item.id}`}>
                        {formatCurrency(item.price)}
                      </p>
                      <p className="text-sm text-muted-foreground">Per unit</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between w-full sm:w-auto space-x-6">
                    <div className="flex items-center space-x-3 bg-muted/50 rounded-xl p-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-10 h-10 rounded-lg hover:bg-primary/10"
                        data-testid={`decrease-quantity-${item.id}`}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      
                      <span 
                        className="w-12 text-center font-semibold text-lg"
                        data-testid={`item-quantity-${item.id}`}
                      >
                        {item.quantity}
                      </span>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-10 h-10 rounded-lg hover:bg-primary/10"
                        data-testid={`increase-quantity-${item.id}`}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="text-right space-y-2">
                      <p className="text-2xl font-bold text-foreground" data-testid={`item-total-${item.id}`}>
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-destructive hover:text-destructive/80 hover:bg-destructive/10 rounded-lg"
                        data-testid={`remove-item-${item.id}`}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-muted/30 to-card border-2 border-primary/20">
        <CardContent className="p-8">
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">Order Summary</h3>
              <p className="text-muted-foreground">Ready to complete your purchase?</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-lg">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="font-semibold">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between items-center text-lg">
                <span className="text-muted-foreground">Delivery:</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>
              <div className="border-t border-border pt-4">
                <div className="flex justify-between items-center text-2xl font-bold">
                  <span>Total:</span>
                  <span className="text-primary" data-testid="cart-total">
                    {formatCurrency(total)}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/" className="flex-1">
                <Button variant="outline" className="w-full h-14 text-lg font-semibold rounded-xl" data-testid="continue-shopping">
                  Continue Shopping
                </Button>
              </Link>
              <Link href="/checkout" className="flex-1">
                <Button className="w-full h-14 text-lg font-semibold rounded-xl btn-primary shadow-lg" data-testid="proceed-checkout">
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA Section */}
      <section className="mt-20">
        <CTASection 
          variant="secondary"
          title="Ready to Check Out?"
          subtitle="Complete your purchase with secure payment and get your items delivered quickly to your doorstep."
          primaryButton={{ text: "Proceed to Checkout", href: "/checkout" }}
          secondaryButton={{ text: "Continue Shopping", href: "/products" }}
        />
      </section>
    </div>
  );
}
