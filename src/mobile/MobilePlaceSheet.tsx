import {
  ArrowLeft,
  ExternalLink,
  Heart,
  Mail,
  MapPin,
  MessageSquarePlus,
  Phone,
  Star,
  X,
} from 'lucide-react';
import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Listing } from '../types';

interface MobileReview {
  id: string;
  author: string;
  rating: number;
  quote: string;
  date: string;
}

const REVIEWS_STORAGE_KEY = 'galle-compass-mobile-reviews-v1';

function loadReviewsForPlace(listingId: string): MobileReview[] {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Record<string, MobileReview[]>;
    return Array.isArray(parsed[listingId]) ? parsed[listingId] : [];
  } catch {
    return [];
  }
}

function saveReviewForPlace(listingId: string, review: MobileReview) {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, MobileReview[]>) : {};
    const existing = Array.isArray(parsed[listingId]) ? parsed[listingId] : [];
    parsed[listingId] = [review, ...existing];
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // ignore storage errors
  }
}

interface MobilePlaceSheetProps {
  listing: Listing;
  visitorName?: string;
  onClose: () => void;
}

export function MobilePlaceSheet({
  listing,
  visitorName,
  onClose,
}: MobilePlaceSheetProps) {
  const { items, isSaved, toggleSave, setItemDay } = useTrip();
  const saved = isSaved(listing.id);
  const currentDay = items.find((i) => i.id === listing.id)?.day;

  const [userReviews, setUserReviews] = useState<MobileReview[]>(() =>
    loadReviewsForPlace(listing.id)
  );
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [ratingInput, setRatingInput] = useState(5);
  const [authorInput, setAuthorInput] = useState(visitorName || '');
  const [quoteInput, setQuoteInput] = useState('');
  const [reviewError, setReviewError] = useState<string | null>(null);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${listing.lat},${listing.lng}`
  )}`;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (quoteInput.trim().length < 5) {
      setReviewError('Please write a short review (at least 5 characters).');
      return;
    }
    const next: MobileReview = {
      id: `rev-${Date.now()}`,
      author: authorInput.trim() || 'Galle Visitor',
      rating: ratingInput,
      quote: quoteInput.trim(),
      date: 'Just now',
    };
    saveReviewForPlace(listing.id, next);
    setUserReviews((prev) => [next, ...prev]);
    setQuoteInput('');
    setRatingInput(5);
    setReviewError(null);
    setReviewModalOpen(false);
  };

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
            className="flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => toggleSave(listing.id, listing.name)}
            aria-label={saved ? 'Remove from trip' : 'Save to trip'}
            className={`flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md cursor-pointer ${
              saved ? 'bg-primary text-on-primary' : 'bg-black/55 text-white'
            }`}
          >
            <Heart className={`h-5 w-5 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="absolute bottom-3 left-5 right-5">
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
              {listing.rating.toFixed(1)} ({(listing.reviewCount ?? 0) + userReviews.length})
            </span>
          )}
          <span className="text-primary font-semibold">{listing.primaryMeta}</span>
        </div>

        <p className="text-sm leading-relaxed text-on-surface-variant">
          {listing.about}
        </p>

        {/* Call & Email Contact Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="tel:+94912223456"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-[14px] border border-outline-variant bg-surface-card text-xs font-bold text-on-surface"
          >
            <Phone className="h-4 w-4 text-primary" />
            Call Desk
          </a>
          <a
            href={`mailto:gallcompass@gmail.com?subject=${encodeURIComponent(
              `Enquiry: ${listing.name}`
            )}`}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-[14px] border border-outline-variant bg-surface-card text-xs font-bold text-on-surface"
          >
            <Mail className="h-4 w-4 text-accent" />
            Email Enquiry
          </a>
        </div>

        {/* Trip Day Selector */}
        <div className="rounded-[14px] border border-outline-variant bg-surface-card p-3.5 space-y-2.5">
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
                  className={`min-h-[44px] rounded-[10px] py-2.5 text-xs font-bold transition cursor-pointer ${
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
                className="rounded-[12px] border border-outline-variant bg-surface-card p-3"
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
        <div className="rounded-[14px] border border-outline-variant bg-surface-card p-3.5 text-xs space-y-1">
          <div className="font-semibold text-on-surface">{listing.streetAddress}</div>
          <div className="text-on-surface-variant">{listing.routeDistance}</div>
        </div>

        {/* Visitor Ratings & Reviews */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-on-surface">Visitor Reviews</h2>
            <button
              type="button"
              onClick={() => setReviewModalOpen(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-primary/15 px-3.5 text-xs font-bold text-primary cursor-pointer"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              Add Review
            </button>
          </div>

          {userReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-[14px] border border-primary/30 bg-surface-card p-3.5 space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-on-surface">{rev.author}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-primary">
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                  {rev.rating}.0
                </span>
              </div>
              <p className="text-xs leading-relaxed text-on-surface-variant">
                "{rev.quote}"
              </p>
              <div className="text-[10px] text-on-surface-variant">{rev.date}</div>
            </div>
          ))}

          <div className="rounded-[14px] border border-outline-variant bg-surface-card p-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-on-surface">{listing.review.author}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                {listing.review.rating}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-on-surface-variant">
              "{listing.review.quote}"
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-outline-variant bg-surface-card/95 px-5 py-3 backdrop-blur-md">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[14px] bg-primary py-3 text-sm font-bold text-on-primary shadow-lg"
        >
          <ExternalLink className="h-4 w-4" />
          Open Directions in Google Maps
        </a>
      </div>

      {/* Add Review Modal */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[16px] border border-outline-variant bg-surface-card p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-on-surface">
                Review {listing.name}
              </h3>
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                aria-label="Close review modal"
                className="rounded-full p-1.5 text-on-surface-variant cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-on-surface-variant">
                  <span>Your Rating</span>
                  <span className="text-primary">{ratingInput} / 5</span>
                </div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingInput(star)}
                      aria-label={`Rate ${star} stars`}
                      className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-outline-variant bg-surface cursor-pointer"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= ratingInput
                            ? 'fill-primary text-primary'
                            : 'text-on-surface-variant'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                  Your Name
                </label>
                <input
                  type="text"
                  value={authorInput}
                  onChange={(e) => setAuthorInput(e.target.value)}
                  placeholder="Galle Visitor"
                  className="w-full rounded-[12px] border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                  Experience
                </label>
                <textarea
                  rows={3}
                  value={quoteInput}
                  onChange={(e) => setQuoteInput(e.target.value)}
                  placeholder="Share tips for other Galle visitors..."
                  className="w-full rounded-[12px] border border-outline-variant bg-surface p-3 text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </div>

              {reviewError && (
                <div className="text-xs font-medium text-error">{reviewError}</div>
              )}

              <button
                type="submit"
                className="min-h-[48px] w-full rounded-[14px] bg-primary py-3 text-sm font-bold text-on-primary cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
