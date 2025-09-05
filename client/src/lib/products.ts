import { Product } from './types';

export const products: Product[] = [
  // Fashion Products
  {
    id: 1,
    name: "Premium Agbada",
    price: 45000,
    category: "fashion",
    description: "Traditional Nigerian formal wear with intricate embroidery",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 10
  },
  {
    id: 2,
    name: "Ankara Midi Dress",
    price: 18500,
    category: "fashion",
    description: "Contemporary design with authentic Nigerian print",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 15
  },
  {
    id: 3,
    name: "Designer Kaftan",
    price: 25600,
    category: "fashion",
    description: "Luxurious cotton kaftan with gold embellishments",
    image: "https://images.unsplash.com/photo-1506629905877-c8cd8bc04453?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 8
  },
  {
    id: 4,
    name: "Beaded Jewelry Set",
    price: 12800,
    category: "fashion",
    description: "Handcrafted traditional beaded necklace and earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 20
  },
  // Electronics Products
  {
    id: 5,
    name: "Premium Smartphone",
    price: 285000,
    category: "electronics",
    description: "Latest model with 128GB storage and dual camera",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 12
  },
  {
    id: 6,
    name: "Business Laptop",
    price: 485000,
    category: "electronics",
    description: "Intel i7 processor, 16GB RAM, perfect for professionals",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 7
  },
  {
    id: 7,
    name: "Wireless Headphones",
    price: 75000,
    category: "electronics",
    description: "Premium audio quality with noise cancellation",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 18
  },
  {
    id: 8,
    name: "Smart Fitness Watch",
    price: 125000,
    category: "electronics",
    description: "Health monitoring with GPS and water resistance",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 14
  },
  // Grocery Products
  {
    id: 9,
    name: "Premium Rice 25kg",
    price: 18500,
    category: "groceries",
    description: "High-quality long grain rice, locally sourced",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 25
  },
  {
    id: 10,
    name: "Fresh Palm Oil 4L",
    price: 8200,
    category: "groceries",
    description: "Pure red palm oil from fresh palm fruits",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 30
  },
  {
    id: 11,
    name: "Fresh Plantain (1 Bunch)",
    price: 2500,
    category: "groceries",
    description: "Sweet ripe plantains, perfect for frying",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 50
  },
  {
    id: 12,
    name: "Fresh Yam Tubers (5kg)",
    price: 6800,
    category: "groceries",
    description: "Premium quality yam tubers from Nigerian farms",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    inStock: 22
  }
];

export const getProductById = (id: number): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};

export const formatCurrency = (amount: number): string => {
  return `₦${amount.toLocaleString()}`;
};
