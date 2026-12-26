import React, { useMemo, useState } from 'react';
import { Award, Search } from 'lucide-react';
import { ListingCard } from '../components/ListingCard';
import { Reveal } from '../components/Reveal';
import {
  getByCategory,
  getListingDistanceMeters,
  getListingNumericPrice,
  getListingNumericRating,
} from '../data/galleData';
import { RoutePath, SortOption } from '../types';

interface HotelsPageProps {
  initialQuery?: string;
  onNavigate: (route: RoutePath) => void;
}

const FACILITIES: { id: 'pool' | 'wifi' | 'transfer' | 'beach'; label: string }[] = [
  { id: 'pool', label: 'Pool' },
  { id: 'wifi', label: 'Wi-Fi' },
  { id: 'transfer', label: 'Airport transfer' },
  { id: 'beach', label: 'Beach access' },
];

export const HotelsPage: React.FC<HotelsPageProps> = ({ initialQuery = '', onNavigate }) => {
  const [query, setQuery] = useState(initialQuery);
  const [starFilter, setStarFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeFacilities, setActiveFacilities] = useState<string[]>([]);

  const allStays = useMemo(() => getByCategory('stays'), []);

  const filteredStays = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allStays.filter((stay) => {
      const matchesQuery =
        !q ||
        stay.name.toLowerCase().includes(q) ||
        stay.subtitle.toLowerCase().includes(q) ||
        stay.locationLabel.toLowerCase().includes(q);
      const matchesStar = starFilter === 'all' || String(stay.stars) === starFilter;
      const matchesTier = priceFilter === 'all' || stay.stayPriceTier === priceFilter;
      const matchesFacilities = activeFacilities.every((f) =>
        stay.facilities?.includes(f as 'pool' | 'wifi' | 'transfer' | 'beach'),
      );
      return matchesQuery && matchesStar && matchesTier && matchesFacilities;
    });

    if (sortBy === 'rating') {
      return [...list].sort((a, b) => getListingNumericRating(b) - getListingNumericRating(a));
    }
    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => getListingNumericPrice(a) - getListingNumericPrice(b));
    }
    if (sortBy === 'distance') {
      return [...list].sort((a, b) => getListingDistanceMeters(a) - getListingDistanceMeters(b));
    }
    return list;
  }, [allStays, query, starFilter, priceFilter, activeFacilities, sortBy]);

  const toggleFacility = (id: string) => {
    setActiveFacilities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetFilters = () => {
    setQuery('');
    setStarFilter('all');
    setPriceFilter('all');
    setSortBy('featured');
    setActiveFacilities([]);
  };

  return (
    <main className="flex-1">
      {/* Compact Header & Filters */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-gutter-sm">
        <div className="rounded-xl bg-surface-card border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Hotels &amp; Stays
            </h1>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              Showing {filteredStays.length}{' '}
              {filteredStays.length === 1 ? 'stay' : 'stays'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
            <div className="md:col-span-4 relative flex items-center">
              <Search
                className="w-[18px] h-[18px] absolute left-gutter-md text-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search by property name"
                placeholder="Search stays..."
                className="w-full min-h-[44px] pl-[44px] pr-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={starFilter}
                onChange={(e) => setStarFilter(e.target.value)}
                aria-label="Filter by star rating"
                className="w-full min-h-[44px] px-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              >
                <option value="all">All ratings</option>
                <option value="5">5-star heritage</option>
                <option value="4">4-star boutique</option>
                <option value="3">3-star coastal</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                aria-label="Filter by price tier"
                className="w-full min-h-[44px] px-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              >
                <option value="all">All prices</option>
                <option value="mid">Mid ($80–$150)</option>
                <option value="boutique">Boutique ($150–$300)</option>
                <option value="luxury">Luxury ($300+)</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort stays"
                className="w-full min-h-[44px] px-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Sort: Highest rating</option>
                <option value="price-asc">Sort: Price low → high</option>
                <option value="distance">Sort: Closest to Main Gate</option>
              </select>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="group"
            aria-label="Filter by facilities"
          >
            {FACILITIES.map((facility) => {
              const pressed = activeFacilities.includes(facility.id);
              return (
                <button
                  key={facility.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggleFacility(facility.id)}
                  className={`btn-smooth inline-flex items-center min-h-[40px] px-gutter-md rounded-full border font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    pressed
                      ? 'bg-primary text-on-primary border-primary shadow-sm'
                      : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container-low hover:border-primary'
                  }`}
                >
                  {facility.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-gutter-lg">
        {filteredStays.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {filteredStays.map((stay, idx) => (
              <Reveal key={stay.id} variant="fade-up" delay={idx * 160} className="h-full">
                <ListingCard
                  listingId={stay.id}
                  image={stay.image}
                  imageAlt={stay.imageAlt}
                  imagePosition={stay.imagePosition}
                  title={stay.name}
                  titleRight={stay.primaryMeta}
                  subtitle={stay.subtitle}
                  footerLeft={`${stay.footerLeft} / night`}
                  actionLabel="View details"
                  onClick={() => onNavigate({ page: 'listing', id: stay.id })}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="p-gutter-xl bg-surface-card border border-outline-variant rounded-xl text-center flex flex-col items-center gap-gutter-md">
            <Award className="w-8 h-8 text-on-surface-variant" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-on-surface">
              No stays match those filters
            </h2>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-smooth cta-primary-btn inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded-full bg-primary text-on-primary font-label font-semibold text-label-lg cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
};
