'use client';

import { useState, useEffect, useMemo } from 'react';
import Header from '@/components/Header';
import Filters, { FilterState } from '@/components/Filters';
import RestaurantCard from '@/components/RestaurantCard';
import { restaurants } from '@/data/restaurants';
import { Restaurant } from '@/types/restaurant';

export default function Home() {
  const [city, setCity] = useState('Bangalore');
  const [filters, setFilters] = useState<FilterState>({
    cuisine: [],
    priceCategory: [],
    area: [],
    isVegetarian: null,
    goodFor: [],
    sortBy: 'rank'
  });

  // Filter and sort restaurants
  const filteredRestaurants = useMemo(() => {
    let result = [...restaurants];

    // Filter by vegetarian
    if (filters.isVegetarian === true) {
      result = result.filter(r => r.isVegetarian);
    } else if (filters.isVegetarian === false) {
      result = result.filter(r => !r.isVegetarian);
    }

    // Filter by cuisine
    if (filters.cuisine.length > 0) {
      result = result.filter(r =>
        r.cuisine.some(c => filters.cuisine.includes(c))
      );
    }

    // Filter by price category
    if (filters.priceCategory.length > 0) {
      result = result.filter(r =>
        filters.priceCategory.includes(r.priceCategory)
      );
    }

    // Filter by area
    if (filters.area.length > 0) {
      result = result.filter(r =>
        filters.area.includes(r.area)
      );
    }

    // Filter by good for
    if (filters.goodFor.length > 0) {
      result = result.filter(r =>
        r.goodFor.some(g => filters.goodFor.includes(g))
      );
    }

    // Sort
    switch (filters.sortBy) {
      case 'rank':
        result.sort((a, b) => b.rankScore - a.rankScore);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'priceAsc':
        result.sort((a, b) => a.priceForTwo - b.priceForTwo);
        break;
      case 'priceDesc':
        result.sort((a, b) => b.priceForTwo - a.priceForTwo);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [filters]);

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header city={city} onCityChange={setCity} />

      {/* Hero Section */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Top 10% Restaurants
          </h1>
          <p className="text-xl text-neutral-600 mb-2">
            in <span className="font-semibold text-black">{city}</span>
          </p>
          <p className="text-neutral-500 max-w-2xl">
            Curated from 50+ sources including food blogs, reviews, and expert recommendations.
            These are the restaurants that consistently deliver exceptional experiences.
          </p>
        </div>
      </div>

      {/* Filters */}
      <Filters
        onFilterChange={setFilters}
        totalCount={restaurants.length}
        filteredCount={filteredRestaurants.length}
      />

      {/* Restaurant Grid */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-xl font-semibold text-neutral-800 mb-2">
              No restaurants found
            </h3>
            <p className="text-neutral-500">
              Try adjusting your filters to find more options
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant, index) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                rank={index + 1}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="font-semibold">FabSpot</span>
            </div>
            <p className="text-sm text-neutral-500">
              Data aggregated from LBB, TripAdvisor, Zomato, Curly Tales, and other trusted sources
            </p>
            <p className="text-sm text-neutral-400">
              © 2024 FabSpot. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
