import { Restaurant, DishRecommendation, ScoreBreakdown } from '@/types/restaurant';
import { restaurantsRaw } from './restaurants-raw';

// Helper functions to derive new fields from existing data

function deriveActualCost(priceForTwo: number, hasBar: boolean) {
  const variation = hasBar ? 0.4 : 0.25;
  return {
    min: Math.round(priceForTwo * (1 - variation / 2)),
    max: Math.round(priceForTwo * (1 + variation)),
    note: hasBar ? 'with drinks' : 'food only'
  };
}

function deriveScores(rating: number, priceCategory: string, tags: string[]): ScoreBreakdown {
  const baseScore = rating * 2;
  const foodBonus = tags.includes('iconic') || tags.includes('heritage') ? 0.3 : 0;
  const ambianceBonus = tags.includes('fine-dining') || tags.includes('rooftop') ? 0.5 : 0;
  const serviceBonus = tags.includes('fine-dining') ? 0.3 : 0;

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

type MoodType = 'romantic' | 'lively' | 'quiet' | 'trendy' | 'cozy' | 'upscale' | 'casual' | 'instagram-worthy' | 'hidden-gem' | 'legendary';

function deriveMoods(goodFor: string[], tags: string[], priceCategory: string): MoodType[] {
  const moods: MoodType[] = [];

  if (goodFor.includes('date')) moods.push('romantic');
  if (tags.includes('lively') || tags.includes('popular')) moods.push('lively');
  if (tags.includes('quiet') || goodFor.includes('business')) moods.push('quiet');
  if (tags.includes('trendy') || tags.includes('instagram')) moods.push('trendy');
  if (tags.includes('cozy') || tags.includes('cafe')) moods.push('cozy');
  if (priceCategory === 'luxury' || priceCategory === 'premium') moods.push('upscale');
  if (goodFor.includes('casual')) moods.push('casual');
  if (tags.includes('instagram') || tags.includes('rooftop')) moods.push('instagram-worthy');
  if (!tags.includes('popular') && !tags.includes('iconic')) moods.push('hidden-gem');
  if (tags.includes('iconic') || tags.includes('heritage')) moods.push('legendary');

  if (moods.length === 0) {
    moods.push('casual');
  }

  // Remove duplicates and limit
  return [...new Set(moods)].slice(0, 5);
}

function deriveFeatures(highlights: string[], tags: string[], hasBar: boolean): string[] {
  const features: string[] = [];

  const featureKeywords: Record<string, string[]> = {
    'rooftop': ['rooftop', 'terrace', 'skyline'],
    'live music': ['live', 'music', 'band'],
    'outdoor seating': ['outdoor', 'garden', 'alfresco', 'patio'],
    'private dining': ['private', 'banquet'],
    'wifi': ['wifi', 'co-working'],
    'craft cocktails': ['cocktails', 'mixology'],
    'wine selection': ['wine'],
    'open kitchen': ['open kitchen', 'live kitchen'],
    'kid friendly': ['family', 'kid'],
    'craft beer': ['brewery', 'craft beer', 'craft-beer'],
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

function deriveMustTryDishes(mustTry: string[], isVegetarian: boolean): DishRecommendation[] {
  // Use deterministic ratings based on index to avoid hydration mismatch
  return mustTry.map((dish, index) => ({
    name: dish,
    rating: 4.5 + (index % 5) * 0.1,
    isVegetarian: isVegetarian,
  }));
}

function deriveSkipDishes(whatToAvoid?: string[]): DishRecommendation[] | undefined {
  if (!whatToAvoid || whatToAvoid.length === 0) return undefined;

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

// Migrate raw restaurant data to new format
export const restaurants: Restaurant[] = restaurantsRaw.map((raw: any) => ({
  ...raw,
  actualCostForTwo: deriveActualCost(raw.priceForTwo, raw.hasBar),
  scores: deriveScores(raw.rating, raw.priceCategory, raw.tags),
  moods: deriveMoods(raw.goodFor, raw.tags, raw.priceCategory),
  features: deriveFeatures(raw.highlights, raw.tags, raw.hasBar),
  mustTryDishes: deriveMustTryDishes(raw.mustTry, raw.isVegetarian),
  skipDishes: deriveSkipDishes(raw.whatToAvoid),
  insiderTip: raw.avgWaitTime ? `Pro tip: ${raw.avgWaitTime}` : undefined,
  bestTimeToVisit: raw.avgWaitTime ? 'Visit during off-peak hours for shorter wait times' : undefined,
}));

// Helper to get unique values for filters
export const uniqueCuisines = [...new Set(restaurants.flatMap(r => r.cuisine))].sort();
export const uniqueAreas = [...new Set(restaurants.map(r => r.area))].sort();
export const uniqueMoods = [...new Set(restaurants.flatMap(r => r.moods))];
export const uniqueFeatures = [...new Set(restaurants.flatMap(r => r.features))].sort();
