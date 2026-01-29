export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  cuisine: string[];
  priceForTwo: number;
  priceCategory: 'budget' | 'moderate' | 'premium' | 'luxury';
  rating: number;
  totalReviews: number;
  rankScore: number; // Internal ranking score (0-100)

  // Location
  area: string;
  locality: string;
  address: string;
  city: string;
  googleMapsLink?: string;

  // Timings
  openTime: string;
  closeTime: string;
  openDays: string[];

  // Categories & Tags
  isVegetarian: boolean;
  isVegan: boolean;
  hasBar: boolean;
  tags: string[];
  goodFor: ('date' | 'family' | 'groups' | 'solo' | 'business' | 'casual')[];
  highlights: string[];

  // Content
  description: string;
  famousFor: string[];
  mustTry: string[];
  whatToAvoid?: string[];

  // Media
  images: string[];
  coverImage: string;

  // Links
  instagram?: string;
  zomatoLink?: string;
  swiggyLink?: string;
  website?: string;
  phone?: string;

  // Additional Info
  menuHighlights?: string[];
  avgWaitTime?: string;
  reservationRequired: boolean;
  parkingAvailable: boolean;

  // Source & Meta
  sources: string[];
  lastUpdated: string;
}

export interface City {
  id: string;
  name: string;
  state: string;
  isActive: boolean;
  restaurantCount: number;
}

export type CuisineType =
  | 'South Indian'
  | 'North Indian'
  | 'Chinese'
  | 'Italian'
  | 'Pan-Asian'
  | 'Japanese'
  | 'Korean'
  | 'Thai'
  | 'Continental'
  | 'Mexican'
  | 'Mediterranean'
  | 'Coastal'
  | 'Mughlai'
  | 'Biryani'
  | 'Cafe'
  | 'Bakery'
  | 'Desserts'
  | 'Street Food'
  | 'Fine Dining'
  | 'Pub & Brewery'
  | 'Multi-Cuisine';

export type AreaType =
  | 'Indiranagar'
  | 'Koramangala'
  | 'MG Road'
  | 'Whitefield'
  | 'JP Nagar'
  | 'Jayanagar'
  | 'Malleshwaram'
  | 'Basavanagudi'
  | 'HSR Layout'
  | 'Bannerghatta Road'
  | 'Sarjapur Road'
  | 'Lavelle Road'
  | 'Church Street'
  | 'Brigade Road'
  | 'Residency Road'
  | 'Yelahanka'
  | 'Electronic City'
  | 'Marathahalli'
  | 'Bellandur';

export interface FilterState {
  cuisine: string[];
  priceCategory: string[];
  area: string[];
  isVegetarian: boolean | null;
  goodFor: string[];
  sortBy: 'rank' | 'rating' | 'priceAsc' | 'priceDesc' | 'name';
}
