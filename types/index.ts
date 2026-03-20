export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  priceUnit: 'jour' | 'semaine' | 'mois';
  location: string;
  category: Category;
  images: string[];
  rating: number;
  reviewCount: number;
  owner: User;
  createdAt: string;
  featured?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export type Category = 
  | 'maisons'
  | 'appartements'
  | 'voitures'
  | 'motos'
  | 'services'
  | 'equipements'
  | 'evenements'
  | 'vacances';

export interface CategoryInfo {
  id: Category;
  name: string;
  icon: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
}
