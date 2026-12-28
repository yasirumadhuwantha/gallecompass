import { ArrowDown, ArrowUp, CheckCircle2, ExternalLink, Heart, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { buildGoogleMapsDirectionsUrl, getListingById } from '../data/galleData';
import { Listing, TripDay } from '../types';

interface MobileTripTabProps {
  onSelectPlace: (listing: Listing) => void;
  onGoExplore: () => void;
}

export function MobileTripTab({ onSelectPlace, onGoExplore }: MobileTripTabProps) {
  const { items, moveItem, removeItem, clearAll } = useTrip();
  const [activeDay, setActiveDay] = useState<TripDay>(1);

  const dayItems = items.filter((i) => i.day === activeDay);
  const listings = dayItems.map((i) => getListingById(i.id));
  const directionsUrl = buildGoogleMapsDirectionsUrl(listings);

  return (
    <div className="space-y-4 px-5 pb-8 pt-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-on-surface">My Galle Trip</h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-bold text-accent">
              <CheckCircle2 className="h-3 w-3" />
              Offline Saved
            </span>
          </div>
          <p className="text-xs text-on-surface-variant">
            {items.length} saved {items.length === 1 ? 'stop' : 'stops'} across 2 days
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold text-error cursor-pointer"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Day 1 / Day 2 Segmented Control */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-outline-variant bg-surface-card p-1">
        {([1, 2] as TripDay[]).map((day) => {
          const count = items.filter((i) => i.day === day).length;
          const active = activeDay === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setActiveDay(day)}
              className={`rounded-xl py-2.5 text-xs font-bold transition cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant'
              }`}
            >
              Day {day} ({count})
            </button>
          );
        })}
      </div>

      {/* Stops List */}
      {listings.length === 0 ? (
        <div className="rounded-2xl border border-outline-variant bg-surface-card p-8 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Heart className="h-6 w-6" />
          </div>
          <div className="text-sm font-bold text-on-surface">
            No stops planned for Day {activeDay}
          </div>
          <p className="text-xs text-on-surface-variant">
            Tap the heart icon on any Fort landmark, beach, stay, or restaurant to add it here.
          </p>
          <button
            type="button"
            onClick={onGoExplore}
            className="rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-on-primary cursor-pointer"
          >
            Explore Places
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {listings.map((place, idx) => (
            <div
              key={place.id}
              className="flex items-center gap-3 rounded-2xl border border-outline-variant bg-surface-card p-2.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                {idx + 1}
              </span>
              <img
                src={place.image}
                alt={place.imageAlt}
                onClick={() => onSelectPlace(place)}
                className="h-14 w-14 shrink-0 rounded-[10px] object-cover cursor-pointer"
              />
              <div
                onClick={() => onSelectPlace(place)}
                className="min-w-0 flex-1 cursor-pointer"
              >
                <div className="truncate text-sm font-bold text-on-surface">
                  {place.name}
                </div>
                <div className="truncate text-xs text-on-surface-variant">
                  {place.locationLabel} • {place.primaryMeta}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveItem(place.id, 'up')}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="p-1.5 text-on-surface-variant disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(place.id, 'down')}
                  disabled={idx === listings.length - 1}
                  aria-label="Move down"
                  className="p-1.5 text-on-surface-variant disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(place.id)}
                  aria-label="Remove"
                  className="p-1.5 text-on-surface-variant hover:text-error cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-bold text-on-primary shadow-md"
          >
            <ExternalLink className="h-4 w-4" />
            Open Day {activeDay} Route in Google Maps
          </a>
        </div>
      )}
    </div>
  );
}
