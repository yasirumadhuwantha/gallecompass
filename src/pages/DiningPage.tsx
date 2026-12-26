import React, { useMemo, useState } from 'react';
import { Search, UtensilsCrossed } from 'lucide-react';
import { ListingCard } from '../components/ListingCard';
import { Reveal } from '../components/Reveal';
import {
  getByCategory,
  getListingDistanceMeters,
  getListingNumericPrice,
  getListingNumericRating,
} from '../data/galleData';
import { RoutePath, SortOption } from '../types';

interface DiningPageProps {
  initialQuery?: string;
  onNavigate: (route: RoutePath) => void;
}

const DIETARY_TAGS: { id: 'vegetarian' | 'halal' | 'vegan'; label: string }[] = [
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'halal', label: 'Halal' },
  { id: 'vegan', label: 'Vegan' },
];

export const DiningPage: React.FC<DiningPageProps> = ({
  initialQuery = '',
  onNavigate,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [cuisine, setCuisine] = useState('all');
  const [price, setPrice] = useState('all');
  const [hours, setHours] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeDiets, setActiveDiets] = useState<string[]>([]);

  const allDining = useMemo(() => getByCategory('dining'), []);

  const filteredDining = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allDining.filter((spot) => {
      const matchesQuery =
        !q ||
        spot.name.toLowerCase().includes(q) ||
        spot.subtitle.toLowerCase().includes(q) ||
        spot.locationLabel.toLowerCase().includes(q) ||
        spot.about.toLowerCase().includes(q);
      const matchesCuisine = cuisine === 'all' || spot.cuisine === cuisine;
      const matchesPrice = price === 'all' || spot.diningPrice === price;
      const matchesHours = hours === 'all' || spot.diningHours === hours;
      const matchesDiets = activeDiets.every((d) =>
        spot.diets?.includes(d as 'vegetarian' | 'halal' | 'vegan'),
      );
      return matchesQuery && matchesCuisine && matchesPrice && matchesHours && matchesDiets;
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
  }, [allDining, query, cuisine, price, hours, activeDiets, sortBy]);

  const toggleDiet = (id: string) => {
    setActiveDiets((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetFilters = () => {
    setQuery('');
    setCuisine('all');
    setPrice('all');
    setHours('all');
    setSortBy('featured');
    setActiveDiets([]);
  };

  return (
    <main className="flex-1">
      {/* Compact Header & Filters */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-gutter-sm">
        <div className="rounded-xl bg-surface-card border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Food &amp; Restaurants
            </h1>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              Showing {filteredDining.length}{' '}
              {filteredDining.length === 1 ? 'dining spot' : 'dining spots'}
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
                aria-label="Search dining spots or dishes"
                placeholder="Search hoppers, crab curry, cafés..."
                className="w-full min-h-[44px] pl-[44px] pr-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                aria-label="Filter by cuisine"
                className="w-full min-h-[44px] px-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              >
                <option value="all">All cuisines</option>
                <option value="srilankan">Sri Lankan</option>
                <option value="cafe">Café &amp; Bakery</option>
                <option value="street">Street Food</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                aria-label="Filter by price range"
                className="w-full min-h-[44px] px-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              >
                <option value="all">All prices</option>
                <option value="low">$ · Casual</option>
                <option value="mid">$$ · Mid-range</option>
                <option value="high">$$$ · Fine</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                aria-label="Filter by opening hours"
                className="w-full min-h-[44px] px-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              >
                <option value="all">Any time</option>
                <option value="morning">Morning</option>
                <option value="lunch">Lunch &amp; Dinner</option>
                <option value="evening">Sunset / Evening</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort dining spots"
                className="w-full min-h-[44px] px-gutter-md rounded-full bg-surface text-on-surface border border-outline-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Sort: Rating</option>
                <option value="price-asc">Sort: Price ↑</option>
                <option value="distance">Sort: Closest</option>
              </select>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="group"
            aria-label="Dietary tags"
          >
            {DIETARY_TAGS.map((tag) => {
              const pressed = activeDiets.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggleDiet(tag.id)}
                  className={`btn-smooth inline-flex items-center min-h-[40px] px-gutter-md rounded-full border font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    pressed
                      ? 'bg-primary text-on-primary border-primary shadow-sm'
                      : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container-low hover:border-primary'
                  }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dining Grid */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-gutter-lg">
        {filteredDining.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {filteredDining.map((spot, idx) => (
              <Reveal key={spot.id} variant="fade-up" delay={idx * 160} className="h-full">
                <ListingCard
                  listingId={spot.id}
                  image={spot.image}
                  imageAlt={spot.imageAlt}
                  imagePosition={spot.imagePosition}
                  title={spot.name}
                  titleRight={spot.primaryMeta}
                  subtitle={spot.subtitle}
                  footerLeft={spot.footerLeft.replace(/^[\$]+ · /, '')}
                  actionLabel="View details"
                  onClick={() => onNavigate({ page: 'listing', id: spot.id })}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="p-gutter-xl bg-surface-card border border-outline-variant rounded-xl text-center flex flex-col items-center gap-gutter-md">
            <UtensilsCrossed className="w-8 h-8 text-on-surface-variant" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-on-surface">
              No dining spots match those filters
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
