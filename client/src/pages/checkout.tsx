import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { CTASection } from '@/components/cta-section';
import { CartItem, CheckoutForm } from '@/lib/types';
import { getCartFromStorage, getCartTotal, clearCart } from '@/lib/cart';
import { formatCurrency } from '@/lib/products';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  address: z.string().min(10, 'Please enter a complete address'),
  paymentMethod: z.enum(['cod', 'card', 'transfer'], {
    required_error: 'Please select a payment method'
  }),
});

export default function Checkout() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      paymentMethod: 'cod',
    },
  });

  useEffect(() => {
    setCartItems(getCartFromStorage());
  }, []);

  const subtotal = getCartTotal(cartItems);
  const deliveryFee = 2500;
  const total = subtotal + deliveryFee;

  const onSubmit = async (data: CheckoutForm) => {
    try {
      if (cartItems.length === 0) {
        toast({
          title: "Cart is empty",
          description: "Please add items to your cart before checking out.",
          variant: "destructive",
        });
        return;
      }

      setIsSubmitting(true);
      
      // Simulate order processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Clear cart and show success message
      clearCart();
      window.dispatchEvent(new Event('cartUpdated'));

      toast({
        title: "Order placed successfully!",
        description: "Thank you for shopping with us! Your order has been placed successfully.",
      });

      // Reset form and redirect
      form.reset();
      setLocation('/');
    } catch (error) {
      toast({
        title: "Order failed",
        description: "There was an error processing your order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="checkout-title">
          Secure Checkout
        </h1>
        <p className="text-muted-foreground text-lg">Complete your order with confidence</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="delivery-info-title">Delivery Information</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="checkout-form">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name *</FormLabel>
                      <FormControl>
                        <Input {...field} data-testid="input-fullname" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address *</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number *</FormLabel>
                      <FormControl>
                        <Input 
                          type="tel" 
                          placeholder="+234 801 234 5678" 
                          {...field} 
                          data-testid="input-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Delivery Address *</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter your complete address including landmark"
                          className="min-h-[100px]"
                          {...field}
                          data-testid="input-address"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="paymentMethod"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Payment Method *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-payment-method">
                            <SelectValue placeholder="Select payment method" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="cod" data-testid="payment-cod">Pay on Delivery</SelectItem>
                          <SelectItem value="card" data-testid="payment-card">Card Payment</SelectItem>
                          <SelectItem value="transfer" data-testid="payment-transfer">Bank Transfer</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full btn-primary text-lg font-semibold py-4"
                  disabled={isSubmitting}
                  data-testid="place-order-button"
                >
                  {isSubmitting ? 'Processing Order...' : 'Place Order'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="order-summary-title">Order Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 mb-6" data-testid="checkout-items">
              {cartItems.length === 0 ? (
                <p className="text-muted-foreground">No items in cart</p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center py-2">
                    <div>
                      <span className="font-medium text-foreground" data-testid={`checkout-item-name-${item.id}`}>
                        {item.name}
                      </span>
                      <span className="text-muted-foreground ml-2">x{item.quantity}</span>
                    </div>
                    <span className="font-medium" data-testid={`checkout-item-total-${item.id}`}>
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-border pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="font-medium" data-testid="checkout-subtotal">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground">Delivery Fee:</span>
                <span className="font-medium" data-testid="delivery-fee">
                  {formatCurrency(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold border-t border-border pt-4">
                <span>Total:</span>
                <span className="text-primary" data-testid="checkout-total">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* CTA Section */}
      <section className="mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CTASection 
            variant="gradient"
            title="Thank You for Shopping with Us!"
            subtitle="Your order is being processed. We'll send you a confirmation email shortly with tracking details."
            primaryButton={{ text: "Continue Shopping", href: "/products" }}
            secondaryButton={{ text: "Track Orders", href: "/contact" }}
          />
        </div>
      </section>
    </div>
  );
}
