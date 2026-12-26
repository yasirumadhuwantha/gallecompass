import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Heart,
  Map as MapIcon,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useTrip } from '../context/TripContext';
import { RoutePath } from '../types';

interface HeaderProps {
  currentPage: RoutePath['page'];
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (route: RoutePath) => void;
}

const NAV_ITEMS: {
  page: Exclude<RoutePath['page'], 'listing'>;
  label: string;
  mobileLabel: string;
}[] = [
  { page: 'home', label: 'Home', mobileLabel: 'Home' },
  { page: 'stays', label: 'Stays', mobileLabel: 'Hotels & Stays' },
  { page: 'attractions', label: 'Attractions', mobileLabel: 'Locations & Attractions' },
  { page: 'dining', label: 'Dining', mobileLabel: 'Food & Restaurants' },
  { page: 'contact', label: 'Contact', mobileLabel: 'Contact & Enquiry' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  theme,
  onToggleTheme,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { items: tripItems, openDrawer } = useTrip();
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const container = navRef.current;
      const activeEl = itemRefs.current[currentPage];
      if (!container || !activeEl) {
        setIndicator((prev) => ({ ...prev, ready: false }));
        return;
      }
      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        ready: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [currentPage]);

  const handleNav = (route: RoutePath) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isHome = currentPage === 'home';
  const useSolidGlass = scrolled || !isHome || mobileOpen;
  const isDark = theme === 'dark';

  return (
    <header
      className={`${
        isHome ? 'fixed' : 'sticky'
      } top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useSolidGlass ? 'glass-nav-scrolled py-2.5' : 'glass-nav-top py-4'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl flex items-center justify-between gap-gutter-md">
        {/* Brand Mark */}
        <button
          type="button"
          onClick={() => handleNav({ page: 'home' })}
          className="group btn-smooth inline-flex items-center gap-3 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full cursor-pointer whitespace-nowrap shrink-0 text-left"
        >
          <span className="inline-flex items-center justify-center w-[38px] h-[38px] rounded-full bg-primary/15 border border-primary/40 text-primary shrink-0 transition-transform duration-500 group-hover:rotate-45">
            <Compass className="w-[20px] h-[20px]" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-headline font-semibold text-[16px] md:text-[17px] tracking-[0.14em] text-on-surface uppercase">
              Galle Compass
            </span>
            <span className="text-[9.5px] tracking-[0.18em] text-on-surface-variant uppercase mt-1 hidden sm:block">
              Heritage · Coast · Culture
            </span>
          </span>
        </button>

        {/* Center Navigation Links with Smooth Sliding Active Underline */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden md:flex relative items-center gap-1"
        >
          {indicator.ready && (
            <span
              aria-hidden="true"
              className="absolute bottom-1 h-[2px] rounded-full bg-primary shadow-[0_0_10px_var(--gc-primary)] transition-all duration-350"
              style={{
                left: indicator.left + 16,
                width: Math.max(indicator.width - 32, 16),
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          )}
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                ref={(el) => {
                  itemRefs.current[item.page] = el;
                }}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNav({ page: item.page })}
                className={`relative z-10 inline-flex items-center min-h-[44px] px-4 rounded-full font-label text-label-lg transition-colors duration-250 whitespace-nowrap shrink-0 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active
                    ? 'text-primary font-medium'
                    : 'text-on-surface/85 hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions — Theme Switcher sits at the Right Corner */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-label="Search destinations"
            onClick={() => {
              if (currentPage === 'home') {
                const el = document.getElementById('hero-search-input');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  setTimeout(() => el.focus(), 350);
                  return;
                }
              }
              handleNav({ page: 'attractions' });
            }}
            className="hidden lg:inline-flex chip-glass btn-smooth items-center justify-center w-[42px] h-[42px] rounded-full text-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Search className="w-[17px] h-[17px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleNav({ page: 'home', scrollToMap: true })}
            className="group hidden sm:inline-flex btn-smooth cta-primary-btn items-center gap-2 min-h-[42px] px-5 rounded-full bg-primary text-on-primary font-label font-semibold text-label-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <MapIcon className="w-4 h-4" aria-hidden="true" />
            <span>Explore Map</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          {/* My Trip Favorites Button */}
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open My Trip (${tripItems.length} saved)`}
            title="My Galle Trip"
            className="chip-glass btn-smooth relative inline-flex items-center justify-center w-[42px] h-[42px] rounded-full text-on-surface hover:text-primary hover:border-primary/45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Heart
              className={`w-[17px] h-[17px] ${tripItems.length > 0 ? 'fill-primary text-primary' : ''}`}
              aria-hidden="true"
            />
            {tripItems.length > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-on-primary font-label text-[10px] font-bold inline-flex items-center justify-center tabular-nums shadow-sm">
                {tripItems.length}
              </span>
            )}
          </button>

          {/* Theme Switcher Button (Right Corner) */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={!isDark}
            className="chip-glass btn-smooth relative inline-flex items-center justify-center w-[42px] h-[42px] rounded-full text-on-surface hover:text-primary hover:border-primary/45 cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Sun
              className={`w-[18px] h-[18px] absolute transition-all duration-400 ${
                isDark
                  ? 'opacity-100 rotate-0 scale-100'
                  : 'opacity-0 rotate-90 scale-50'
              }`}
              aria-hidden="true"
            />
            <Moon
              className={`w-[18px] h-[18px] absolute transition-all duration-400 ${
                isDark
                  ? 'opacity-0 -rotate-90 scale-50'
                  : 'opacity-100 rotate-0 scale-100'
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden chip-glass btn-smooth inline-flex items-center justify-center w-[42px] h-[42px] rounded-full text-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="drawer-enter md:hidden mx-gutter-md mt-gutter-sm rounded-lg glass-panel p-gutter-sm flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNav({ page: item.page })}
                className={`btn-smooth inline-flex items-center min-h-[44px] px-gutter-md rounded-full font-label text-label-lg text-left cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'text-on-surface/90 hover:bg-surface-container'
                }`}
              >
                {item.mobileLabel}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav({ page: 'home', scrollToMap: true })}
            className="sm:hidden btn-smooth cta-primary-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-gutter-md rounded-full bg-primary text-on-primary font-label font-semibold text-label-lg cursor-pointer mt-gutter-xs"
          >
            <MapIcon className="w-4 h-4" aria-hidden="true" />
            <span>Explore Map</span>
          </button>
        </nav>
      )}

      {/* Subtle Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] pointer-events-none"
      >
        <div
          className="h-full bg-primary shadow-[0_0_8px_var(--gc-primary)] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
};
