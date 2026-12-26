import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Heart,
  Mail,
  MapPin,
  Maximize2,
} from 'lucide-react';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { useTrip } from '../context/TripContext';
import { getListingById } from '../data/galleData';
import { ListingCategory, RoutePath } from '../types';

interface ListingDetailPageProps {
  listingId: string;
  onNavigate: (route: RoutePath) => void;
}

const BACK_LABELS: Record<ListingCategory, string> = {
  stays: 'Back to Hotels & Stays',
  attractions: 'Back to Locations & Attractions',
  dining: 'Back to Food & Restaurants',
};

export const ListingDetailPage: React.FC<ListingDetailPageProps> = ({
  listingId,
  onNavigate,
}) => {
  const listing = getListingById(listingId);
  const { isSaved, toggleSave } = useTrip();
  const saved = isSaved(listing.id);

  const [activeIndex, setActiveIndex] = useState(0);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setMapLoaded(false);
    setLightboxOpen(false);
  }, [listingId]);

  const activePhoto = listing.gallery[activeIndex] ?? listing.gallery[0];
  const embedUrl = `https://maps.google.com/maps?q=${listing.lat},${listing.lng}(${encodeURIComponent(listing.name)})&z=16&hl=en&output=embed`;
  const externalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listing.mapQuery)}`;

  return (
    <main className="flex-1">
      <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-gutter-lg">
        <div className="mb-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate({ page: listing.category })}
            className="group btn-smooth inline-flex items-center gap-gutter-xs min-h-[44px] font-label text-label-lg text-primary hover:text-accent-text cursor-pointer"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>{BACK_LABELS[listing.category]}</span>
          </button>
        </div>

        {/* Title & Key Facts */}
        <div className="flex flex-col gap-gutter-md mb-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-sm text-accent">
                {listing.streetAddress}
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                {listing.name}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                aria-pressed={saved}
                onClick={() => toggleSave(listing.id, listing.name)}
                className={`btn-smooth inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full border font-label text-label-lg cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  saved
                    ? 'bg-primary/15 border-primary/50 text-primary'
                    : 'bg-surface-card border-outline-variant text-on-surface hover:border-primary/45 hover:text-primary'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${saved ? 'fill-primary' : ''}`}
                  aria-hidden="true"
                />
                <span>{saved ? 'Saved' : 'Save to Trip'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    page: 'contact',
                    prefillTopic: listing.enquiryTopic,
                    prefillSubject: listing.name,
                  })
                }
                className="btn-smooth cta-primary-btn inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg rounded-full bg-primary text-on-primary font-label font-semibold text-label-lg cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Enquire</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm p-gutter-md bg-surface-card border border-outline-variant rounded-lg shadow-xs">
            {listing.facts.map((fact) => (
              <div key={fact.label}>
                <span className="font-label text-label-sm text-on-surface-variant block">
                  {fact.label}
                </span>
                <span
                  className={`font-label text-label-lg tabular-nums ${
                    fact.accent === 'primary' ? 'text-primary' : 'text-on-surface'
                  }`}
                >
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery + Google Map & Review */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <figure className="bg-surface-card border border-outline-variant rounded-xl overflow-hidden shadow-xs">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open photo in fullscreen lightbox"
                className="group relative block w-full aspect-[16/10] bg-surface-container-low cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div key={activePhoto.src} className="panel-enter w-full h-full">
                  <SafeImage
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    objectPosition={activePhoto.objectPosition}
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="btn-smooth absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A1417]/75 backdrop-blur-md border border-white/20 text-[#F2F7F6] font-label text-[12px] group-hover:bg-[#0A1417]/90">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View fullscreen</span>
                </span>
              </button>
              <figcaption className="px-gutter-md py-gutter-sm bg-surface-container-low border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-md text-on-surface">
                  {activePhoto.caption}
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  {activePhoto.attribution}
                </span>
              </figcaption>
            </figure>

            <div
              className="grid grid-cols-3 gap-gutter-sm"
              role="group"
              aria-label="Gallery thumbnails"
            >
              {listing.gallery.map((photo, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={photo.caption}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveIndex(index)}
                    className={`btn-smooth aspect-[16/10] rounded-lg overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      active
                        ? 'border-2 border-primary ring-2 ring-primary/20 shadow-sm'
                        : 'border border-outline-variant hover:border-primary opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={photo.src}
                      alt={`Thumbnail ${index + 1}: ${photo.alt}`}
                      objectPosition={photo.objectPosition}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <Reveal variant="fade-up" delay={140}>
              <section className="p-gutter-lg bg-surface-card border border-outline-variant rounded-xl flex flex-col gap-gutter-sm shadow-xs">
                <h2 className="font-headline text-headline-md text-on-surface">
                  About
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
                  {listing.about}
                </p>
              </section>
            </Reveal>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
            {/* Real Embedded Google Map */}
            <Reveal variant="fade-up" delay={160}>
              <section className="bg-surface-card border border-outline-variant rounded-xl overflow-hidden shadow-xs">
                <div className="p-gutter-md border-b border-outline-variant flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-headline text-title-lg text-on-surface">
                    Location on Map
                  </h2>
                  <span className="font-label text-label-sm text-primary tabular-nums whitespace-nowrap">
                    {listing.routeDistance}
                  </span>
                </div>
                <div className="relative bg-surface-container-low min-h-[260px]">
                  {!mapLoaded && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 skeleton-shimmer flex flex-col items-center justify-center gap-2 text-on-surface-variant"
                    >
                      <MapPin className="w-5 h-5 animate-pulse text-primary" />
                      <span className="font-label text-label-sm">Loading map…</span>
                    </div>
                  )}
                  <iframe
                    key={embedUrl}
                    title={`Google Map of ${listing.name}`}
                    src={embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    onLoad={() => setMapLoaded(true)}
                    className={`map-embed-frame w-full h-[260px] border-0 transition-opacity duration-700 ease-out ${
                      mapLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>
                <div className="p-gutter-sm border-t border-outline-variant bg-surface-container-low">
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-smooth w-full inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-full bg-surface text-on-surface border border-outline-variant font-label text-label-sm hover:border-primary hover:bg-surface-card"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </section>
            </Reveal>

            <Reveal variant="fade-up" delay={280}>
              <section className="p-gutter-md bg-surface-card border border-outline-variant rounded-xl flex flex-col gap-gutter-sm shadow-xs">
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <h2 className="font-headline text-title-lg text-on-surface">
                    Guest Reviews
                  </h2>
                  <span className="font-label text-label-lg text-accent tabular-nums whitespace-nowrap">
                    {listing.review.rating}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant border-t border-outline-variant pt-gutter-sm">
                  {listing.review.quote} — {listing.review.author}
                </p>
              </section>
            </Reveal>
          </aside>
        </div>
      </div>

      {lightboxOpen && (
        <PhotoLightbox
          photos={listing.gallery}
          activeIndex={activeIndex}
          onClose={() => setLightboxOpen(false)}
          onChangeIndex={setActiveIndex}
        />
      )}
    </main>
  );
};
