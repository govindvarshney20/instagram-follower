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
  moods: string[];
  features: string[];
  sortBy: 'rank' | 'rating' | 'priceAsc' | 'priceDesc' | 'name' | 'value';
  searchQuery: string;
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
  { id: 'date', label: 'Date Night', emoji: '💕' },
  { id: 'family', label: 'Family', emoji: '👨‍👩‍👧‍👦' },
  { id: 'groups', label: 'Groups', emoji: '👥' },
  { id: 'solo', label: 'Solo', emoji: '🧘' },
  { id: 'business', label: 'Business', emoji: '💼' },
  { id: 'casual', label: 'Casual', emoji: '😌' }
];

const MOODS = [
  { id: 'romantic', label: 'Romantic', emoji: '🌹' },
  { id: 'lively', label: 'Lively', emoji: '🎉' },
  { id: 'quiet', label: 'Quiet', emoji: '🤫' },
  { id: 'trendy', label: 'Trendy', emoji: '✨' },
  { id: 'cozy', label: 'Cozy', emoji: '🛋️' },
  { id: 'upscale', label: 'Upscale', emoji: '🥂' },
  { id: 'instagram-worthy', label: 'Instagrammable', emoji: '📸' },
  { id: 'hidden-gem', label: 'Hidden Gem', emoji: '💎' },
  { id: 'legendary', label: 'Legendary', emoji: '👑' }
];

const PRICE_CATEGORIES = [
  { id: 'budget', label: '< ₹500', emoji: '💚' },
  { id: 'moderate', label: '₹500-1500', emoji: '💙' },
  { id: 'premium', label: '₹1500-3000', emoji: '💜' },
  { id: 'luxury', label: '> ₹3000', emoji: '💛' }
];

export default function Filters({ onFilterChange, totalCount, filteredCount }: FiltersProps) {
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

  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const updateFilter = (key: keyof FilterState, value: string | boolean | null) => {
    const newFilters = { ...filters };

    if (key === 'isVegetarian') {
      newFilters.isVegetarian = value as boolean | null;
    } else if (key === 'sortBy') {
      newFilters.sortBy = value as FilterState['sortBy'];
    } else if (key === 'searchQuery') {
      newFilters.searchQuery = value as string;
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
      moods: [],
      features: [],
      sortBy: 'rank',
      searchQuery: ''
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const hasActiveFilters = filters.cuisine.length > 0 ||
    filters.priceCategory.length > 0 ||
    filters.area.length > 0 ||
    filters.isVegetarian !== null ||
    filters.goodFor.length > 0 ||
    filters.moods.length > 0;

  const activeFilterCount =
    filters.cuisine.length +
    filters.priceCategory.length +
    filters.area.length +
    (filters.isVegetarian !== null ? 1 : 0) +
    filters.goodFor.length +
    filters.moods.length;

  return (
    <div className="glass border-b sticky top-0 z-40" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* Top row: Result count, Sort, Clear */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <span className="text-sm" style={{ color: 'var(--secondary)' }}>
              Showing <span className="font-semibold" style={{ color: 'var(--foreground)' }}>{filteredCount}</span> of {totalCount}
            </span>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-red-500 hover:text-red-600 font-medium flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear ({activeFilterCount})
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm" style={{ color: 'var(--secondary)' }}>Sort:</label>
            <select
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value)}
              className="text-sm border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              style={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--foreground)' }}
            >
              <option value="rank">Top Ranked</option>
              <option value="rating">Highest Rated</option>
              <option value="value">Best Value</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {/* Mood-based quick filters (NEW) */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
              What's the vibe?
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {MOODS.map(mood => (
              <button
                key={mood.id}
                onClick={() => updateFilter('moods', mood.id)}
                className={`mood-pill ${filters.moods.includes(mood.id) ? 'active' : ''}`}
              >
                <span className="mr-1">{mood.emoji}</span>
                {mood.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filter rows */}
        <div className="space-y-3">
          {/* Veg/Non-Veg & Good For */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wide mr-2" style={{ color: 'var(--muted)' }}>Type:</span>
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

            <span className="mx-2" style={{ color: 'var(--border)' }}>|</span>
            <span className="text-xs font-medium uppercase tracking-wide mr-2" style={{ color: 'var(--muted)' }}>Good for:</span>
            {GOOD_FOR.map(item => (
              <button
                key={item.id}
                onClick={() => updateFilter('goodFor', item.id)}
                className={`filter-pill ${filters.goodFor.includes(item.id) ? 'active' : ''}`}
              >
                <span className="mr-1">{item.emoji}</span>
                {item.label}
              </button>
            ))}
          </div>

          {/* Price */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wide mr-2" style={{ color: 'var(--muted)' }}>Budget:</span>
            {PRICE_CATEGORIES.map(item => (
              <button
                key={item.id}
                onClick={() => updateFilter('priceCategory', item.id)}
                className={`filter-pill ${filters.priceCategory.includes(item.id) ? 'active' : ''}`}
              >
                <span className="mr-1">{item.emoji}</span>
                {item.label}
              </button>
            ))}
          </div>

          {/* Cuisine - Collapsible */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setExpandedSection(expandedSection === 'cuisine' ? null : 'cuisine')}
              className="text-xs font-medium uppercase tracking-wide mr-2 flex items-center gap-1"
              style={{ color: 'var(--muted)' }}
            >
              Cuisine
              <svg
                className={`w-3 h-3 transition-transform ${expandedSection === 'cuisine' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {filters.cuisine.length > 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">
                {filters.cuisine.length} selected
              </span>
            )}
            {expandedSection === 'cuisine' && (
              <div className="w-full flex flex-wrap gap-2 mt-2 pl-4">
                {CUISINES.map(cuisine => (
                  <button
                    key={cuisine}
                    onClick={() => updateFilter('cuisine', cuisine)}
                    className={`filter-pill ${filters.cuisine.includes(cuisine) ? 'active' : ''}`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Area - Collapsible */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setExpandedSection(expandedSection === 'area' ? null : 'area')}
              className="text-xs font-medium uppercase tracking-wide mr-2 flex items-center gap-1"
              style={{ color: 'var(--muted)' }}
            >
              Area
              <svg
                className={`w-3 h-3 transition-transform ${expandedSection === 'area' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {filters.area.length > 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">
                {filters.area.length} selected
              </span>
            )}
            {expandedSection === 'area' && (
              <div className="w-full flex flex-wrap gap-2 mt-2 pl-4">
                {AREAS.map(area => (
                  <button
                    key={area}
                    onClick={() => updateFilter('area', area)}
                    className={`filter-pill ${filters.area.includes(area) ? 'active' : ''}`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
