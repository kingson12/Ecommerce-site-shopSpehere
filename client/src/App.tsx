import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/navigation";
import Home from "@/pages/home";
import Products from "@/pages/products";
import Cart from "@/pages/cart";
import Checkout from "@/pages/checkout";
import Contact from "@/pages/contact";
import ProductDetails from "@/pages/product-details";
import Testimonials from "@/pages/testimonials";
import Signin from "@/pages/signin";
import Signup from "@/pages/signup";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products" component={Products} />
      <Route path="/product/:id" component={ProductDetails} />
      <Route path="/cart" component={Cart} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/contact" component={Contact} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/signin" component={Signin} />
      <Route path="/signup" component={Signup} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Navigation />
          <main>
            <Router />
          </main>
          
          {/* Footer */}
          <footer className="bg-gradient-to-t from-muted/50 to-card border-t border-border/50 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              {/* Main Footer Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                {/* Brand Section */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">N</span>
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      NaijaShop
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Nigeria's premier online marketplace for authentic fashion, cutting-edge electronics, and fresh groceries. 
                    Quality guaranteed, delivered with pride.
                  </p>
                  <div className="flex space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                      <span className="text-primary font-bold">f</span>
                    </div>
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                      <span className="text-primary font-bold">ig</span>
                    </div>
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                      <span className="text-primary font-bold">tw</span>
                    </div>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-foreground">Quick Links</h3>
                  <ul className="space-y-3">
                    <li><a href="/" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium">Home</a></li>
                    <li><a href="/cart" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium">Shopping Cart</a></li>
                    <li><a href="/checkout" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium">Checkout</a></li>
                    <li><a href="/contact" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium">Contact Us</a></li>
                  </ul>
                </div>

                {/* Categories */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-foreground">Shop Categories</h3>
                  <ul className="space-y-3">
                    <li><a href="/?category=fashion" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium">Nigerian Fashion</a></li>
                    <li><a href="/?category=electronics" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium">Electronics</a></li>
                    <li><a href="/?category=groceries" className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium">Fresh Groceries</a></li>
                    <li><span className="text-muted-foreground font-medium">Gift Cards</span></li>
                  </ul>
                </div>

                {/* Contact Info */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-foreground">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 bg-primary/20 rounded flex items-center justify-center mt-0.5">
                        <span className="text-primary text-xs">📍</span>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-sm font-medium">15 Allen Avenue, Ikeja</p>
                        <p className="text-muted-foreground text-sm">Lagos, Nigeria</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-primary/20 rounded flex items-center justify-center">
                        <span className="text-primary text-xs">📞</span>
                      </div>
                      <p className="text-muted-foreground text-sm font-medium">+234 810 123 4567</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-primary/20 rounded flex items-center justify-center">
                        <span className="text-primary text-xs">✉️</span>
                      </div>
                      <p className="text-muted-foreground text-sm font-medium">support@naijashop.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Newsletter Section */}
              <div className="border-t border-border/50 mt-12 pt-8">
                <div className="text-center space-y-4">
                  <h4 className="text-xl font-bold text-foreground">Stay Updated</h4>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Subscribe to our newsletter for exclusive deals, new arrivals, and authentic Nigerian products delivered to your inbox.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <button className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors duration-300">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>

              {/* Copyright */}
              <div className="border-t border-border/50 mt-8 pt-8 text-center">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                  <p className="text-muted-foreground text-sm">
                    &copy; 2024 NaijaShop. All rights reserved. Made with ❤️ in Nigeria.
                  </p>
                  <div className="flex space-x-6 text-sm text-muted-foreground">
                    <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-primary transition-colors">Return Policy</a>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
