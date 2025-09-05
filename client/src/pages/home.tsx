import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { products, getProductsByCategory } from '@/lib/products';
import { ProductCategory } from '@/lib/types';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const filteredProducts = getProductsByCategory(selectedCategory);

  const categories = [
    { id: 'all', label: 'All Products', testId: 'filter-all' },
    { id: 'fashion', label: 'Fashion', testId: 'filter-fashion' },
    { id: 'electronics', label: 'Electronics', testId: 'filter-electronics' },
    { id: 'groceries', label: 'Groceries', testId: 'filter-groceries' },
  ] as const;

  const scrollToProducts = () => {
    document.getElementById('products-section')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero-section py-24 lg:py-32 mb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight" data-testid="hero-title">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-secondary to-yellow-300 bg-clip-text text-transparent">
                NaijaShop
              </span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-white/95 max-w-4xl mx-auto font-light leading-relaxed" data-testid="hero-subtitle">
              Your premium destination for authentic Nigerian products
              <br className="hidden md:block" />
              with lightning-fast delivery across Lagos and beyond
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
              <Button 
                onClick={scrollToProducts}
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-10 py-6 text-xl font-semibold rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
                data-testid="hero-cta-button"
              >
                Start Shopping
              </Button>
              <div className="flex items-center space-x-2 text-white/80">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Free delivery on orders ₦50,000+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products-section" className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 relative" data-testid="products-title">
                Featured Products
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
              </h2>
            </div>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed" data-testid="products-subtitle">
              Discover our carefully curated selection of premium Nigerian products, from traditional fashion to modern electronics
            </p>
          </div>

          {/* Product Categories Filter */}
          <div className="flex justify-center mb-12">
            <div className="bg-card p-2 rounded-2xl shadow-lg border border-border">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    variant={selectedCategory === category.id ? "default" : "ghost"}
                    className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      selectedCategory === category.id 
                        ? 'bg-primary text-primary-foreground shadow-lg scale-105' 
                        : 'text-muted-foreground hover:bg-primary/10 hover:text-primary hover:scale-105'
                    }`}
                    data-testid={category.testId}
                  >
                    {category.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10"
            data-testid="products-grid"
          >
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          
          {/* Category Stats */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center space-x-2 text-muted-foreground">
              <span className="text-sm">Showing</span>
              <span className="font-semibold text-primary">{filteredProducts.length}</span>
              <span className="text-sm">
                {selectedCategory === 'all' ? 'premium products' : `${selectedCategory} items`}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
