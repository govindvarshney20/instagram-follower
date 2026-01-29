import { restaurants } from '@/data/restaurants';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return restaurants.map((restaurant) => ({
    slug: restaurant.slug,
  }));
}

export default async function RestaurantPage({ params }: PageProps) {
  const { slug } = await params;
  const restaurant = restaurants.find((r) => r.slug === slug);

  if (!restaurant) {
    notFound();
  }

  const getPriceDisplay = (price: number) => {
    if (price <= 500) return '₹';
    if (price <= 1000) return '₹₹';
    if (price <= 2000) return '₹₹₹';
    return '₹₹₹₹';
  };

  const getPriceBadgeClass = (category: string) => {
    switch (category) {
      case 'budget': return 'bg-green-50 text-green-700';
      case 'moderate': return 'bg-blue-50 text-blue-700';
      case 'premium': return 'bg-purple-50 text-purple-700';
      case 'luxury': return 'bg-amber-50 text-amber-700';
      default: return '';
    }
  };

  const rank = restaurants
    .sort((a, b) => b.rankScore - a.rankScore)
    .findIndex((r) => r.id === restaurant.id) + 1;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold text-black">FabSpot</span>
            </Link>
            <Link
              href="/"
              className="flex items-center gap-2 text-neutral-600 hover:text-black"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to all restaurants</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-neutral-100 to-neutral-200 h-64 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-8xl opacity-20">🍽️</span>
        </div>
        {/* Rank Badge */}
        <div className="absolute top-4 left-4 bg-black text-white font-bold px-4 py-2 rounded-full">
          #{rank} in Bangalore
        </div>
        {/* Veg Badge */}
        {restaurant.isVegetarian && (
          <div className="absolute top-4 right-4 bg-green-500 text-white font-medium px-4 py-2 rounded-full">
            Pure Vegetarian
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 -mt-16 relative z-10">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-neutral-100 overflow-hidden">
          {/* Header Section */}
          <div className="p-8 border-b border-neutral-100">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-black mb-2">
                  {restaurant.name}
                </h1>
                <p className="text-xl text-neutral-500 mb-4">{restaurant.tagline}</p>

                {/* Cuisines */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {restaurant.cuisine.map((c, i) => (
                    <span
                      key={i}
                      className="text-sm bg-neutral-100 text-neutral-700 px-3 py-1 rounded-full"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-2xl font-bold">{restaurant.rating}</span>
                    <span className="text-neutral-500">
                      ({restaurant.totalReviews.toLocaleString()} reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* Price & Quick Actions */}
              <div className="flex flex-col items-start md:items-end gap-3">
                <div className={`text-sm font-medium px-4 py-2 rounded-full ${getPriceBadgeClass(restaurant.priceCategory)}`}>
                  {getPriceDisplay(restaurant.priceForTwo)} • ₹{restaurant.priceForTwo} for two
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  {restaurant.googleMapsLink && (
                    <a
                      href={restaurant.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-neutral-800"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      Directions
                    </a>
                  )}
                  {restaurant.phone && (
                    <a
                      href={`tel:${restaurant.phone}`}
                      className="flex items-center gap-2 px-4 py-2 border border-neutral-200 rounded-full text-sm font-medium hover:border-neutral-400"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Call
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Description */}
              <div>
                <h2 className="text-lg font-semibold text-black mb-3">About</h2>
                <p className="text-neutral-600 leading-relaxed">{restaurant.description}</p>
              </div>

              {/* Location & Timing */}
              <div>
                <h2 className="text-lg font-semibold text-black mb-3">Location & Timing</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-neutral-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <div>
                      <p className="text-neutral-800">{restaurant.address}</p>
                      <p className="text-sm text-neutral-500">{restaurant.area}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-neutral-800">
                      {restaurant.openTime} - {restaurant.closeTime}
                    </p>
                  </div>
                  {restaurant.avgWaitTime && (
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <p className="text-neutral-600">
                        Avg wait: {restaurant.avgWaitTime}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Good For */}
              <div>
                <h2 className="text-lg font-semibold text-black mb-3">Good For</h2>
                <div className="flex flex-wrap gap-2">
                  {restaurant.goodFor.map((g, i) => (
                    <span
                      key={i}
                      className="text-sm bg-neutral-100 text-neutral-700 px-3 py-1 rounded-full capitalize"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h2 className="text-lg font-semibold text-black mb-3">Highlights</h2>
                <div className="flex flex-wrap gap-2">
                  {restaurant.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="text-sm bg-amber-50 text-amber-700 px-3 py-1 rounded-full"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Famous For */}
              <div>
                <h2 className="text-lg font-semibold text-black mb-3">Famous For</h2>
                <div className="space-y-2">
                  {restaurant.famousFor.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span className="text-neutral-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Must Try */}
              <div>
                <h2 className="text-lg font-semibold text-black mb-3">Must Try Dishes</h2>
                <div className="grid grid-cols-2 gap-2">
                  {restaurant.mustTry.map((item, i) => (
                    <div
                      key={i}
                      className="bg-neutral-50 border border-neutral-100 rounded-lg p-3 text-sm text-neutral-700"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* What to Avoid */}
              {restaurant.whatToAvoid && restaurant.whatToAvoid.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-black mb-3">Good to Know</h2>
                  <div className="space-y-2">
                    {restaurant.whatToAvoid.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-neutral-600">
                        <span className="text-amber-500">⚠️</span>
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Info */}
              <div>
                <h2 className="text-lg font-semibold text-black mb-3">Quick Info</h2>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <span className={restaurant.reservationRequired ? 'text-amber-500' : 'text-green-500'}>
                      {restaurant.reservationRequired ? '⚠️' : '✓'}
                    </span>
                    <span className="text-sm text-neutral-600">
                      {restaurant.reservationRequired ? 'Reservation Recommended' : 'Walk-in Friendly'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={restaurant.parkingAvailable ? 'text-green-500' : 'text-neutral-400'}>
                      {restaurant.parkingAvailable ? '✓' : '✗'}
                    </span>
                    <span className="text-sm text-neutral-600">
                      {restaurant.parkingAvailable ? 'Parking Available' : 'No Parking'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={restaurant.hasBar ? 'text-green-500' : 'text-neutral-400'}>
                      {restaurant.hasBar ? '✓' : '✗'}
                    </span>
                    <span className="text-sm text-neutral-600">
                      {restaurant.hasBar ? 'Bar Available' : 'No Bar'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Links Section */}
          <div className="p-8 bg-neutral-50 border-t border-neutral-100">
            <h2 className="text-lg font-semibold text-black mb-4">Order & Connect</h2>
            <div className="flex flex-wrap gap-3">
              {restaurant.zomatoLink && (
                <a
                  href={restaurant.zomatoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-full text-sm font-medium hover:bg-red-600"
                >
                  Zomato
                </a>
              )}
              {restaurant.swiggyLink && (
                <a
                  href={restaurant.swiggyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-full text-sm font-medium hover:bg-orange-600"
                >
                  Swiggy
                </a>
              )}
              {restaurant.instagram && (
                <a
                  href={restaurant.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-medium hover:opacity-90"
                >
                  Instagram
                </a>
              )}
              {restaurant.website && (
                <a
                  href={restaurant.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-neutral-300 rounded-full text-sm font-medium hover:border-neutral-400"
                >
                  Website
                </a>
              )}
            </div>
          </div>

          {/* Sources */}
          <div className="p-8 border-t border-neutral-100">
            <p className="text-sm text-neutral-400">
              Data sourced from: {restaurant.sources.join(', ')} • Last updated: {restaurant.lastUpdated}
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-4 py-8 mt-8">
        <div className="text-center">
          <Link href="/" className="text-neutral-500 hover:text-black">
            ← Back to all restaurants
          </Link>
        </div>
      </footer>
    </div>
  );
}
