import { Link } from 'wouter';
import { X, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavItem {
  path: string;
  label: string;
  testId: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  currentLocation: string;
}

export function MobileMenu({ isOpen, onClose, navItems, currentLocation }: MobileMenuProps) {
  if (!isOpen) return null;

  const handleNavClick = () => {
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
        onClick={onClose}
        data-testid="mobile-menu-overlay"
      />
      
      {/* Menu */}
      <div className={`mobile-menu fixed inset-y-0 left-0 w-64 bg-card shadow-xl z-50 md:hidden ${isOpen ? 'open' : ''}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <ShoppingBag className="text-primary-foreground text-sm" />
              </div>
              <span className="text-xl font-bold text-primary">NaijaShop</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="close-mobile-menu"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          <nav className="space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={handleNavClick}
                className={`block w-full text-left py-3 px-4 text-foreground hover:bg-muted hover:text-primary rounded-lg transition-all duration-200 font-medium ${
                  currentLocation === item.path ? 'bg-muted text-primary' : ''
                }`}
                data-testid={`mobile-${item.testId}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
