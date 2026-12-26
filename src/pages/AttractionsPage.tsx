import React, { useMemo, useState } from 'react';
import { Compass, Search, X } from 'lucide-react';
import { ListingCard } from '../components/ListingCard';
import { Reveal } from '../components/Reveal';
import {
  getByCategory,
  getListingDistanceMeters,
  getListingNumericPrice,
  getListingNumericRating,
} from '../data/galleData';
import { RoutePath, SortOption } from '../types';

interface AttractionsPageProps {
  initialQuery?: string;
  onNavigate: (route: RoutePath) => void;
}

const ATTRACTION_TYPES: {
  id: 'all' | 'heritage' | 'museum' | 'beach' | 'viewpoint';
  label: string;
}[] = [
  { id: 'all', label: 'All' },
  { id: 'heritage', label: 'Heritage' },
  { id: 'museum', label: 'Museum' },
  { id: 'beach', label: 'Beach' },
  { id: 'viewpoint', label: 'Viewpoint' },
];

export const AttractionsPage: React.FC<AttractionsPageProps> = ({
  initialQuery = '',
  onNavigate,
}) => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [onlyFree, setOnlyFree] = useState(false);
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [query, setQuery] = useState(initialQuery);

  const allAttractions = useMemo(() => getByCategory('attractions'), []);

  const filteredAttractions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allAttractions.filter((item) => {
      const matchesType = selectedType === 'all' || item.attractionType === selectedType;
      const matchesFree = !onlyFree || item.fee === 'free';
      const matchesOpen = !onlyOpen || Boolean(item.openNow);
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.locationLabel.toLowerCase().includes(q) ||
        item.about.toLowerCase().includes(q);
      return matchesType && matchesFree && matchesOpen && matchesQuery;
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
  }, [allAttractions, selectedType, onlyFree, onlyOpen, query, sortBy]);

  const resetFilters = () => {
    setSelectedType('all');
    setOnlyFree(false);
    setOnlyOpen(false);
    setSortBy('featured');
    setQuery('');
  };

  return (
    <main className="flex-1">
      {/* Compact Header & Filters */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-gutter-sm">
        <div className="rounded-xl bg-surface-card border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Locations &amp; Attractions
            </h1>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              Showing {filteredAttractions.length}{' '}
              {filteredAttractions.length === 1 ? 'location' : 'locations'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
            <div className="md:col-span-8 relative flex items-center">
              <Search
                className="w-[18px] h-[18px] absolute left-gutter-md text-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search attractions"
                placeholder="Search fort landmarks, museums, beaches..."
                className="w-full min-h-[44px] pl-[44px] pr-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort attractions"
                className="w-full min-h-[44px] px-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Sort: Highest rating</option>
                <option value="price-asc">Sort: Entry fee low → high</option>
                <option value="distance">Sort: Closest to Main Gate</option>
              </select>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="group"
            aria-label="Filter attractions by type"
          >
            {ATTRACTION_TYPES.map((type) => {
              const pressed = selectedType === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setSelectedType(type.id)}
                  className={`btn-smooth inline-flex items-center min-h-[40px] px-gutter-md rounded-full border font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    pressed
                      ? 'bg-primary text-on-primary border-primary shadow-sm'
                      : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container-low hover:border-primary'
                  }`}
                >
                  {type.label}
                </button>
              );
            })}

            <span className="mx-gutter-xs text-outline-variant hidden sm:inline">|</span>

            <button
              type="button"
              aria-pressed={onlyFree}
              onClick={() => setOnlyFree((prev) => !prev)}
              className={`btn-smooth inline-flex items-center min-h-[40px] px-gutter-md rounded-full border font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                onlyFree
                  ? 'bg-primary text-on-primary border-primary shadow-sm'
                  : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container-low hover:border-primary'
              }`}
            >
              Free entry
            </button>

            <button
              type="button"
              aria-pressed={onlyOpen}
              onClick={() => setOnlyOpen((prev) => !prev)}
              className={`btn-smooth inline-flex items-center min-h-[40px] px-gutter-md rounded-full border font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                onlyOpen
                  ? 'bg-primary text-on-primary border-primary shadow-sm'
                  : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container-low hover:border-primary'
              }`}
            >
              Open now
            </button>

            {query.trim() && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="btn-smooth inline-flex items-center gap-gutter-xs min-h-[40px] px-gutter-md rounded-full bg-accent-container text-on-accent-container border border-accent/40 font-label text-label-sm cursor-pointer"
              >
                <span>Search: &ldquo;{query.trim()}&rdquo;</span>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Attractions Grid */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-gutter-lg">
        {filteredAttractions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredAttractions.map((item, idx) => (
              <Reveal key={item.id} variant="fade-up" delay={(idx % 3) * 160} className="h-full">
                <ListingCard
                  listingId={item.id}
                  image={item.image}
                  imageAlt={item.imageAlt}
                  imagePosition={item.imagePosition}
                  title={item.name}
                  subtitle={item.subtitle}
                  footerLeft={item.footerLeft}
                  footerLeftTone="primary"
                  actionLabel="View details"
                  onClick={() => onNavigate({ page: 'listing', id: item.id })}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="p-gutter-xl bg-surface-card border border-outline-variant rounded-xl text-center flex flex-col items-center gap-gutter-md">
            <Compass className="w-8 h-8 text-on-surface-variant" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-on-surface">
              No locations match those filters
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
