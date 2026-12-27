import {
  BookOpen,
  Compass,
  Heart,
  Map,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { GalleLogo } from '../components/GalleLogo';
import { useTrip } from '../context/TripContext';
import { Itinerary, Listing } from '../types';
import { MobileDiscoverTab } from './MobileDiscoverTab';
import { MobileExploreTab } from './MobileExploreTab';
import { MobileGuideTab } from './MobileGuideTab';
import { MobileMapTab } from './MobileMapTab';
import { MobilePlaceSheet } from './MobilePlaceSheet';
import { MobileTripTab } from './MobileTripTab';
import { MobileTab } from './mobileTypes';

interface MobileShellProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const TABS: {
  id: MobileTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'explore', label: 'Explore', icon: Search },
  { id: 'map', label: 'Map', icon: Map },
  { id: 'trip', label: 'My Trip', icon: Heart },
  { id: 'guide', label: 'Guide', icon: BookOpen },
];

export function MobileShell({ theme, onToggleTheme }: MobileShellProps) {
  const { items, toastMessage } = useTrip();
  const [tab, setTab] = useState<MobileTab>('discover');
  const [exploreQuery, setExploreQuery] = useState('');
  const [selectedPlace, setSelectedPlace] = useState<Listing | null>(null);
  const [activeItinerary, setActiveItinerary] = useState<Itinerary | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-surface text-on-surface">
      {/* Scrollable Content (Header scrolls naturally — not stationary) */}
      <main className="flex-1 overflow-y-auto no-scrollbar">
        {tab !== 'map' && (
          <header className="flex items-center justify-between px-5 pt-5 pb-2">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface-card text-on-surface cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5">
              <GalleLogo className="h-8 w-8 shrink-0" />
              <div className="leading-none">
                <div className="text-sm font-bold tracking-[0.14em] uppercase text-on-surface">
                  Galle Compass
                </div>
                <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary mt-0.5">
                  Visitor Guide
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setExploreQuery('');
                setTab('explore');
              }}
              aria-label="Search places"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface-card text-on-surface cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
          </header>
        )}

        {tab === 'discover' && (
          <MobileDiscoverTab
            onSelectPlace={setSelectedPlace}
            onOpenExploreSearch={(q) => {
              setExploreQuery(q ?? '');
              setTab('explore');
            }}
            onLoadItineraryOnMap={(route) => {
              setActiveItinerary(route);
              setTab('map');
            }}
          />
        )}
        {tab === 'explore' && (
          <MobileExploreTab
            initialQuery={exploreQuery}
            onSelectPlace={setSelectedPlace}
          />
        )}
        {tab === 'map' && (
          <MobileMapTab
            theme={theme}
            activeItinerary={activeItinerary}
            onClearItinerary={() => setActiveItinerary(null)}
            onSelectPlace={setSelectedPlace}
          />
        )}
        {tab === 'trip' && (
          <MobileTripTab
            onSelectPlace={setSelectedPlace}
            onGoExplore={() => setTab('explore')}
          />
        )}
        {tab === 'guide' && <MobileGuideTab />}
      </main>

      {/* Fixed Native-Style Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="grid h-16 shrink-0 grid-cols-5 border-t border-outline-variant bg-surface-card/95 px-1 backdrop-blur-md"
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition cursor-pointer ${
                active ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              <div
                className={`flex h-7 w-11 items-center justify-center rounded-full transition ${
                  active ? 'bg-primary/15' : ''
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span>{t.label}</span>
              {t.id === 'trip' && items.length > 0 && (
                <span className="absolute top-1.5 right-3 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-on-primary">
                  {items.length}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Slide-out Hamburger Menu Drawer (from left) */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-50 flex justify-start bg-black/60 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-72 flex-col justify-between border-r border-outline-variant bg-surface-card p-5 shadow-2xl"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <GalleLogo className="h-7 w-7" />
                  <span className="text-sm font-bold uppercase tracking-wider text-on-surface">
                    Galle Compass
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full p-1.5 text-on-surface-variant hover:bg-surface-container cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-1">
                {TABS.map((t) => {
                  const Icon = t.icon;
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setTab(t.id);
                        setMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-outline-variant bg-surface py-2.5 text-xs font-semibold text-on-surface cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-primary" />
                  Switch to Light Theme
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-primary" />
                  Switch to Dark Theme
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Full-Screen Mobile Place Detail Sheet */}
      {selectedPlace && (
        <MobilePlaceSheet
          listing={selectedPlace}
          onClose={() => setSelectedPlace(null)}
        />
      )}

      {/* Mobile Toast */}
      {toastMessage && !selectedPlace && (
        <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-primary/40 bg-surface-card px-4 py-2 text-xs font-semibold text-on-surface shadow-xl whitespace-nowrap">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
