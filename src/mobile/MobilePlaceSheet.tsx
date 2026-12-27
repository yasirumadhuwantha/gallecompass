import { ArrowLeft, ExternalLink, Heart, MapPin, Star } from 'lucide-react';
import { useTrip } from '../context/TripContext';
import { Listing } from '../types';

interface MobilePlaceSheetProps {
  listing: Listing;
  onClose: () => void;
}

export function MobilePlaceSheet({ listing, onClose }: MobilePlaceSheetProps) {
  const { items, isSaved, toggleSave, setItemDay } = useTrip();
  const saved = isSaved(listing.id);
  const currentDay = items.find((i) => i.id === listing.id)?.day;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${listing.lat},${listing.lng}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-surface text-on-surface overflow-y-auto">
      {/* Full-bleed Hero Image with Floating Back & Heart */}
      <div className="relative h-72 w-full shrink-0">
        <img
          src={listing.image}
          alt={listing.imageAlt}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-black/45" />

        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 pt-5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => toggleSave(listing.id, listing.name)}
            aria-label={saved ? 'Remove from trip' : 'Save to trip'}
            className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md cursor-pointer ${
              saved
                ? 'bg-primary text-on-primary'
                : 'bg-black/55 text-white'
            }`}
          >
            <Heart className={`h-5 w-5 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="absolute bottom-3 left-4 right-4">
          <span className="inline-block rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-on-primary">
            {listing.category}
          </span>
          <h1 className="mt-1.5 text-2xl font-bold leading-tight text-on-surface">
            {listing.name}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-5 px-5 pb-28 pt-2">
        {/* Quick Meta Row */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-on-surface-variant">
          <span className="inline-flex items-center gap-1 font-medium text-on-surface">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            {listing.locationLabel}
          </span>
          {listing.rating && (
            <span className="inline-flex items-center gap-1 font-semibold text-on-surface">
              <Star className="h-3.5 w-3.5 fill-primary text-primary" />
              {listing.rating.toFixed(1)} ({listing.reviewCount ?? 0})
            </span>
          )}
          <span className="text-primary font-semibold">{listing.primaryMeta}</span>
        </div>

        <p className="text-sm leading-relaxed text-on-surface-variant">
          {listing.about}
        </p>

        {/* Trip Day Selector */}
        <div className="rounded-2xl border border-outline-variant bg-surface-card p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              My Galle Trip
            </span>
            <span className="text-xs font-medium text-primary">
              {saved ? `Saved to Day ${currentDay ?? 1}` : 'Not in trip yet'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {([1, 2] as const).map((day) => {
              const active = saved && currentDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => {
                    if (!saved) {
                      toggleSave(listing.id, listing.name);
                    }
                    setItemDay(listing.id, day);
                  }}
                  className={`rounded-xl py-2.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-surface text-on-surface'
                  }`}
                >
                  {active ? `✓ Day ${day}` : `Add to Day ${day}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Key Facts Grid */}
        {listing.facts.length > 0 && (
          <div className="grid grid-cols-2 gap-2.5">
            {listing.facts.slice(0, 4).map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-outline-variant bg-surface-card p-3"
              >
                <div className="text-[11px] text-on-surface-variant">{fact.label}</div>
                <div className="mt-0.5 text-xs font-semibold text-on-surface">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Address & Distance */}
        <div className="rounded-2xl border border-outline-variant bg-surface-card p-3.5 text-xs space-y-1">
          <div className="font-semibold text-on-surface">{listing.streetAddress}</div>
          <div className="text-on-surface-variant">{listing.routeDistance}</div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-outline-variant bg-surface-card/95 px-4 py-3 backdrop-blur-md">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-bold text-on-primary shadow-lg"
        >
          <ExternalLink className="h-4 w-4" />
          Open Directions in Google Maps
        </a>
      </div>
    </div>
  );
}
