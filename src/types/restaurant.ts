export interface DishRecommendation {
  name: string;
  rating?: number; // 1-5 stars
  price?: number;
  isVegetarian?: boolean;
  description?: string;
}

export interface ScoreBreakdown {
  food: number;      // 1-10
  ambiance: number;  // 1-10
  service: number;   // 1-10
  value: number;     // 1-10
}

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  cuisine: string[];
  priceForTwo: number;
  actualCostForTwo: {  // NEW: Realistic pricing
    min: number;
    max: number;
    note?: string; // e.g., "with drinks" or "food only"
  };
  priceCategory: 'budget' | 'moderate' | 'premium' | 'luxury';
  rating: number;
  totalReviews: number;
  rankScore: number;

  // NEW: Score breakdown for transparency
  scores: ScoreBreakdown;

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

  // NEW: Mood/Vibe tags for smart discovery
  moods: ('romantic' | 'lively' | 'quiet' | 'trendy' | 'cozy' | 'upscale' | 'casual' | 'instagram-worthy' | 'hidden-gem' | 'legendary')[];

  // NEW: Features for smart search
  features: string[]; // e.g., "rooftop", "live music", "pet friendly", "outdoor seating", "private dining"

  highlights: string[];

  // Content
  description: string;
  famousFor: string[];

  // ENHANCED: Dish-level recommendations
  mustTryDishes: DishRecommendation[];
  skipDishes?: DishRecommendation[];

  // Legacy (keeping for compatibility)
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

  // NEW: Insider tips
  insiderTip?: string;
  bestTimeToVisit?: string;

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

export type MoodType =
  | 'romantic'
  | 'lively'
  | 'quiet'
  | 'trendy'
  | 'cozy'
  | 'upscale'
  | 'casual'
  | 'instagram-worthy'
  | 'hidden-gem'
  | 'legendary';

export interface FilterState {
  cuisine: string[];
  priceCategory: string[];
  area: string[];
  isVegetarian: boolean | null;
  goodFor: string[];
  moods: string[];
  features: string[];
  sortBy: 'rank' | 'rating' | 'priceAsc' | 'priceDesc' | 'name' | 'value';
  searchQuery: string;
}
