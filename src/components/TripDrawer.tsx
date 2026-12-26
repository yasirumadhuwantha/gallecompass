import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  ExternalLink,
  Heart,
  MapPin,
  Trash2,
  X,
} from 'lucide-react';
import { useTrip } from '../context/TripContext';
import {
  SUGGESTED_ITINERARIES,
  buildGoogleMapsDirectionsUrl,
  getListingById,
} from '../data/galleData';
import { RoutePath, TripDay } from '../types';
import { SafeImage } from './SafeImage';

interface TripDrawerProps {
  onNavigate: (route: RoutePath) => void;
}

export const TripDrawer: React.FC<TripDrawerProps> = ({ onNavigate }) => {
  const {
    items,
    drawerOpen,
    removeItem,
    setItemDay,
    moveItem,
    clearAll,
    loadItinerary,
    closeDrawer,
  } = useTrip();
  const [activeDay, setActiveDay] = useState<TripDay>(1);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  const day1Items = items.filter((i) => i.day === 1);
  const day2Items = items.filter((i) => i.day === 2);
  const currentItems = activeDay === 1 ? day1Items : day2Items;
  const currentListings = currentItems.map((i) => getListingById(i.id));
  const directionsUrl = buildGoogleMapsDirectionsUrl(currentListings);

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="My Galle Trip Planner"
    >
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className="absolute inset-0 bg-[#050C0F]/65 backdrop-blur-sm animate-[fadeIn_220ms_ease_out]"
      />

      {/* Slide-Over Panel */}
      <aside className="relative z-10 w-full max-w-[440px] h-full bg-surface-card border-l border-outline-variant shadow-2xl flex flex-col drawer-slide-in">
        {/* Header */}
        <div className="px-5 py-4 border-b border-outline-variant flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary/15 text-primary border border-primary/35">
              <Calendar className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-headline font-semibold text-[18px] text-on-surface leading-tight">
                My Galle Trip
              </h2>
              <p className="font-body text-[12px] text-on-surface-variant tabular-nums">
                {items.length} saved {items.length === 1 ? 'stop' : 'stops'} · Stored locally
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close trip planner"
            className="chip-glass btn-smooth inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface hover:text-primary cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Day Tabs */}
        <div
          role="tablist"
          aria-label="Choose itinerary day"
          className="px-5 pt-3 pb-2 border-b border-outline-variant grid grid-cols-2 gap-2"
        >
          {([1, 2] as TripDay[]).map((day) => {
            const count = day === 1 ? day1Items.length : day2Items.length;
            const active = activeDay === day;
            return (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveDay(day)}
                className={`btn-smooth min-h-[40px] rounded-full font-label text-label-sm font-medium border cursor-pointer tabular-nums ${
                  active
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:text-on-surface hover:border-primary/40'
                }`}
              >
                Day {day} ({count})
              </button>
            );
          })}
        </div>

        {/* Stops List */}
        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
          {currentListings.length > 0 ? (
            currentListings.map((listing, idx) => (
              <div
                key={listing.id}
                className="panel-enter p-3 rounded-lg bg-surface-container-low border border-outline-variant flex gap-3 items-start hover:border-primary/40 transition-colors"
              >
                <div className="relative w-20 h-16 rounded-md overflow-hidden shrink-0 bg-surface-container">
                  <SafeImage
                    src={listing.image}
                    alt={listing.imageAlt}
                    objectPosition={listing.imagePosition}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-1 left-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-on-primary font-label text-[10px] font-semibold">
                    {idx + 1}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      onNavigate({ page: 'listing', id: listing.id });
                    }}
                    className="font-headline font-semibold text-[14px] text-on-surface hover:text-primary transition-colors text-left line-clamp-1 cursor-pointer"
                  >
                    {listing.name}
                  </button>
                  <p className="font-body text-[11.5px] text-on-surface-variant capitalize line-clamp-1">
                    {listing.category} · {listing.routeDistance}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 mt-2">
                    <button
                      type="button"
                      onClick={() => setItemDay(listing.id, activeDay === 1 ? 2 : 1)}
                      className="btn-smooth px-2.5 py-1 rounded-full bg-surface-card border border-outline-variant font-label text-[11px] text-on-surface-variant hover:text-primary hover:border-primary/40 cursor-pointer"
                    >
                      Move to Day {activeDay === 1 ? 2 : 1}
                    </button>
                    <button
                      type="button"
                      disabled={idx === 0}
                      aria-label={`Move ${listing.name} up`}
                      onClick={() => moveItem(listing.id, 'up')}
                      className="btn-smooth inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-card border border-outline-variant text-on-surface-variant hover:text-primary disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowUp className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === currentListings.length - 1}
                      aria-label={`Move ${listing.name} down`}
                      onClick={() => moveItem(listing.id, 'down')}
                      className="btn-smooth inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-card border border-outline-variant text-on-surface-variant hover:text-primary disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowDown className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${listing.name}`}
                      onClick={() => removeItem(listing.id)}
                      className="btn-smooth ml-auto inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-card border border-outline-variant text-on-surface-variant hover:text-error hover:border-error/40 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-8 px-4 rounded-xl bg-surface-container-low border border-dashed border-outline-variant text-center flex flex-col items-center gap-3">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/12 text-primary">
                <Heart className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-headline font-semibold text-[16px] text-on-surface">
                  Day {activeDay} is empty
                </h3>
                <p className="font-body text-[12.5px] text-on-surface-variant mt-1">
                  Tap the heart on any stay, landmark, or dining spot — or start with a curated route:
                </p>
              </div>
              <div className="w-full flex flex-col gap-2 pt-2">
                {SUGGESTED_ITINERARIES.map((route) => (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => {
                      loadItinerary(route, false);
                      setActiveDay(1);
                    }}
                    className="btn-smooth w-full px-3 py-2.5 rounded-lg bg-surface-card border border-outline-variant hover:border-primary/50 text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="font-label text-[12.5px] font-medium text-on-surface">
                      {route.title}
                    </span>
                    <span className="font-label text-[11px] text-primary shrink-0">
                      + Add {route.stopIds.length} stops
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-outline-variant bg-surface-container-low flex flex-col gap-2">
            {currentListings.length > 0 && (
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-smooth cta-primary-btn w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full bg-primary text-on-primary font-label font-semibold text-label-sm"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Open Day {activeDay} Route in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={clearAll}
              className="btn-smooth w-full inline-flex items-center justify-center gap-1.5 min-h-[38px] rounded-full border border-outline-variant text-on-surface-variant hover:text-error hover:border-error/40 font-label text-[12px] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear all saved stops</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
