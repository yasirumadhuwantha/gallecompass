import React, { Suspense, lazy, useMemo, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Bus,
  Car,
  Clock,
  Compass,
  Download,
  Landmark,
  MapPin,
  Monitor,
  Plus,
  Route,
  Search,
  Smartphone,
  Sparkles,
  Star,
  TrainFront,
  UtensilsCrossed,
} from 'lucide-react';
import { ListingCard } from '../components/ListingCard';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { VisitorEssentials } from '../components/VisitorEssentials';

const CoastalMap = lazy(() =>
  import('../components/CoastalMap').then((mod) => ({ default: mod.CoastalMap })),
);
import { useTrip } from '../context/TripContext';
import {
  ARRIVAL_MODES,
  IMAGES,
  LISTINGS,
  MAP_PINS,
  SUGGESTED_ITINERARIES,
  getFeaturedByCategory,
  getListingById,
} from '../data/galleData';
import { ArrivalModeId, ListingCategory, RoutePath } from '../types';

interface HomePageProps {
  onNavigate: (route: RoutePath) => void;
}

const POPULAR_IDS = [
  'galle-lighthouse',
  'dutch-reformed-church',
  'unawatuna-bay',
  'flag-rock-bastion',
];

const QUICK_BADGES: Record<string, { label: string; rating: string }> = {
  'galle-lighthouse': { label: 'Utrecht Bastion', rating: '4.9' },
  'dutch-reformed-church': { label: 'Church Street', rating: '4.7' },
  'unawatuna-bay': { label: '15 min south', rating: '4.7' },
  'flag-rock-bastion': { label: 'Sunset Point', rating: '4.9' },
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [plannerTab, setPlannerTab] = useState<ListingCategory>('attractions');
  const [arrivalMode, setArrivalMode] = useState<ArrivalModeId>('train');
  const [searchQuery, setSearchQuery] = useState('');
  const { loadItinerary, setActiveItinerary } = useTrip();

  const activeArrival =
    ARRIVAL_MODES.find((m) => m.id === arrivalMode) ?? ARRIVAL_MODES[0];

  const popularDestinations = useMemo(
    () =>
      POPULAR_IDS.map((id) => LISTINGS.find((l) => l.id === id)).filter(
        Boolean,
      ) as typeof LISTINGS,
    [],
  );

  const featuredStays = useMemo(() => getFeaturedByCategory('stays'), []);
  const featuredAttractions = useMemo(() => getFeaturedByCategory('attractions'), []);
  const featuredDining = useMemo(() => getFeaturedByCategory('dining'), []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return LISTINGS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.locationLabel.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const handlePlannerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (searchResults.length === 1) {
      onNavigate({ page: 'listing', id: searchResults[0].id });
      return;
    }
    if (plannerTab === 'stays') {
      onNavigate({ page: 'stays', initialQuery: q || undefined });
    } else if (plannerTab === 'dining') {
      onNavigate({ page: 'dining', initialQuery: q || undefined });
    } else {
      onNavigate({ page: 'attractions', initialQuery: q || undefined });
    }
  };

  const renderArrivalIcon = (id: ArrivalModeId) => {
    if (id === 'train') return <TrainFront className="w-3.5 h-3.5" aria-hidden="true" />;
    if (id === 'road') return <Bus className="w-3.5 h-3.5" aria-hidden="true" />;
    return <Car className="w-3.5 h-3.5" aria-hidden="true" />;
  };

  const plannerTabs: { id: ListingCategory; label: string; icon: React.ReactNode }[] = [
    {
      id: 'attractions',
      label: 'Places',
      icon: <Compass className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'stays',
      label: 'Stays',
      icon: <BedDouble className="w-4 h-4" aria-hidden="true" />,
    },
    {
      id: 'dining',
      label: 'Dining',
      icon: <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />,
    },
  ];

  const ctaLabel =
    plannerTab === 'stays'
      ? 'Explore Stays'
      : plannerTab === 'dining'
        ? 'Explore Dining'
        : 'Explore Places';

  return (
    <main className="flex-1">
      {/* Cinematic Full-Bleed Dark Coastal Hero */}
      <section className="relative w-full overflow-hidden">
        {/* Background Photo */}
        <div className="absolute inset-0">
          <img
            src={IMAGES.heroAerial}
            alt=""
            aria-hidden="true"
            className="hero-bg-photo w-full h-full object-cover object-center scale-[1.02]"
          />
          {/* Atmospheric Adaptive Coastal Gradient Overlays */}
          <div
            aria-hidden="true"
            className="hero-overlay-lr absolute inset-0 transition-all duration-300"
          />
          <div
            aria-hidden="true"
            className="hero-overlay-tb absolute inset-0 transition-all duration-300"
          />
        </div>

        {/* Hero Foreground Container */}
        <div className="relative z-10 max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-28 md:pt-36 pb-10 flex flex-col gap-10 lg:gap-14">
          {/* Upper Hero Split: Editorial Copy + Floating Glass Planner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="inline-flex items-center gap-3 self-start">
                <span className="w-8 h-[1.5px] bg-primary" aria-hidden="true" />
                <span className="font-label text-[11px] md:text-[12px] font-medium tracking-[0.22em] text-primary uppercase">
                  Southern Sri Lanka · UNESCO Fort
                </span>
              </div>

              <h1 className="hero-copy-shadow font-headline font-semibold text-display-lg-mobile md:text-[54px] md:leading-[62px] text-on-surface text-balance">
                Coastal Heritage That Stays With You
              </h1>

              <p className="hero-copy-shadow font-body text-body-lg text-on-surface/90 max-w-[520px] text-pretty">
                Discover 400-year-old coral-stone ramparts, golden reef-sheltered
                beaches, boutique courtyards, and iconic southern kitchens across Galle.
              </p>

              {/* Primary + Secondary Hero Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'attractions' })}
                  className="group btn-smooth cta-primary-btn inline-flex items-center gap-2.5 min-h-[48px] px-7 rounded-full bg-primary text-on-primary font-label font-semibold text-label-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Explore Places</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home', scrollToMap: true })}
                  className="group btn-smooth inline-flex items-center gap-3 min-h-[48px] pr-3 rounded-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="chip-glass inline-flex items-center justify-center w-11 h-11 rounded-full backdrop-blur-md text-on-surface transition-all duration-300 group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:text-primary">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="font-label text-label-lg font-medium text-on-surface">
                      Interactive Map
                    </span>
                    <span className="font-body text-[12px] text-on-surface-variant">
                      Explore Galle Fort live
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Right Floating Glass Planner Card */}
            <div className="lg:col-span-5 lg:justify-self-end w-full max-w-[440px]">
              <form
                onSubmit={handlePlannerSubmit}
                className="glass-panel rounded-xl p-6 flex flex-col gap-5"
              >
                <div>
                  <h2 className="font-headline font-semibold text-[22px] text-on-surface">
                    Where to next?
                  </h2>
                  <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
                    Plan your perfect stop in Galle
                  </p>
                </div>

                {/* 3 Icon Tabs with Mint Active Underline */}
                <div
                  role="tablist"
                  aria-label="Choose category to explore"
                  className="grid grid-cols-3 border-b border-outline-variant"
                >
                  {plannerTabs.map((tab, idx) => {
                    const active = plannerTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setPlannerTab(tab.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowRight') {
                            e.preventDefault();
                            setPlannerTab(plannerTabs[(idx + 1) % plannerTabs.length].id);
                          } else if (e.key === 'ArrowLeft') {
                            e.preventDefault();
                            setPlannerTab(
                              plannerTabs[(idx - 1 + plannerTabs.length) % plannerTabs.length].id,
                            );
                          }
                        }}
                        className={`relative flex flex-col items-center justify-center gap-1.5 pb-3 pt-1 font-label text-[12px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:text-primary ${
                          active
                            ? 'text-on-surface'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        <span className={active ? 'text-primary' : 'text-on-surface-variant'}>
                          {tab.icon}
                        </span>
                        <span>{tab.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-primary shadow-[0_0_10px_rgba(118,230,198,0.8)]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Search Input */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="hero-search-input"
                    className="font-label text-[11px] uppercase tracking-[0.1em] text-on-surface-variant"
                  >
                    Destination or Dish
                  </label>
                  <div className="relative flex items-center">
                    <Search
                      className="w-4 h-4 absolute left-3.5 text-primary pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="hero-search-input"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Lighthouse, Unawatuna, Hoppers..."
                      className="input-glass w-full min-h-[44px] pl-10 pr-4 rounded-lg text-on-surface font-body text-body-md placeholder:text-on-surface-variant/75 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/25"
                    />
                  </div>
                </div>

                {/* Live Search Quick Matches */}
                {searchQuery.trim().length > 0 && (
                  <div className="panel-enter -mt-2">
                    {searchResults.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {searchResults.slice(0, 4).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              onNavigate({ page: 'listing', id: item.id })
                            }
                            className="chip-glass btn-smooth inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:border-primary/45 font-label text-[12px] text-on-surface cursor-pointer"
                          >
                            <span>{item.name}</span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="font-body text-[12px] text-on-surface-variant">
                        No direct match — try Fort, Beach, or Curry.
                      </p>
                    )}
                  </div>
                )}

                {/* Getting Here Compact Selector */}
                <div className="flex flex-col gap-2">
                  <span className="font-label text-[11px] uppercase tracking-[0.1em] text-on-surface-variant">
                    Getting Here
                  </span>
                  <div
                    role="tablist"
                    aria-label="How to get to Galle"
                    className="grid grid-cols-3 gap-1.5"
                  >
                    {ARRIVAL_MODES.map((mode, idx) => {
                      const active = mode.id === arrivalMode;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setArrivalMode(mode.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'ArrowRight') {
                              e.preventDefault();
                              setArrivalMode(ARRIVAL_MODES[(idx + 1) % ARRIVAL_MODES.length].id);
                            } else if (e.key === 'ArrowLeft') {
                              e.preventDefault();
                              setArrivalMode(
                                ARRIVAL_MODES[(idx - 1 + ARRIVAL_MODES.length) % ARRIVAL_MODES.length].id,
                              );
                            }
                          }}
                          className={`btn-smooth inline-flex items-center justify-center gap-1.5 min-h-[38px] px-2 rounded-lg font-label text-[11.5px] font-medium border cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-primary/18 text-primary border-primary/45'
                              : 'chip-glass text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          {renderArrivalIcon(mode.id)}
                          <span className="truncate">{mode.label.split(' ')[0]}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p
                    key={activeArrival.id}
                    className="panel-enter font-body text-[12px] leading-[18px] text-on-surface-variant bg-surface-container-low/80 border border-outline-variant rounded-lg px-3 py-2"
                  >
                    {activeArrival.description}
                  </p>
                </div>

                <button
                  type="submit"
                  className="group btn-smooth cta-primary-btn w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg bg-primary text-on-primary font-label font-semibold text-label-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </form>
            </div>
          </div>

          {/* Lower Hero Strip: Popular Places Cards + Glass Highlights */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-end pt-2">
            {/* Popular Places Row */}
            <div className="xl:col-span-7 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline font-medium text-[15px] text-on-surface">
                  Popular Places
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'attractions' })}
                  className="font-label text-[12px] text-primary hover:underline cursor-pointer"
                >
                  View all
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {popularDestinations.map((place) => {
                  const badge = QUICK_BADGES[place.id] ?? {
                    label: place.locationLabel,
                    rating: '4.8',
                  };
                  return (
                    <button
                      key={place.id}
                      type="button"
                      onClick={() => onNavigate({ page: 'listing', id: place.id })}
                      className="group listing-card-elevated relative aspect-[4/4.2] rounded-lg overflow-hidden border border-outline-variant bg-surface-card text-left cursor-pointer transition-all duration-350 hover:border-primary/60 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <SafeImage
                        src={place.image}
                        alt={place.imageAlt}
                        objectPosition={place.imagePosition}
                        loading="eager"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#071114]/92 via-[#071114]/25 to-transparent"
                      />
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-col gap-0.5">
                        <span className="font-headline font-semibold text-[13px] leading-tight text-[#F2F7F6] line-clamp-1">
                          {place.name.replace('Dutch Reformed Church', 'Dutch Church')}
                        </span>
                        <div className="flex items-center justify-between gap-1 text-[10.5px] text-[#DCE8E6]/85">
                          <span className="truncate">{badge.label}</span>
                          <span className="inline-flex items-center gap-0.5 text-[#F5B971] font-medium shrink-0 tabular-nums">
                            <Star className="w-2.5 h-2.5 fill-[#F5B971] text-[#F5B971]" aria-hidden="true" />
                            {badge.rating}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Glass Highlight Features Strip */}
            <div className="xl:col-span-5 glass-strip rounded-xl p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col items-center text-center gap-2">
                <Landmark className="w-5 h-5 text-primary" aria-hidden="true" />
                <span className="font-label text-[11.5px] leading-tight text-on-surface/90">
                  UNESCO Heritage
                </span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 sm:border-l sm:border-outline-variant">
                <Compass className="w-5 h-5 text-primary" aria-hidden="true" />
                <span className="font-label text-[11.5px] leading-tight text-on-surface/90">
                  Live Fort Map
                </span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 sm:border-l sm:border-outline-variant">
                <UtensilsCrossed className="w-5 h-5 text-primary" aria-hidden="true" />
                <span className="font-label text-[11.5px] leading-tight text-on-surface/90">
                  Local Kitchens
                </span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 sm:border-l sm:border-outline-variant">
                <Sparkles className="w-5 h-5 text-primary" aria-hidden="true" />
                <span className="font-label text-[11.5px] leading-tight text-on-surface/90">
                  Curated Picks
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atmospheric Stats Bar */}
      <section className="stats-bar border-y border-outline-variant">
        <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-6 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          <div className="flex flex-col">
            <span className="font-headline font-semibold text-[24px] md:text-[26px] text-primary tabular-nums">
              400+
            </span>
            <span className="font-body text-[12.5px] text-on-surface-variant">
              Years of Heritage
            </span>
          </div>
          <div className="flex flex-col md:border-l md:border-outline-variant md:pl-6">
            <span className="font-headline font-semibold text-[24px] md:text-[26px] text-primary tabular-nums">
              {LISTINGS.length}
            </span>
            <span className="font-body text-[12.5px] text-on-surface-variant">
              Curated Locations
            </span>
          </div>
          <div className="flex flex-col md:border-l md:border-outline-variant md:pl-6">
            <span className="font-headline font-semibold text-[24px] md:text-[26px] text-primary tabular-nums">
              {MAP_PINS.length}
            </span>
            <span className="font-body text-[12.5px] text-on-surface-variant">
              Interactive Map Pins
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 md:border-l md:border-outline-variant md:pl-6">
            <div className="flex flex-col">
              <span className="font-headline font-semibold text-[24px] md:text-[26px] text-primary tabular-nums">
                4.8
              </span>
              <span className="font-body text-[12.5px] text-on-surface-variant">
                Visitor Rating
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-0.5" aria-label="4.8 out of 5 stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className="w-3.5 h-3.5 fill-primary text-primary"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Galle Fort Map (Code-Split Lazy Load) */}
      <Suspense
        fallback={
          <section
            id="coastal-map"
            className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-section"
          >
            <div className="rounded-xl bg-surface-card border border-outline-variant p-gutter-lg min-h-[420px] skeleton-shimmer" />
          </section>
        }
      >
        <CoastalMap onNavigate={onNavigate} />
      </Suspense>

      {/* Live Weather, Best Time to Visit, Currency Helper & Practical Tips */}
      <VisitorEssentials />

      {/* Suggested Itineraries */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-section">
        <Reveal variant="fade-up">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-md">
            <div>
              <span className="font-label text-[11px] uppercase tracking-[0.18em] text-primary block mb-1">
                Curated Routes
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Suggested Itineraries
              </h2>
            </div>
            <span className="font-label text-label-sm text-on-surface-variant">
              Preview ordered stops on the map or add to My Trip
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {SUGGESTED_ITINERARIES.map((itinerary, idx) => (
            <Reveal
              key={itinerary.id}
              variant="fade-up"
              delay={idx * 160}
              className="h-full"
            >
              <article className="group listing-card-elevated flex flex-col h-full bg-surface-card border border-outline-variant rounded-xl overflow-hidden transition-all duration-350 hover:border-primary/45 hover:-translate-y-1">
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-container-low">
                  <SafeImage
                    src={itinerary.image}
                    alt={itinerary.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071114]/88 via-[#071114]/25 to-transparent"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A1417]/75 backdrop-blur-md border border-white/15 font-label text-[11px] font-medium text-[#76E6C6]">
                    <Route className="w-3 h-3" aria-hidden="true" />
                    {itinerary.accentTag}
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[#F2F7F6]">
                    <span className="inline-flex items-center gap-1 font-label text-[11.5px] opacity-90">
                      <Clock className="w-3.5 h-3.5 text-[#76E6C6]" aria-hidden="true" />
                      {itinerary.duration}
                    </span>
                    <span className="font-label text-[11.5px] text-[#F5B971] tabular-nums">
                      {itinerary.distance}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-gutter-md gap-3">
                  <div>
                    <h3 className="font-headline font-semibold text-[19px] text-on-surface group-hover:text-primary transition-colors">
                      {itinerary.title}
                    </h3>
                    <p className="font-body text-[13px] text-on-surface-variant mt-1">
                      {itinerary.summary}
                    </p>
                  </div>

                  {/* Ordered Stop Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {itinerary.stopIds.map((stopId, sIdx) => {
                      const stop = getListingById(stopId);
                      return (
                        <span
                          key={stopId}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-low border border-outline-variant font-label text-[11px] text-on-surface-variant"
                        >
                          <span className="text-primary font-semibold">{sIdx + 1}.</span>
                          <span className="truncate max-w-[120px]">
                            {stop.name
                              .replace('Dutch Reformed Church', 'Dutch Church')
                              .replace("Pedlar's Verandah Café", "Pedlar's Café")
                              .replace('Flag Rock Street Carts', 'Street Carts')
                              .replace('Thaproban Cove House', 'Thaproban')}
                          </span>
                        </span>
                      );
                    })}
                  </div>

                  <div className="mt-auto pt-3 border-t border-outline-variant flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveItinerary(itinerary);
                        onNavigate({ page: 'home', scrollToMap: true });
                      }}
                      className="btn-smooth cta-primary-btn flex-1 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 rounded-full bg-primary text-on-primary font-label font-semibold text-[12.5px] cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View on Map</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => loadItinerary(itinerary, true)}
                      className="btn-smooth inline-flex items-center justify-center gap-1 min-h-[40px] px-3.5 rounded-full bg-surface-container-low border border-outline-variant hover:border-primary/50 hover:text-primary font-label text-[12.5px] text-on-surface cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add to Trip</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Strip 1: Hotels & Stays */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-section">
        <Reveal variant="fade-up">
          <div className="flex items-baseline justify-between gap-gutter-md mb-gutter-md">
            <div>
              <span className="font-label text-[11px] uppercase tracking-[0.18em] text-primary block mb-1">
                Boutique &amp; Coastal
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Hotels &amp; Stays
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'stays' })}
              className="group btn-smooth inline-flex items-center gap-gutter-xs min-h-[44px] font-label text-label-lg text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>All stays</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {featuredStays.map((stay, idx) => (
            <Reveal key={stay.id} variant="fade-up" delay={idx * 160} className="h-full">
              <ListingCard
                listingId={stay.id}
                image={stay.image}
                imageAlt={stay.imageAlt}
                imagePosition={stay.imagePosition}
                title={stay.name}
                titleRight={stay.primaryMeta}
                subtitle={stay.locationLabel}
                footerLeft={stay.footerLeft}
                actionLabel="Details"
                headingTag="h3"
                onClick={() => onNavigate({ page: 'listing', id: stay.id })}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Strip 2: Locations & Attractions */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-section">
        <Reveal variant="fade-up">
          <div className="flex items-baseline justify-between gap-gutter-md mb-gutter-md">
            <div>
              <span className="font-label text-[11px] uppercase tracking-[0.18em] text-primary block mb-1">
                Ramparts &amp; Beaches
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Locations &amp; Attractions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'attractions' })}
              className="group btn-smooth inline-flex items-center gap-gutter-xs min-h-[44px] font-label text-label-lg text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>All attractions</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {featuredAttractions.map((item, idx) => (
            <Reveal key={item.id} variant="fade-up" delay={idx * 160} className="h-full">
              <ListingCard
                listingId={item.id}
                image={item.image}
                imageAlt={item.imageAlt}
                imagePosition={item.imagePosition}
                title={item.name}
                subtitle={item.subtitle}
                footerLeft={item.footerLeft}
                footerLeftTone="primary"
                actionLabel="Details"
                headingTag="h3"
                onClick={() => onNavigate({ page: 'listing', id: item.id })}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Strip 3: Food & Restaurants */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-section">
        <Reveal variant="fade-up">
          <div className="flex items-baseline justify-between gap-gutter-md mb-gutter-md">
            <div>
              <span className="font-label text-[11px] uppercase tracking-[0.18em] text-primary block mb-1">
                Southern Flavours
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Food &amp; Restaurants
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'dining' })}
              className="group btn-smooth inline-flex items-center gap-gutter-xs min-h-[44px] font-label text-label-lg text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>All dining</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {featuredDining.map((spot, idx) => (
            <Reveal key={spot.id} variant="fade-up" delay={idx * 160} className="h-full">
              <ListingCard
                listingId={spot.id}
                image={spot.image}
                imageAlt={spot.imageAlt}
                imagePosition={spot.imagePosition}
                title={spot.name}
                subtitle={spot.locationLabel}
                footerLeft={spot.footerLeft}
                actionLabel="Details"
                headingTag="h3"
                onClick={() => onNavigate({ page: 'listing', id: spot.id })}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Companion Apps Showcase & Download Section */}
      <section className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-section pb-6">
        <Reveal variant="fade-up">
          <div className="rounded-xl border border-outline-variant bg-surface-card p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="font-label text-[11px] uppercase tracking-[0.18em] text-primary block">
                Mobile &amp; Desktop Apps
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Take Galle Compass With You
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-2xl leading-relaxed">
                Explore UNESCO Galle Fort on the move with our dedicated Android Visitor App—featuring offline saved Day 1 / Day 2 trips, an interactive OpenStreetMap pin explorer, near-me sorting, and instant LKR currency conversion. Management staff can also run the standalone Windows desktop app.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs text-on-surface-variant">
                <div className="flex items-center gap-2.5 rounded-lg bg-surface-container-low px-3.5 py-2.5 border border-outline-variant">
                  <Smartphone className="w-4 h-4 text-primary shrink-0" />
                  <span>Offline-ready Day 1 / Day 2 Trip Planner</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-lg bg-surface-container-low px-3.5 py-2.5 border border-outline-variant">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>Interactive Fort Map &amp; Near-Me Filter</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://github.com/yasirumadhuwantha/gallecompass/releases/latest/download/Galle-Compass-Visitor-1.0.0.apk"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-smooth inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-on-primary font-label font-semibold text-sm shadow-lg"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Android App (.apk)
                </a>

                <a
                  href="https://github.com/yasirumadhuwantha/gallecompass/releases/latest/download/Galle-Compass-Staff-1.0.0.exe"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-smooth inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full border border-outline bg-surface hover:border-primary/60 text-on-surface font-label font-medium text-sm"
                >
                  <Monitor className="w-4 h-4 text-primary" aria-hidden="true" />
                  Staff Desktop (.exe)
                </a>

                <a
                  href="https://github.com/yasirumadhuwantha/gallecompass/releases/latest"
                  target="_blank"
                  rel="noreferrer"
                  className="font-label text-xs font-medium text-primary hover:underline px-2"
                >
                  View Release Notes →
                </a>
              </div>
            </div>

            {/* Compact Phone Preview Mockup */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[290px] rounded-[24px] border-2 border-outline bg-surface p-3.5 shadow-2xl space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="font-headline text-[11px] font-bold tracking-[0.14em] uppercase text-on-surface">
                    Galle Compass
                  </span>
                  <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                    Android APK v1.0
                  </span>
                </div>

                <div className="relative h-36 overflow-hidden rounded-[12px] border border-outline-variant">
                  <SafeImage
                    src={IMAGES.lighthouseReal}
                    alt="Galle Lighthouse mobile preview"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#E6A93B]">
                      UNESCO Fort · 5 min walk
                    </div>
                    <div className="text-sm font-bold">Galle Fort Lighthouse</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                  <div className="rounded-[10px] bg-surface-card border border-outline-variant p-2">
                    <div className="font-bold text-primary">20</div>
                    <div className="text-on-surface-variant text-[10px]">Places</div>
                  </div>
                  <div className="rounded-[10px] bg-surface-card border border-outline-variant p-2">
                    <div className="font-bold text-primary">3</div>
                    <div className="text-on-surface-variant text-[10px]">Routes</div>
                  </div>
                  <div className="rounded-[10px] bg-surface-card border border-outline-variant p-2">
                    <div className="font-bold text-primary">Offline</div>
                    <div className="text-on-surface-variant text-[10px]">My Trip</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
};
