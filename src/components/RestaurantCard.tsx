'use client';

import { Restaurant } from '@/types/restaurant';
import Link from 'next/link';

interface RestaurantCardProps {
  restaurant: Restaurant;
  rank: number;
}

export default function RestaurantCard({ restaurant, rank }: RestaurantCardProps) {
  const getPriceDisplay = (price: number) => {
    if (price <= 500) return '₹';
    if (price <= 1000) return '₹₹';
    if (price <= 2000) return '₹₹₹';
    return '₹₹₹₹';
  };

  const getPriceBadgeClass = (category: string) => {
    switch (category) {
      case 'budget': return 'price-badge price-budget';
      case 'moderate': return 'price-badge price-moderate';
      case 'premium': return 'price-badge price-premium';
      case 'luxury': return 'price-badge price-luxury';
      default: return 'price-badge';
    }
  };

  return (
    <Link href={`/restaurant/${restaurant.slug}`}>
      <div className="restaurant-card group">
        {/* Image placeholder with gradient */}
        <div className="relative h-48 bg-gradient-to-br from-neutral-100 to-neutral-200 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl opacity-30">🍽️</span>
          </div>
          {/* Rank badge */}
          <div className="absolute top-3 left-3 bg-black text-white text-xs font-bold px-2 py-1 rounded-full">
            #{rank}
          </div>
          {/* Veg indicator */}
          {restaurant.isVegetarian && (
            <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-medium px-2 py-1 rounded-full">
              Pure Veg
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-lg text-neutral-900 group-hover:text-black line-clamp-1">
              {restaurant.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-yellow-500">★</span>
              <span className="font-medium text-sm">{restaurant.rating}</span>
            </div>
          </div>

          {/* Tagline */}
          <p className="text-sm text-neutral-500 mb-3 line-clamp-1">
            {restaurant.tagline}
          </p>

          {/* Cuisines */}
          <div className="flex flex-wrap gap-1 mb-3">
            {restaurant.cuisine.slice(0, 3).map((c, i) => (
              <span key={i} className="text-xs text-neutral-600 bg-neutral-100 px-2 py-1 rounded">
                {c}
              </span>
            ))}
          </div>

          {/* Location & Price */}
          <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
            <div className="flex items-center gap-1 text-sm text-neutral-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{restaurant.area}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={getPriceBadgeClass(restaurant.priceCategory)}>
                {getPriceDisplay(restaurant.priceForTwo)} • ₹{restaurant.priceForTwo} for two
              </span>
            </div>
          </div>

          {/* Famous for */}
          <div className="mt-3 pt-3 border-t border-neutral-100">
            <p className="text-xs text-neutral-400 mb-1">Famous for</p>
            <p className="text-sm text-neutral-700 line-clamp-1">
              {restaurant.famousFor.slice(0, 3).join(' • ')}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
