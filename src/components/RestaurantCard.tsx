'use client';

import { Restaurant } from '@/types/restaurant';
import Link from 'next/link';
import { InlineScores } from './ScoreBreakdown';

interface RestaurantCardProps {
  restaurant: Restaurant;
  rank: number;
}

export default function RestaurantCard({ restaurant, rank }: RestaurantCardProps) {
  const getMoodEmoji = (mood: string) => {
    const moodEmojis: Record<string, string> = {
      'romantic': '🌹',
      'lively': '🎉',
      'quiet': '🤫',
      'trendy': '✨',
      'cozy': '🛋️',
      'upscale': '🥂',
      'casual': '😌',
      'instagram-worthy': '📸',
      'hidden-gem': '💎',
      'legendary': '👑',
    };
    return moodEmojis[mood] || '✨';
  };

  return (
    <Link href={`/restaurant/${restaurant.slug}`}>
      <div className="restaurant-card group h-full flex flex-col">
        {/* Image placeholder with gradient */}
        <div className="relative h-48 bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-900 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl opacity-30">🍽️</span>
          </div>
          {/* Rank badge */}
          <div className="absolute top-3 left-3 bg-black dark:bg-white text-white dark:text-black text-xs font-bold px-2 py-1 rounded-full">
            #{rank}
          </div>
          {/* Veg indicator */}
          {restaurant.isVegetarian && (
            <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-medium px-2 py-1 rounded-full">
              Pure Veg
            </div>
          )}
          {/* Mood tags */}
          {restaurant.moods.length > 0 && (
            <div className="absolute bottom-3 left-3 flex gap-1">
              {restaurant.moods.slice(0, 2).map((mood, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-1 rounded-full bg-black/60 text-white backdrop-blur-sm"
                >
                  {getMoodEmoji(mood)} {mood.replace('-', ' ')}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-lg line-clamp-1" style={{ color: 'var(--foreground)' }}>
              {restaurant.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-yellow-500">★</span>
              <span className="font-medium text-sm">{restaurant.rating}</span>
            </div>
          </div>

          {/* Tagline */}
          <p className="text-sm mb-3 line-clamp-1" style={{ color: 'var(--secondary)' }}>
            {restaurant.tagline}
          </p>

          {/* Cuisines */}
          <div className="flex flex-wrap gap-1 mb-3">
            {restaurant.cuisine.slice(0, 3).map((c, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded"
                style={{ background: 'var(--card-hover)', color: 'var(--foreground)' }}
              >
                {c}
              </span>
            ))}
          </div>

          {/* Score breakdown (NEW) */}
          <div className="mb-3">
            <InlineScores scores={restaurant.scores} />
          </div>

          {/* Location & Price */}
          <div className="flex items-center justify-between pt-3 border-t mt-auto" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-1 text-sm" style={{ color: 'var(--secondary)' }}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{restaurant.area}</span>
            </div>
            {/* Actual cost (NEW) */}
            <span className="actual-cost">
              ₹{restaurant.actualCostForTwo.min}-{restaurant.actualCostForTwo.max}
            </span>
          </div>

          {/* Must try dish preview */}
          {restaurant.mustTryDishes.length > 0 && (
            <div className="mt-3 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
              <p className="text-xs mb-1" style={{ color: 'var(--muted)' }}>Must try</p>
              <p className="text-sm line-clamp-1" style={{ color: 'var(--foreground)' }}>
                {restaurant.mustTryDishes.slice(0, 2).map(d => d.name).join(' • ')}
              </p>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
