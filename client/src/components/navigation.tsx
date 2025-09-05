import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { ShoppingBag, ShoppingCart, Menu, X, LogIn, UserPlus, User, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getCartFromStorage, getCartItemCount } from '@/lib/cart';
import { MobileMenu } from '@/components/mobile-menu';

export function Navigation() {
  const [location] = useLocation();
  const [cartCount, setCartCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, isLoading } = useAuth();

  useEffect(() => {
    const updateCartCount = () => {
      const cart = getCartFromStorage();
      setCartCount(getCartItemCount(cart));
    };

    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    return () => window.removeEventListener('cartUpdated', updateCartCount);
  }, []);

  const navItems = [
    { path: '/', label: 'Home', testId: 'nav-home' },
    { path: '/products', label: 'Products', testId: 'nav-products' },
    { path: '/testimonials', label: 'Reviews', testId: 'nav-testimonials' },
    { path: '/cart', label: 'Cart', testId: 'nav-cart' },
    { path: '/checkout', label: 'Checkout', testId: 'nav-checkout' },
    { path: '/contact', label: 'Contact', testId: 'nav-contact' },
  ];

  return (
    <>
      <nav className="bg-card/95 backdrop-blur-md shadow-lg border-b border-border/50 sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group" data-testid="logo-link">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                <ShoppingBag className="text-white text-lg" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                NaijaShop
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-lg ${
                    location === item.path 
                      ? 'text-primary bg-primary/10' 
                      : 'text-foreground hover:text-primary hover:bg-primary/5'
                  }`}
                  data-testid={item.testId}
                >
                  {item.label}
                  {location === item.path && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
                  )}
                </Link>
              ))}
            </div>

            {/* Auth Buttons/Profile, Cart Icon & Mobile Menu Button */}
            <div className="flex items-center space-x-3">
              {/* Desktop Auth/Profile Section */}
              <div className="hidden md:flex items-center space-x-2">
                {!isLoading && (
                  <>
                    {user ? (
                      <div className="flex items-center space-x-3">
                        <Link href="/profile">
                          <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-all duration-300 cursor-pointer group">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                              <User className="h-4 w-4 text-white" />
                            </div>
                            <div className="text-sm">
                              <p className="font-medium text-foreground group-hover:text-primary transition-colors" data-testid="user-name">
                                {user.firstName} {user.lastName}
                              </p>
                              <p className="text-xs text-muted-foreground" data-testid="user-email">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={logout}
                          className="h-10 px-4 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all duration-300 group"
                          data-testid="logout-button"
                        >
                          <LogOut className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                          Sign Out
                        </Button>
                      </div>
                    ) : (
                      <>
                        <Link href="/signin">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-10 px-4 rounded-xl hover:bg-primary/10 transition-all duration-300 group"
                            data-testid="signin-button"
                          >
                            <LogIn className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                            Sign In
                          </Button>
                        </Link>
                        <Link href="/signup">
                          <Button
                            size="sm"
                            className="h-10 px-4 rounded-xl bg-primary hover:bg-primary/90 transition-all duration-300 group"
                            data-testid="signup-button"
                          >
                            <UserPlus className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                            Sign Up
                          </Button>
                        </Link>
                      </>
                    )}
                  </>
                )}
              </div>

              <Link href="/cart" className="relative group" data-testid="cart-button">
                <Button variant="ghost" size="icon" className="relative w-12 h-12 rounded-xl hover:bg-primary/10 transition-all duration-300 group-hover:scale-110">
                  <ShoppingCart className="h-6 w-6 text-foreground group-hover:text-primary transition-colors duration-300" />
                  {cartCount > 0 && (
                    <Badge 
                      className="absolute -top-1 -right-1 cart-badge text-xs h-6 w-6 flex items-center justify-center p-0 animate-pulse shadow-lg"
                      data-testid="cart-count"
                    >
                      {cartCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden w-12 h-12 rounded-xl hover:bg-primary/10 transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(true)}
                data-testid="mobile-menu-button"
              >
                <Menu className="h-6 w-6 text-foreground hover:text-primary transition-colors duration-300" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={navItems}
        currentLocation={location}
      />
    </>
  );
}
