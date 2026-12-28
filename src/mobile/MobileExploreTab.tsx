import { Heart, MapPin, Navigation, Search, Star, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTrip } from '../context/TripContext';
import { LISTINGS, getListingDistanceMeters } from '../data/galleData';
import { Listing, ListingCategory } from '../types';

interface MobileExploreTabProps {
  initialQuery?: string;
  onSelectPlace: (listing: Listing) => void;
}

type ExploreCat = 'all' | ListingCategory;

const CAT_HEADER: Record<ExploreCat, { title: string; subtitle: string; placeholder: string }> = {
  all: {
    title: 'Explore Galle',
    subtitle: 'Stays, heritage sights, beaches & coastal kitchens',
    placeholder: 'Search places, hoppers, fort, beach...',
  },
  stays: {
    title: 'Hotels & Stays',
    subtitle: 'Heritage stays, boutique villas & coastal resorts',
    placeholder: 'Search stays by name or street...',
  },
  attractions: {
    title: 'Attractions',
    subtitle: 'UNESCO Fort landmarks, museums & beaches',
    placeholder: 'Search bastions, museums, beaches...',
  },
  dining: {
    title: 'Food & Dining',
    subtitle: 'Cafés, bakeries & Sri Lankan kitchens',
    placeholder: 'Search hoppers, seafood, cafés...',
  },
};

const SUB_FILTERS: Record<ExploreCat, { id: string; label: string }[]> = {
  all: [],
  stays: [
    { id: 'all', label: 'All Stays' },
    { id: '5star', label: '5★ Rated' },
    { id: 'luxury', label: 'Luxury' },
    { id: 'pool', label: 'Pool' },
    { id: 'wifi', label: 'Wi-Fi' },
  ],
  attractions: [
    { id: 'all', label: 'All Sights' },
    { id: 'heritage', label: 'Heritage' },
    { id: 'beach', label: 'Beaches' },
    { id: 'free', label: 'Free Entry' },
  ],
  dining: [
    { id: 'all', label: 'All Food' },
    { id: 'vegetarian', label: 'Vegetarian' },
    { id: 'halal', label: 'Halal' },
    { id: 'street', label: 'Street Food' },
    { id: 'srilankan', label: 'Sri Lankan' },
  ],
};

export function MobileExploreTab({
  initialQuery = '',
  onSelectPlace,
}: MobileExploreTabProps) {
  const { isSaved, toggleSave } = useTrip();
  const [query, setQuery] = useState(initialQuery);
  const [cat, setCat] = useState<ExploreCat>('all');
  const [subFilter, setSubFilter] = useState<string>('all');
  const [nearMe, setNearMe] = useState(false);

  const handleCatChange = (next: ExploreCat) => {
    setCat(next);
    setSubFilter('all');
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = LISTINGS.filter((item) => {
      if (cat !== 'all' && item.category !== cat) return false;

      if (subFilter !== 'all') {
        if (cat === 'stays') {
          if (subFilter === '5star' && (item.stars ?? 0) < 5) return false;
          if (subFilter === 'luxury' && item.stayPriceTier !== 'luxury') return false;
          if (subFilter === 'pool' && !item.facilities?.includes('pool')) return false;
          if (subFilter === 'wifi' && !item.facilities?.includes('wifi')) return false;
        } else if (cat === 'attractions') {
          if (subFilter === 'heritage' && item.attractionType !== 'heritage') return false;
          if (subFilter === 'beach' && item.attractionType !== 'beach') return false;
          if (subFilter === 'free' && item.fee !== 'free') return false;
        } else if (cat === 'dining') {
          if (subFilter === 'vegetarian' && !item.diets?.includes('vegetarian'))
            return false;
          if (subFilter === 'halal' && !item.diets?.includes('halal')) return false;
          if (subFilter === 'street' && item.cuisine !== 'street') return false;
          if (subFilter === 'srilankan' && item.cuisine !== 'srilankan') return false;
        }
      }

      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.locationLabel.toLowerCase().includes(q) ||
        item.about.toLowerCase().includes(q)
      );
    });

    if (nearMe) {
      return [...filtered].sort(
        (a, b) => getListingDistanceMeters(a) - getListingDistanceMeters(b)
      );
    }
    return filtered;
  }, [query, cat, subFilter, nearMe]);

  const headerInfo = CAT_HEADER[cat];
  const chips = SUB_FILTERS[cat];

  return (
    <div className="space-y-4 px-5 pb-6 pt-3">
      {/* Screen Title + Near Me Toggle */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-on-surface">{headerInfo.title}</h1>
          <p className="text-xs text-on-surface-variant">{headerInfo.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => setNearMe((v) => !v)}
          className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition cursor-pointer ${
            nearMe
              ? 'bg-accent text-white'
              : 'border border-outline-variant bg-surface-card text-on-surface-variant'
          }`}
        >
          <Navigation className="h-3.5 w-3.5" />
          Near Me
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={headerInfo.placeholder}
          className="w-full rounded-[14px] border border-outline-variant bg-surface-card py-3 pl-10 pr-10 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category Segmented Chips */}
      <div className="grid grid-cols-4 gap-1.5 rounded-[14px] border border-outline-variant bg-surface-card p-1">
        {(['all', 'stays', 'attractions', 'dining'] as ExploreCat[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => handleCatChange(c)}
            className={`min-h-[40px] rounded-[10px] text-xs font-semibold capitalize transition cursor-pointer ${
              cat === c ? 'bg-primary text-on-primary' : 'text-on-surface-variant'
            }`}
          >
            {c === 'attractions' ? 'Sights' : c}
          </button>
        ))}
      </div>

      {/* Category-Specific Filter Pills */}
      {chips.length > 0 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {chips.map((chip) => {
            const active = subFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setSubFilter(chip.id)}
                className={`inline-flex min-h-[38px] shrink-0 items-center rounded-full px-3.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'border border-outline-variant bg-surface-card text-on-surface-variant'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="text-xs font-medium text-on-surface-variant">
        {results.length} {results.length === 1 ? 'place' : 'places'} found
      </div>

      {/* Compact Horizontal List Cards (matching Stitch 09/10/11) */}
      <div className="space-y-2.5">
        {results.map((item) => {
          const saved = isSaved(item.id);
          return (
            <div
              key={item.id}
              onClick={() => onSelectPlace(item)}
              className="flex items-center gap-3 rounded-[14px] border border-outline-variant bg-surface-card p-2.5 active:bg-surface-container transition cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                className="h-20 w-20 shrink-0 rounded-[10px] object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-primary">
                  <span className="truncate">{item.primaryMeta}</span>
                </div>
                <h3 className="truncate text-sm font-bold text-on-surface">
                  {item.name}
                </h3>
                <p className="truncate text-xs text-on-surface-variant">
                  {item.subtitle}
                </p>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-on-surface-variant">
                  <span className="inline-flex items-center gap-1 truncate">
                    <MapPin className="h-3 w-3 text-primary shrink-0" />
                    {item.locationLabel}
                  </span>
                  {item.rating && !item.primaryMeta.includes('★') && (
                    <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-on-surface">
                      <Star className="h-3 w-3 fill-primary text-primary" />
                      {item.rating.toFixed(1)}
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSave(item.id, item.name);
                }}
                aria-label="Save to trip"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full cursor-pointer ${
                  saved
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant'
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>
          );
        })}

        {results.length === 0 && (
          <div className="rounded-[14px] border border-outline-variant bg-surface-card p-8 text-center text-xs text-on-surface-variant">
            No places match your current filter. Try clearing a filter chip.
          </div>
        )}
      </div>
    </div>
  );
}
