export interface Product {
  id: number;
  name: string;
  price: number;
  category: 'fashion' | 'electronics' | 'groceries';
  description: string;
  image: string;
  inStock: number;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  paymentMethod: 'cod' | 'card' | 'transfer';
}

export interface ContactForm {
  contactName: string;
  contactEmail: string;
  contactSubject: string;
  contactMessage: string;
}

export type ProductCategory = 'all' | 'fashion' | 'electronics' | 'groceries';
