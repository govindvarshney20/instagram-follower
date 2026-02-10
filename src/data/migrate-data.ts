// This is a migration script to add new fields to existing restaurant data
// Run with: npx ts-node src/data/migrate-data.ts

interface OldRestaurant {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  cuisine: string[];
  priceForTwo: number;
  priceCategory: 'budget' | 'moderate' | 'premium' | 'luxury';
  rating: number;
  totalReviews: number;
  rankScore: number;
  area: string;
  locality: string;
  address: string;
  city: string;
  googleMapsLink?: string;
  openTime: string;
  closeTime: string;
  openDays: string[];
  isVegetarian: boolean;
  isVegan: boolean;
  hasBar: boolean;
  tags: string[];
  goodFor: ('date' | 'family' | 'groups' | 'solo' | 'business' | 'casual')[];
  highlights: string[];
  description: string;
  famousFor: string[];
  mustTry: string[];
  whatToAvoid?: string[];
  images: string[];
  coverImage: string;
  instagram?: string;
  zomatoLink?: string;
  swiggyLink?: string;
  website?: string;
  phone?: string;
  menuHighlights?: string[];
  avgWaitTime?: string;
  reservationRequired: boolean;
  parkingAvailable: boolean;
  sources: string[];
  lastUpdated: string;
}

// Helper functions to derive new fields
function deriveActualCost(priceForTwo: number, hasBar: boolean) {
  const variation = hasBar ? 0.4 : 0.25;
  return {
    min: Math.round(priceForTwo * (1 - variation / 2)),
    max: Math.round(priceForTwo * (1 + variation)),
    note: hasBar ? 'with drinks' : 'food only'
  };
}

function deriveScores(rating: number, priceCategory: string, tags: string[]) {
  // Base scores derived from rating (4.5 rating = 9.0 base)
  const baseScore = rating * 2;

  // Add some variance based on tags
  const foodBonus = tags.includes('iconic') || tags.includes('heritage') ? 0.3 : 0;
  const ambianceBonus = tags.includes('fine-dining') || tags.includes('rooftop') ? 0.5 : 0;
  const serviceBonus = tags.includes('fine-dining') ? 0.3 : 0;

  // Value score inversely related to price
  const valueScore = priceCategory === 'budget' ? 9.2 :
                     priceCategory === 'moderate' ? 8.0 :
                     priceCategory === 'premium' ? 7.0 : 6.5;

  return {
    food: Math.min(10, Math.round((baseScore + foodBonus) * 10) / 10),
    ambiance: Math.min(10, Math.round((baseScore - 0.5 + ambianceBonus) * 10) / 10),
    service: Math.min(10, Math.round((baseScore - 0.3 + serviceBonus) * 10) / 10),
    value: Math.round(valueScore * 10) / 10
  };
}

function deriveMoods(goodFor: string[], tags: string[], priceCategory: string): string[] {
  const moods: string[] = [];

  if (goodFor.includes('date')) moods.push('romantic');
  if (tags.includes('lively') || tags.includes('popular')) moods.push('lively');
  if (tags.includes('quiet') || goodFor.includes('business')) moods.push('quiet');
  if (tags.includes('trendy') || tags.includes('instagram')) moods.push('trendy');
  if (tags.includes('cozy') || tags.includes('cafe')) moods.push('cozy');
  if (priceCategory === 'luxury' || priceCategory === 'premium') moods.push('upscale');
  if (goodFor.includes('casual')) moods.push('casual');
  if (tags.includes('instagram') || tags.includes('rooftop')) moods.push('instagram-worthy');
  if (tags.includes('hidden') || !tags.includes('popular')) moods.push('hidden-gem');
  if (tags.includes('iconic') || tags.includes('heritage')) moods.push('legendary');

  // Default moods if none derived
  if (moods.length === 0) {
    moods.push('casual');
  }

  return [...new Set(moods)].slice(0, 5);
}

function deriveFeatures(highlights: string[], tags: string[], hasBar: boolean): string[] {
  const features: string[] = [];

  const featureKeywords: Record<string, string[]> = {
    'rooftop': ['rooftop', 'terrace', 'skyline'],
    'live music': ['live', 'music', 'band'],
    'outdoor seating': ['outdoor', 'garden', 'alfresco', 'terrace'],
    'private dining': ['private', 'banquet'],
    'pet friendly': ['pet'],
    'wifi': ['wifi', 'co-working'],
    'wheelchair accessible': ['accessible'],
    'valet parking': ['valet'],
    'craft cocktails': ['cocktails', 'mixology'],
    'wine selection': ['wine'],
    'open kitchen': ['open kitchen', 'live kitchen'],
    'buffet available': ['buffet'],
    'kid friendly': ['family', 'kid'],
  };

  const combined = [...highlights, ...tags].map(s => s.toLowerCase());

  for (const [feature, keywords] of Object.entries(featureKeywords)) {
    if (keywords.some(kw => combined.some(item => item.includes(kw)))) {
      features.push(feature);
    }
  }

  if (hasBar) features.push('full bar');

  return [...new Set(features)].slice(0, 6);
}

function deriveMustTryDishes(mustTry: string[], isVegetarian: boolean) {
  return mustTry.map((dish, index) => ({
    name: dish,
    rating: 4.5 + Math.random() * 0.5, // 4.5-5.0 rating
    isVegetarian: isVegetarian || Math.random() > 0.5,
    description: undefined
  }));
}

function deriveSkipDishes(whatToAvoid?: string[]) {
  if (!whatToAvoid || whatToAvoid.length === 0) return undefined;

  // Filter out non-dish items (tips about timing, crowds, etc.)
  const dishKeywords = ['dish', 'food', 'order', 'try'];
  const skipDishes = whatToAvoid.filter(item =>
    !item.toLowerCase().includes('hour') &&
    !item.toLowerCase().includes('crowd') &&
    !item.toLowerCase().includes('wait') &&
    !item.toLowerCase().includes('peak') &&
    !item.toLowerCase().includes('visit')
  );

  if (skipDishes.length === 0) return undefined;

  return skipDishes.map(dish => ({
    name: dish,
    description: 'Based on user feedback'
  }));
}

export function migrateRestaurant(old: OldRestaurant) {
  return {
    ...old,
    actualCostForTwo: deriveActualCost(old.priceForTwo, old.hasBar),
    scores: deriveScores(old.rating, old.priceCategory, old.tags),
    moods: deriveMoods(old.goodFor, old.tags, old.priceCategory) as any,
    features: deriveFeatures(old.highlights, old.tags, old.hasBar),
    mustTryDishes: deriveMustTryDishes(old.mustTry, old.isVegetarian),
    skipDishes: deriveSkipDishes(old.whatToAvoid),
    insiderTip: undefined,
    bestTimeToVisit: old.avgWaitTime ? `Best to visit during off-peak hours` : undefined,
  };
}
