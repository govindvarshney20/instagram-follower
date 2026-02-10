'use client';

import { useState, useMemo } from 'react';
import Header from '@/components/Header';
import Filters, { FilterState } from '@/components/Filters';
import RestaurantCard from '@/components/RestaurantCard';
import SmartSearch from '@/components/SmartSearch';
import SurpriseMe from '@/components/SurpriseMe';
import { restaurants } from '@/data/restaurants';
import { Restaurant } from '@/types/restaurant';

export default function Home() {
  const [city, setCity] = useState('Bangalore');
  const [searchResults, setSearchResults] = useState<Restaurant[] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    cuisine: [],
    priceCategory: [],
    area: [],
    isVegetarian: null,
    goodFor: [],
    moods: [],
    features: [],
    sortBy: 'rank',
    searchQuery: ''
  });

  // Handle smart search results
  const handleSearch = (query: string, results: Restaurant[]) => {
    setSearchQuery(query);
    setSearchResults(query ? results : null);
  };

  // Filter and sort restaurants
  const filteredRestaurants = useMemo(() => {
    // If there's a search query, use search results as base
    let result = searchResults !== null ? [...searchResults] : [...restaurants];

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

    // Filter by moods (NEW)
    if (filters.moods.length > 0) {
      result = result.filter(r =>
        r.moods.some(m => filters.moods.includes(m))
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
      case 'value':
        result.sort((a, b) => b.scores.value - a.scores.value);
        break;
      case 'priceAsc':
        result.sort((a, b) => a.actualCostForTwo.min - b.actualCostForTwo.min);
        break;
      case 'priceDesc':
        result.sort((a, b) => b.actualCostForTwo.max - a.actualCostForTwo.max);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [filters, searchResults]);

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Header city={city} onCityChange={setCity} />

      {/* Hero Section with Smart Search */}
      <div className="border-b" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>
                Discover {city}&apos;s Finest
              </h1>
              <p className="text-xl mb-2" style={{ color: 'var(--secondary)' }}>
                Top <span className="font-semibold" style={{ color: 'var(--foreground)' }}>10%</span> restaurants, ranked by real experiences
              </p>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                Curated from 50+ sources including LBB, TripAdvisor, Zomato & expert reviews
              </p>
            </div>

            {/* Surprise Me Button */}
            <div className="flex-shrink-0">
              <SurpriseMe
                restaurants={restaurants}
                filters={{
                  priceCategory: filters.priceCategory,
                  isVegetarian: filters.isVegetarian,
                  moods: filters.moods
                }}
              />
            </div>
          </div>

          {/* Smart Search */}
          <SmartSearch
            restaurants={restaurants}
            onSearch={handleSearch}
          />

          {/* Search query indicator */}
          {searchQuery && (
            <div className="mt-4 flex items-center gap-2">
              <span className="text-sm" style={{ color: 'var(--secondary)' }}>
                Showing results for:
              </span>
              <span
                className="text-sm font-medium px-3 py-1 rounded-full"
                style={{ background: 'var(--card-hover)', color: 'var(--foreground)' }}
              >
                &quot;{searchQuery}&quot;
              </span>
              <button
                onClick={() => handleSearch('', restaurants)}
                className="text-sm text-red-500 hover:text-red-600"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <Filters
        onFilterChange={setFilters}
        totalCount={searchResults !== null ? searchResults.length : restaurants.length}
        filteredCount={filteredRestaurants.length}
      />

      {/* Restaurant Grid */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--foreground)' }}>
              No restaurants found
            </h3>
            <p className="mb-6" style={{ color: 'var(--secondary)' }}>
              Try adjusting your filters or search query
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSearchResults(null);
                setFilters({
                  cuisine: [],
                  priceCategory: [],
                  area: [],
                  isVegetarian: null,
                  goodFor: [],
                  moods: [],
                  features: [],
                  sortBy: 'rank',
                  searchQuery: ''
                });
              }}
              className="px-6 py-3 rounded-full font-medium"
              style={{ background: 'var(--foreground)', color: 'var(--background)' }}
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <>
            {/* Results summary */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm" style={{ color: 'var(--secondary)' }}>
                {filteredRestaurants.length === 1
                  ? '1 restaurant found'
                  : `${filteredRestaurants.length} restaurants found`}
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRestaurants.map((restaurant, index) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  rank={index + 1}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t mt-16" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-pink-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="font-semibold" style={{ color: 'var(--foreground)' }}>FabSpot</span>
            </div>
            <p className="text-sm text-center" style={{ color: 'var(--secondary)' }}>
              Data aggregated from LBB, TripAdvisor, Zomato, Curly Tales, and other trusted sources
            </p>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              © 2024 FabSpot. All rights reserved.
            </p>
          </div>

          {/* Feature highlights */}
          <div className="mt-8 pt-8 border-t flex flex-wrap justify-center gap-6 text-sm" style={{ borderColor: 'var(--border)', color: 'var(--secondary)' }}>
            <span>✨ Smart Search</span>
            <span>🎲 Surprise Me</span>
            <span>🌙 Dark Mode</span>
            <span>📱 Works Offline</span>
            <span>📊 Score Breakdown</span>
            <span>💰 Real Prices</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
