import { Heart, MapPin, Route, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTrip } from '../context/TripContext';
import { LISTINGS, SUGGESTED_ITINERARIES } from '../data/galleData';
import { Itinerary, Listing } from '../types';
import { DiscoverFilter } from './mobileTypes';

interface MobileDiscoverTabProps {
  onSelectPlace: (listing: Listing) => void;
  onOpenExploreSearch?: (query?: string) => void;
  onLoadItineraryOnMap: (itinerary: Itinerary) => void;
}

const PILLS: { id: DiscoverFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'heritage', label: 'Fort & Heritage' },
  { id: 'beach', label: 'Beaches' },
  { id: 'stays', label: 'Stays' },
  { id: 'dining', label: 'Dining' },
];

export function MobileDiscoverTab({
  onSelectPlace,
  onLoadItineraryOnMap,
}: MobileDiscoverTabProps) {
  const { isSaved, toggleSave } = useTrip();
  const [filter, setFilter] = useState<DiscoverFilter>('all');

  const featured = useMemo(() => {
    return LISTINGS.filter((l) => l.featuredOnHome).slice(0, 6);
  }, []);

  const filteredList = useMemo(() => {
    return LISTINGS.filter((l) => {
      if (filter === 'all') return true;
      if (filter === 'stays') return l.category === 'stays';
      if (filter === 'dining') return l.category === 'dining';
      if (filter === 'beach') return l.attractionType === 'beach';
      if (filter === 'heritage')
        return l.category === 'attractions' && l.attractionType !== 'beach';
      return true;
    });
  }, [filter]);

  return (
    <div className="space-y-4 pt-3 pb-6">
      {/* Horizontal Category Pills */}
      <div className="flex gap-2 overflow-x-auto px-5 scroll-px-5 no-scrollbar">
        {PILLS.map((pill) => {
          const active = filter === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => setFilter(pill.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'border border-outline-variant bg-surface-card text-on-surface-variant'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* Snap-Scroll Featured Carousel */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-5">
          <h2 className="text-base font-bold text-on-surface">Right Now in Galle</h2>
          <span className="text-xs font-medium text-primary">Swipe →</span>
        </div>

        <div className="flex gap-3.5 overflow-x-auto px-5 scroll-px-5 pb-1 snap-x snap-mandatory no-scrollbar">
          {featured.map((item) => {
            const saved = isSaved(item.id);
            return (
              <div
                key={item.id}
                onClick={() => onSelectPlace(item)}
                className="relative h-56 w-64 shrink-0 snap-start overflow-hidden rounded-[16px] border border-outline-variant bg-surface-card cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSave(item.id, item.name);
                  }}
                  aria-label="Save to trip"
                  className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md cursor-pointer ${
                    saved ? 'bg-primary text-on-primary' : 'bg-black/45 text-white'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                </button>

                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    {item.locationLabel}
                  </div>
                  <div className="mt-0.5 truncate text-base font-bold">{item.name}</div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-white/80">
                    <span>{item.primaryMeta}</span>
                    {item.rating && !item.primaryMeta.includes('★') && (
                      <span className="inline-flex items-center gap-1 font-semibold text-white">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        {item.rating.toFixed(1)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curated Walking & Beach Routes */}
      <section className="space-y-2.5">
        <div className="px-5">
          <h2 className="text-base font-bold text-on-surface">Curated Routes</h2>
        </div>

        <div className="flex gap-3 overflow-x-auto px-5 scroll-px-5 pb-1 snap-x snap-mandatory no-scrollbar">
          {SUGGESTED_ITINERARIES.map((route) => (
            <button
              key={route.id}
              type="button"
              onClick={() => onLoadItineraryOnMap(route)}
              className="w-60 shrink-0 snap-start rounded-[14px] border border-outline-variant bg-surface-card p-3.5 text-left transition active:scale-[0.98] cursor-pointer"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-semibold text-primary">
                  {route.accentTag}
                </span>
                <span className="text-on-surface-variant">{route.duration}</span>
              </div>
              <div className="mt-2 font-bold text-sm text-on-surface line-clamp-1">
                {route.title}
              </div>
              <div className="mt-1 text-xs text-on-surface-variant line-clamp-2">
                {route.summary}
              </div>
              <div className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Route className="h-3.5 w-3.5" />
                View {route.stopIds.length} stops on map
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Compact Mobile List */}
      <section className="space-y-2.5 px-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-on-surface">
            {PILLS.find((p) => p.id === filter)?.label} ({filteredList.length})
          </h2>
        </div>

        <div className="space-y-2.5">
          {filteredList.map((item) => {
            const saved = isSaved(item.id);
            return (
              <div
                key={item.id}
                onClick={() => onSelectPlace(item)}
                className="flex items-center gap-3 rounded-[14px] border border-outline-variant bg-surface-card p-2.5 active:bg-surface-container cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-20 w-20 shrink-0 rounded-[10px] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1 text-[11px] font-medium text-primary">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{item.locationLabel}</span>
                  </div>
                  <div className="truncate text-sm font-bold text-on-surface">
                    {item.name}
                  </div>
                  <div className="truncate text-xs text-on-surface-variant">
                    {item.subtitle}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-on-surface-variant">
                    {item.rating && !item.primaryMeta.includes('★') && (
                      <>
                        <span className="inline-flex items-center gap-0.5 font-semibold text-on-surface">
                          <Star className="h-3 w-3 fill-primary text-primary" />
                          {item.rating.toFixed(1)}
                        </span>
                        <span>•</span>
                      </>
                    )}
                    <span className="truncate">{item.primaryMeta}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSave(item.id, item.name);
                  }}
                  aria-label="Toggle favorite"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full cursor-pointer ${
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
        </div>
      </section>
    </div>
  );
}
