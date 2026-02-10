'use client';

import { useState } from 'react';
import { Restaurant } from '@/types/restaurant';
import Link from 'next/link';

interface SurpriseMeProps {
  restaurants: Restaurant[];
  filters?: {
    priceCategory?: string[];
    isVegetarian?: boolean | null;
    moods?: string[];
  };
}

export default function SurpriseMe({ restaurants, filters }: SurpriseMeProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [showResult, setShowResult] = useState(false);

  const getFilteredRestaurants = () => {
    let filtered = [...restaurants];

    if (filters?.priceCategory && filters.priceCategory.length > 0) {
      filtered = filtered.filter(r => filters.priceCategory!.includes(r.priceCategory));
    }

    if (filters?.isVegetarian === true) {
      filtered = filtered.filter(r => r.isVegetarian);
    } else if (filters?.isVegetarian === false) {
      filtered = filtered.filter(r => !r.isVegetarian);
    }

    if (filters?.moods && filters.moods.length > 0) {
      filtered = filtered.filter(r =>
        r.moods.some(m => filters.moods!.includes(m))
      );
    }

    return filtered.length > 0 ? filtered : restaurants;
  };

  const handleSurprise = () => {
    setIsSpinning(true);
    setShowResult(false);

    const eligibleRestaurants = getFilteredRestaurants();

    // Simulate spinning animation
    let spins = 0;
    const maxSpins = 15;
    const spinInterval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * eligibleRestaurants.length);
      setSelectedRestaurant(eligibleRestaurants[randomIndex]);
      spins++;

      if (spins >= maxSpins) {
        clearInterval(spinInterval);
        setIsSpinning(false);
        setShowResult(true);
      }
    }, 100);
  };

  const handleClose = () => {
    setShowResult(false);
    setSelectedRestaurant(null);
  };

  return (
    <>
      <button
        onClick={handleSurprise}
        disabled={isSpinning}
        className="surprise-btn flex items-center gap-2"
      >
        <span className={`text-xl ${isSpinning ? 'animate-spin' : ''}`}>
          {isSpinning ? '🎰' : '🎲'}
        </span>
        <span>{isSpinning ? 'Finding...' : 'Surprise Me!'}</span>
      </button>

      {/* Result Modal */}
      {showResult && selectedRestaurant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <div
            className="relative w-full max-w-md rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in duration-300"
            style={{ background: 'var(--card)' }}
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Confetti emoji */}
            <div className="text-center mb-4">
              <span className="text-5xl">🎉</span>
            </div>

            {/* Restaurant info */}
            <div className="text-center mb-6">
              <p className="text-sm text-neutral-500 mb-2">Your lucky pick is...</p>
              <h3 className="text-2xl font-bold mb-2">{selectedRestaurant.name}</h3>
              <p className="text-neutral-500 mb-3">{selectedRestaurant.tagline}</p>

              {/* Quick info */}
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                <span className="text-xs px-2 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800">
                  {selectedRestaurant.cuisine[0]}
                </span>
                <span className="text-xs px-2 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800">
                  {selectedRestaurant.area}
                </span>
                <span className="text-xs px-2 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800">
                  ₹{selectedRestaurant.actualCostForTwo.min}-{selectedRestaurant.actualCostForTwo.max} for two
                </span>
              </div>

              {/* Scores */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-500">{selectedRestaurant.scores.food}</div>
                  <div className="text-xs text-neutral-500">Food</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-500">{selectedRestaurant.scores.ambiance}</div>
                  <div className="text-xs text-neutral-500">Vibe</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-500">{selectedRestaurant.scores.service}</div>
                  <div className="text-xs text-neutral-500">Service</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-amber-500">{selectedRestaurant.scores.value}</div>
                  <div className="text-xs text-neutral-500">Value</div>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-center gap-1 mb-4">
                <span className="text-yellow-500">★</span>
                <span className="font-semibold">{selectedRestaurant.rating}</span>
                <span className="text-neutral-400 text-sm">
                  ({selectedRestaurant.totalReviews.toLocaleString()} reviews)
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleSurprise}
                className="flex-1 px-4 py-3 rounded-xl border font-medium"
                style={{ borderColor: 'var(--border)' }}
              >
                🎲 Try Again
              </button>
              <Link
                href={`/restaurant/${selectedRestaurant.slug}`}
                className="flex-1 px-4 py-3 rounded-xl bg-black text-white font-medium text-center dark:bg-white dark:text-black"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
