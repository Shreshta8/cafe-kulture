export type CategoryId = 'all' | 'ck-signature-coffee' | 'classic-coffee' | 'crepes' | 'non-coffee' | 'cocktails' | 'beers-wines' | 'coffee' | 'brunch' | 'burgers' | 'pasta' | 'mains' | 'desserts' | 'mocktails';

export interface CocktailParticle {
  emoji: string;
  name: string;
  x: number;
  y: number;
  size?: number;
  duration?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  description: string;
  image: string;
  isChefSignature?: boolean;
  isPopular?: boolean;
  dietary?: ('Vegan' | 'Vegetarian' | 'Gluten-Free' | 'Dairy-Free' | 'Contains Nuts' | 'Best Seller 🌸' | 'Happy Hour ₱299' | string)[];
  pairing?: string;
  prepTime?: string;
  calories?: number;
  ingredients?: string[];
  flavorNotes?: string[];
  sweetnessLevel?: number;
  glowColor?: string;
  accentColor?: string;
  particles?: CocktailParticle[];
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  tagline: string;
  description: string;
  image: string;
  itemCount: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'interiors' | 'coffee' | 'dishes' | 'desserts' | 'moments';
  image: string;
  caption: string;
  locationTag: string;
  likes: number;
  story?: string;
  aspectRatio?: 'portrait' | 'tall' | 'square' | 'wide' | 'editorial';
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  favoriteDish?: string;
}

export interface ReservationData {
  date: string;
  time: string;
  guests: number;
  location?: string;
  seatingArea: 'Main Dining Hall' | 'Sunlit Garden Terrace' | 'Espresso Bar' | 'Cozy Private Booth';
  occasion: string;
  name: string;
  email: string;
  phone: string;
  specialRequests?: string;
  preSelectedDishes?: string[];
}

export interface ExperienceHighlight {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge: string;
  stats: { label: string; value: string }[];
}
