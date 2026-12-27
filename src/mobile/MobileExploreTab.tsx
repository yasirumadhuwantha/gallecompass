import { Heart, MapPin, Search, Star, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTrip } from '../context/TripContext';
import { LISTINGS } from '../data/galleData';
import { Listing, ListingCategory } from '../types';

interface MobileExploreTabProps {
  initialQuery?: string;
  onSelectPlace: (listing: Listing) => void;
}

type ExploreCat = 'all' | ListingCategory;

export function MobileExploreTab({
  initialQuery = '',
  onSelectPlace,
}: MobileExploreTabProps) {
  const { isSaved, toggleSave } = useTrip();
  const [query, setQuery] = useState(initialQuery);
  const [cat, setCat] = useState<ExploreCat>('all');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LISTINGS.filter((item) => {
      if (cat !== 'all' && item.category !== cat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.locationLabel.toLowerCase().includes(q) ||
        item.about.toLowerCase().includes(q)
      );
    });
  }, [query, cat]);

  return (
    <div className="space-y-4 px-5 pb-6 pt-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search places, hoppers, fort, beach..."
          className="w-full rounded-2xl border border-outline-variant bg-surface-card py-3 pl-10 pr-9 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category Segmented Chips */}
      <div className="grid grid-cols-4 gap-1.5 rounded-2xl border border-outline-variant bg-surface-card p-1">
        {(['all', 'stays', 'attractions', 'dining'] as ExploreCat[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-xl py-2 text-xs font-semibold capitalize transition cursor-pointer ${
              cat === c
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant'
            }`}
          >
            {c === 'attractions' ? 'Sights' : c}
          </button>
        ))}
      </div>

      <div className="text-xs font-medium text-on-surface-variant">
        {results.length} {results.length === 1 ? 'place' : 'places'} found
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {results.map((item) => {
          const saved = isSaved(item.id);
          return (
            <div
              key={item.id}
              onClick={() => onSelectPlace(item)}
              className="overflow-hidden rounded-[14px] border border-outline-variant bg-surface-card active:scale-[0.99] transition cursor-pointer"
            >
              <div className="relative h-40 w-full">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  {item.category}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSave(item.id, item.name);
                  }}
                  aria-label="Save to trip"
                  className={`absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md cursor-pointer ${
                    saved ? 'bg-primary text-on-primary' : 'bg-black/55 text-white'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>
              <div className="p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate text-sm font-bold text-on-surface">{item.name}</h3>
                  {item.rating && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-on-surface">
                      <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                      {item.rating.toFixed(1)}
                    </span>
                  )}
                </div>
                <p className="line-clamp-1 text-xs text-on-surface-variant">{item.subtitle}</p>
                <div className="flex items-center justify-between pt-1 text-[11px]">
                  <span className="inline-flex items-center gap-1 text-on-surface-variant">
                    <MapPin className="h-3 w-3 text-primary" />
                    {item.locationLabel}
                  </span>
                  <span className="font-semibold text-primary">{item.primaryMeta}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
