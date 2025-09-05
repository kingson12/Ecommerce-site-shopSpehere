import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Search, Filter, Grid3X3, List, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ProductCard } from '@/components/product-card';
import { CTASection } from '@/components/cta-section';
import { products, formatCurrency, getProductsByCategory } from '@/lib/products';
import { Product } from '@/lib/types';

const categories = ['all', 'fashion', 'electronics', 'groceries'];
const sortOptions = [
  { value: 'name', label: 'Name A-Z' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
];

export default function Products() {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
      result = getProductsByCategory(selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort products
    result.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'newest':
          return b.id - a.id; // Assuming higher ID means newer
        default:
          return 0;
      }
    });

    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, sortBy]);

  const getCategoryCount = (category: string) => {
    if (category === 'all') return products.length;
    return getProductsByCategory(category).length;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12 fade-in">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="products-title">
          All Products
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover our complete collection of authentic Nigerian fashion, cutting-edge electronics, and fresh groceries
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-6 mb-8 shadow-lg">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 rounded-xl border-border/50 bg-background/50"
              data-testid="search-products"
            />
          </div>

          {/* Controls */}
          <div className="flex flex-wrap gap-3 items-center">
            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40 h-12 rounded-xl" data-testid="category-filter">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    <div className="flex items-center justify-between w-full">
                      <span className="capitalize">{category}</span>
                      <Badge variant="secondary" className="ml-2">
                        {getCategoryCount(category)}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 h-12 rounded-xl" data-testid="sort-filter">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* View Mode Toggle */}
            <div className="flex bg-muted/50 rounded-xl p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-lg"
                data-testid="grid-view"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-lg"
                data-testid="list-view"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Active Filters Display */}
        {(searchTerm || selectedCategory !== 'all') && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/20">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {searchTerm && (
              <Badge variant="secondary" className="gap-1">
                Search: "{searchTerm}"
                <button
                  onClick={() => setSearchTerm('')}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ×
                </button>
              </Badge>
            )}
            {selectedCategory !== 'all' && (
              <Badge variant="secondary" className="gap-1 capitalize">
                {selectedCategory}
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ×
                </button>
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-foreground" data-testid="results-count">
            {filteredProducts.length} Product{filteredProducts.length !== 1 ? 's' : ''}
          </h2>
          <p className="text-muted-foreground">
            {selectedCategory !== 'all' && `in ${selectedCategory} `}
            {searchTerm && `matching "${searchTerm}"`}
          </p>
        </div>
      </div>

      {/* Products Grid/List */}
      {filteredProducts.length > 0 ? (
        <div className={`
          ${viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8' 
            : 'space-y-6'
          }
        `}>
          {filteredProducts.map((product, index) => (
            viewMode === 'grid' ? (
              <div 
                key={product.id}
                className="fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ) : (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
                <CardContent className="p-0">
                  <div className="flex flex-col sm:flex-row">
                    {/* Product Image */}
                    <div className="sm:w-48 h-48 sm:h-auto relative group">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    {/* Product Info */}
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <Badge variant="secondary" className="mb-2 capitalize">
                              {product.category}
                            </Badge>
                            <h3 className="text-xl font-bold text-foreground mb-2">
                              {product.name}
                            </h3>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">
                              {formatCurrency(product.price)}
                            </p>
                            <Badge variant={product.inStock > 0 ? "default" : "destructive"} className="mt-1">
                              {product.inStock > 0 ? `In Stock: ${product.inStock}` : 'Out of Stock'}
                            </Badge>
                          </div>
                        </div>
                        
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <Link href={`/product/${product.id}`}>
                          <Button variant="outline" className="rounded-xl">
                            View Details
                          </Button>
                        </Link>
                        <Link href={`/product/${product.id}`}>
                          <Button className="rounded-xl">
                            Add to Cart
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-4">No products found</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            We couldn't find any products matching your criteria. Try adjusting your filters or search terms.
          </p>
          <div className="space-x-4">
            <Button 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              variant="outline"
            >
              Clear Filters
            </Button>
            <Link href="/">
              <Button>Browse All Products</Button>
            </Link>
          </div>
        </div>
      )}

      {/* Load More (for future pagination) */}
      {filteredProducts.length >= 12 && (
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="rounded-full">
            Load More Products
          </Button>
        </div>
      )}

      {/* CTA Section */}
      <section className="mt-20">
        <CTASection 
          variant="primary"
          title="Found What You're Looking For?"
          subtitle="Complete your shopping experience with secure checkout and fast delivery right to your door."
          primaryButton={{ text: "View Cart", href: "/cart" }}
          secondaryButton={{ text: "Continue Shopping", href: "/" }}
        />
      </section>
    </div>
  );
}