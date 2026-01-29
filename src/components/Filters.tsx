'use client';

import { useState } from 'react';

interface FiltersProps {
  onFilterChange: (filters: FilterState) => void;
  totalCount: number;
  filteredCount: number;
}

export interface FilterState {
  cuisine: string[];
  priceCategory: string[];
  area: string[];
  isVegetarian: boolean | null;
  goodFor: string[];
  sortBy: 'rank' | 'rating' | 'priceAsc' | 'priceDesc' | 'name';
}

const CUISINES = [
  'South Indian', 'North Indian', 'Pan-Asian', 'Italian', 'Chinese',
  'Thai', 'Continental', 'Pub & Brewery', 'Biryani', 'Coastal',
  'Cafe', 'Mexican', 'Japanese', 'Korean', 'Mediterranean'
];

const AREAS = [
  'Indiranagar', 'Koramangala', 'MG Road', 'Whitefield', 'Jayanagar',
  'Malleshwaram', 'Basavanagudi', 'HSR Layout', 'Lavelle Road',
  'Church Street', 'Residency Road', 'Sarjapur Road', 'JP Nagar'
];

const GOOD_FOR = [
  { id: 'date', label: 'Date Night' },
  { id: 'family', label: 'Family' },
  { id: 'groups', label: 'Groups' },
  { id: 'solo', label: 'Solo' },
  { id: 'business', label: 'Business' },
  { id: 'casual', label: 'Casual' }
];

const PRICE_CATEGORIES = [
  { id: 'budget', label: 'Budget (< ₹500)' },
  { id: 'moderate', label: 'Moderate (₹500-1500)' },
  { id: 'premium', label: 'Premium (₹1500-3000)' },
  { id: 'luxury', label: 'Luxury (> ₹3000)' }
];

export default function Filters({ onFilterChange, totalCount, filteredCount }: FiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    cuisine: [],
    priceCategory: [],
    area: [],
    isVegetarian: null,
    goodFor: [],
    sortBy: 'rank'
  });

  const [showMoreCuisines, setShowMoreCuisines] = useState(false);
  const [showMoreAreas, setShowMoreAreas] = useState(false);

  const updateFilter = (key: keyof FilterState, value: string | boolean | null) => {
    const newFilters = { ...filters };

    if (key === 'isVegetarian') {
      newFilters.isVegetarian = value as boolean | null;
    } else if (key === 'sortBy') {
      newFilters.sortBy = value as FilterState['sortBy'];
    } else {
      const arr = newFilters[key] as string[];
      if (arr.includes(value as string)) {
        (newFilters[key] as string[]) = arr.filter(v => v !== value);
      } else {
        (newFilters[key] as string[]) = [...arr, value as string];
      }
    }

    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const resetFilters: FilterState = {
      cuisine: [],
      priceCategory: [],
      area: [],
      isVegetarian: null,
      goodFor: [],
      sortBy: 'rank'
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const hasActiveFilters = filters.cuisine.length > 0 ||
    filters.priceCategory.length > 0 ||
    filters.area.length > 0 ||
    filters.isVegetarian !== null ||
    filters.goodFor.length > 0;

  const displayedCuisines = showMoreCuisines ? CUISINES : CUISINES.slice(0, 8);
  const displayedAreas = showMoreAreas ? AREAS : AREAS.slice(0, 6);

  return (
    <div className="bg-white border-b border-neutral-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* Top row: Sort and result count */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <span className="text-sm text-neutral-600">
              Showing <span className="font-semibold text-black">{filteredCount}</span> of {totalCount} restaurants
            </span>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Clear all filters
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-neutral-600">Sort by:</label>
            <select
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value)}
              className="text-sm border border-neutral-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-black"
            >
              <option value="rank">Ranking</option>
              <option value="rating">Rating</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        {/* Filter rows */}
        <div className="space-y-3">
          {/* Veg/Non-Veg & Good For */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-neutral-500 uppercase tracking-wide mr-2">Type:</span>
            <button
              onClick={() => updateFilter('isVegetarian', filters.isVegetarian === true ? null : true)}
              className={`filter-pill ${filters.isVegetarian === true ? 'active' : ''}`}
            >
              🥬 Veg Only
            </button>
            <button
              onClick={() => updateFilter('isVegetarian', filters.isVegetarian === false ? null : false)}
              className={`filter-pill ${filters.isVegetarian === false ? 'active' : ''}`}
            >
              🍗 Non-Veg
            </button>

            <span className="text-neutral-300 mx-2">|</span>
            <span className="text-xs font-medium text-neutral-500 uppercase tracking-wide mr-2">Good for:</span>
            {GOOD_FOR.map(item => (
              <button
                key={item.id}
                onClick={() => updateFilter('goodFor', item.id)}
                className={`filter-pill ${filters.goodFor.includes(item.id) ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Price */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-neutral-500 uppercase tracking-wide mr-2">Price:</span>
            {PRICE_CATEGORIES.map(item => (
              <button
                key={item.id}
                onClick={() => updateFilter('priceCategory', item.id)}
                className={`filter-pill ${filters.priceCategory.includes(item.id) ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Cuisine */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-neutral-500 uppercase tracking-wide mr-2">Cuisine:</span>
            {displayedCuisines.map(cuisine => (
              <button
                key={cuisine}
                onClick={() => updateFilter('cuisine', cuisine)}
                className={`filter-pill ${filters.cuisine.includes(cuisine) ? 'active' : ''}`}
              >
                {cuisine}
              </button>
            ))}
            {CUISINES.length > 8 && (
              <button
                onClick={() => setShowMoreCuisines(!showMoreCuisines)}
                className="text-sm text-neutral-500 hover:text-black font-medium"
              >
                {showMoreCuisines ? 'Show less' : `+${CUISINES.length - 8} more`}
              </button>
            )}
          </div>

          {/* Area */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-neutral-500 uppercase tracking-wide mr-2">Area:</span>
            {displayedAreas.map(area => (
              <button
                key={area}
                onClick={() => updateFilter('area', area)}
                className={`filter-pill ${filters.area.includes(area) ? 'active' : ''}`}
              >
                {area}
              </button>
            ))}
            {AREAS.length > 6 && (
              <button
                onClick={() => setShowMoreAreas(!showMoreAreas)}
                className="text-sm text-neutral-500 hover:text-black font-medium"
              >
                {showMoreAreas ? 'Show less' : `+${AREAS.length - 6} more`}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
