import { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Search, Filter, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ProductCard } from '@/components/product-card';
import { CTASection } from '@/components/cta-section';
import { products, getProductsByCategory } from '@/lib/products';
import { ProductCategory } from '@/lib/types';

// Hero slider images - using actual Nigerian product images
const heroImages = [
  {
    url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    title: "Premium Nigerian Fashion",
    subtitle: "Authentic traditional and modern clothing"
  },
  {
    url: "https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2126&q=80",
    title: "Latest Electronics",
    subtitle: "Cutting-edge technology at your fingertips"
  },
  {
    url: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
    title: "Fresh Local Groceries",
    subtitle: "Quality produce delivered to your door"
  },
  {
    url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1999&q=80",
    title: "Handcrafted Accessories",
    subtitle: "Beautiful Nigerian artisan products"
  }
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [priceRange, setPriceRange] = useState([0, 500000]);
  const [showFilters, setShowFilters] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const filteredProducts = useMemo(() => {
    let result = getProductsByCategory(selectedCategory);
    
    // Apply search filter
    if (searchQuery) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply price range filter
    result = result.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );
    
    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    
    return result;
  }, [selectedCategory, searchQuery, sortBy, priceRange]);

  const categories = [
    { id: 'all', label: 'All Products', testId: 'filter-all' },
    { id: 'fashion', label: 'Fashion', testId: 'filter-fashion' },
    { id: 'electronics', label: 'Electronics', testId: 'filter-electronics' },
    { id: 'groceries', label: 'Groceries', testId: 'filter-groceries' },
  ] as const;

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const scrollToProducts = () => {
    document.getElementById('products-section')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <div className="fade-in">
      {/* Hero Section with Image Slider */}
      <section className="hero-section relative h-screen overflow-hidden mb-20">
        {/* Background Image Slider */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover"
                data-testid={`hero-image-${index}`}
              />
              {/* Dark overlay for text readability */}
              <div className="absolute inset-0 bg-black/60"></div>
            </div>
          ))}
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group"
          data-testid="hero-prev-button"
        >
          <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group"
          data-testid="hero-next-button"
        >
          <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white scale-125' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              data-testid={`hero-indicator-${index}`}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="space-y-8 animate-fade-in">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight drop-shadow-2xl" data-testid="hero-title">
                Welcome to{' '}
                <span className="bg-gradient-to-r from-secondary to-yellow-300 bg-clip-text text-transparent">
                  NaijaShop
                </span>
              </h1>
              
              {/* Dynamic subtitle based on current slide */}
              <div className="space-y-4">
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-white/95 drop-shadow-lg transition-all duration-500">
                  {heroImages[currentSlide].title}
                </h2>
                <p className="text-xl md:text-2xl lg:text-3xl text-white/90 max-w-4xl mx-auto font-light leading-relaxed drop-shadow-lg" data-testid="hero-subtitle">
                  {heroImages[currentSlide].subtitle}
                  <br className="hidden md:block" />
                  <span className="text-lg md:text-xl">with lightning-fast delivery across Lagos and beyond</span>
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
                <Button 
                  onClick={scrollToProducts}
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-10 py-6 text-xl font-semibold rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
                  data-testid="hero-cta-button"
                >
                  Start Shopping
                </Button>
                <div className="flex items-center space-x-2 text-white/90 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Free delivery on orders ₦50,000+</span>
                </div>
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

          {/* Search and Filter Controls */}
          <div className="mb-12 space-y-6">
            {/* Search Bar */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-2xl">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search products by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg rounded-2xl border-2 border-border focus:border-primary"
                  data-testid="search-input"
                />
              </div>
            </div>

            {/* Filter and Sort Controls */}
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center space-x-2 rounded-xl"
                  data-testid="toggle-filters"
                >
                  <Filter className="h-4 w-4" />
                  <span>Filters</span>
                  {showFilters ? <SlidersHorizontal className="h-4 w-4" /> : null}
                </Button>
                
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48 rounded-xl" data-testid="sort-select">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Name (A-Z)</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="text-sm text-muted-foreground">
                Showing {filteredProducts.length} of {products.length} products
              </div>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <Card className="p-6 rounded-2xl fade-in">
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Price Range</h3>
                    <div className="space-y-4">
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={500000}
                        min={0}
                        step={1000}
                        className="w-full"
                        data-testid="price-range-slider"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>₦{priceRange[0].toLocaleString()}</span>
                        <span>₦{priceRange[1].toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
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

      {/* CTA Section */}
      <section className="mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CTASection 
            variant="gradient"
            title="Discover Amazing Products Today!"
            subtitle="Join thousands of satisfied customers shopping authentic Nigerian products with quality guarantee and fast delivery."
          />
        </div>
      </section>
    </div>
  );
}
