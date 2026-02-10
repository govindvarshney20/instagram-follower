'use client';

import { useState, useEffect, useRef } from 'react';
import { Restaurant } from '@/types/restaurant';

interface SmartSearchProps {
  restaurants: Restaurant[];
  onSearch: (query: string, results: Restaurant[]) => void;
}

// Natural language parsing for smart search
function parseSearchQuery(query: string, restaurants: Restaurant[]): Restaurant[] {
  const q = query.toLowerCase().trim();

  if (!q) return restaurants;

  // Parse price constraints
  const priceMatch = q.match(/(?:under|below|less than|<)\s*(?:rs\.?|₹)?\s*(\d+)/);
  const maxPrice = priceMatch ? parseInt(priceMatch[1]) : null;

  const priceAboveMatch = q.match(/(?:above|over|more than|>)\s*(?:rs\.?|₹)?\s*(\d+)/);
  const minPrice = priceAboveMatch ? parseInt(priceAboveMatch[1]) : null;

  // Parse keywords
  const keywords = q
    .replace(/(?:under|below|less than|above|over|more than|<|>)\s*(?:rs\.?|₹)?\s*\d+/g, '')
    .split(/\s+/)
    .filter(k => k.length > 2);

  // Feature keywords mapping
  const featureKeywords: Record<string, string[]> = {
    'rooftop': ['rooftop', 'terrace', 'skyline', 'sky'],
    'live music': ['live', 'music', 'band', 'jazz'],
    'outdoor': ['outdoor', 'garden', 'alfresco', 'patio', 'open-air'],
    'romantic': ['romantic', 'date', 'couple', 'anniversary', 'candle'],
    'family': ['family', 'kid', 'children'],
    'quiet': ['quiet', 'peaceful', 'calm', 'serene'],
    'lively': ['lively', 'vibrant', 'energetic', 'buzzing'],
    'craft beer': ['beer', 'brewery', 'craft'],
    'cocktails': ['cocktail', 'mixology', 'drinks'],
    'vegetarian': ['veg', 'vegetarian', 'pure veg'],
  };

  // Cuisine keywords
  const cuisineKeywords = [
    'indian', 'south indian', 'north indian', 'chinese', 'italian',
    'thai', 'japanese', 'korean', 'mexican', 'continental',
    'biryani', 'pizza', 'burger', 'cafe', 'bakery', 'dessert'
  ];

  // Area keywords
  const areaKeywords = [
    'indiranagar', 'koramangala', 'whitefield', 'jayanagar',
    'malleshwaram', 'basavanagudi', 'hsr', 'sarjapur',
    'church street', 'mg road', 'brigade road', 'lavelle'
  ];

  return restaurants.filter(r => {
    // Price filter
    if (maxPrice && r.actualCostForTwo.max > maxPrice) return false;
    if (minPrice && r.actualCostForTwo.min < minPrice) return false;

    // Vegetarian filter
    if (keywords.some(k => ['veg', 'vegetarian'].includes(k)) && !r.isVegetarian) return false;
    if (keywords.some(k => ['non-veg', 'nonveg', 'meat'].includes(k)) && r.isVegetarian) return false;

    // Match against various fields
    const searchableText = [
      r.name,
      r.tagline,
      ...r.cuisine,
      r.area,
      r.locality,
      ...r.tags,
      ...r.moods,
      ...r.features,
      ...r.famousFor,
      ...r.highlights,
      r.description
    ].join(' ').toLowerCase();

    // Check if any keyword matches
    const hasKeywordMatch = keywords.length === 0 || keywords.some(keyword => {
      // Direct match
      if (searchableText.includes(keyword)) return true;

      // Feature keyword match
      for (const [feature, synonyms] of Object.entries(featureKeywords)) {
        if (synonyms.includes(keyword) && (
          r.features.some(f => f.toLowerCase().includes(feature)) ||
          searchableText.includes(feature)
        )) {
          return true;
        }
      }

      return false;
    });

    return hasKeywordMatch;
  });
}

// Search suggestions based on popular queries
const SUGGESTIONS = [
  'rooftop under 2000',
  'romantic dinner koramangala',
  'craft beer indiranagar',
  'vegetarian south indian',
  'live music under 1500',
  'family friendly italian',
  'quiet cafe for work',
  'best biryani',
];

export default function SmartSearch({ restaurants, onSearch }: SmartSearchProps) {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem('fabspot-recent-searches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const handleSearch = (searchQuery: string) => {
    const results = parseSearchQuery(searchQuery, restaurants);
    onSearch(searchQuery, results);

    // Save to recent searches
    if (searchQuery.trim()) {
      const updated = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('fabspot-recent-searches', JSON.stringify(updated));
    }

    setShowSuggestions(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    // Debounced search
    const timer = setTimeout(() => {
      handleSearch(value);
    }, 300);

    return () => clearTimeout(timer);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    handleSearch(suggestion);
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          placeholder='Try "rooftop under 2000" or "romantic dinner indiranagar"'
          className="smart-search pl-12 pr-4"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('');
              handleSearch('');
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && !query && (
        <div className="absolute top-full left-0 right-0 mt-2 p-4 rounded-xl border shadow-lg z-50"
             style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          {recentSearches.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-2">Recent</p>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(search)}
                    className="text-sm px-3 py-1.5 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    style={{ background: 'var(--card-hover)' }}
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-2">Try searching</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-sm px-3 py-1.5 rounded-full border"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
