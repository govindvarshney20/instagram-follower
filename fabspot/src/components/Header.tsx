'use client';

import { useState } from 'react';
import Link from 'next/link';

interface HeaderProps {
  city: string;
  onCityChange: (city: string) => void;
}

const CITIES = [
  { id: 'bangalore', name: 'Bangalore', active: true },
  { id: 'mumbai', name: 'Mumbai', active: false },
  { id: 'delhi', name: 'Delhi', active: false },
  { id: 'chennai', name: 'Chennai', active: false },
  { id: 'hyderabad', name: 'Hyderabad', active: false },
  { id: 'pune', name: 'Pune', active: false },
];

export default function Header({ city, onCityChange }: HeaderProps) {
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  return (
    <header className="bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-xl font-bold text-black">FabSpot</span>
          </Link>

          {/* City Selector */}
          <div className="relative">
            <button
              onClick={() => setShowCityDropdown(!showCityDropdown)}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-200 hover:border-neutral-400 transition-colors"
            >
              <svg className="w-4 h-4 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="font-medium">{city}</span>
              <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showCityDropdown && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-neutral-200 py-2 z-50">
                {CITIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      if (c.active) {
                        onCityChange(c.name);
                      }
                      setShowCityDropdown(false);
                    }}
                    disabled={!c.active}
                    className={`w-full text-left px-4 py-2 text-sm ${
                      c.active
                        ? 'hover:bg-neutral-50 cursor-pointer'
                        : 'text-neutral-400 cursor-not-allowed'
                    } ${city === c.name ? 'font-medium bg-neutral-50' : ''}`}
                  >
                    <span>{c.name}</span>
                    {!c.active && (
                      <span className="ml-2 text-xs text-neutral-400">Coming soon</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-neutral-500">
              Top 10% restaurants in {city}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
