import { useCallback, useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TripDrawer } from './components/TripDrawer';
import { TripProvider, useTrip } from './context/TripContext';
import { getListingById } from './data/galleData';
import { AttractionsPage } from './pages/AttractionsPage';
import { ContactPage } from './pages/ContactPage';
import { DiningPage } from './pages/DiningPage';
import { HomePage } from './pages/HomePage';
import { HotelsPage } from './pages/HotelsPage';
import { ListingDetailPage } from './pages/ListingDetailPage';
import { MobileShell } from './mobile/MobileShell';
import { StaffShell } from './staff/StaffShell';
import { StaffStoreProvider } from './staff/staffStore';
import { RoutePath } from './types';

function parseHashRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === '') return { page: 'home' };

  const [pathPart] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean);

  if (segments[0] === 'stays') return { page: 'stays' };
  if (segments[0] === 'attractions') return { page: 'attractions' };
  if (segments[0] === 'dining') return { page: 'dining' };
  if (segments[0] === 'contact') return { page: 'contact' };
  if (segments[0] === 'listing' && segments[1]) {
    return { page: 'listing', id: segments[1] };
  }
  return { page: 'home' };
}

function toHash(route: RoutePath): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'stays':
      return '#/stays';
    case 'attractions':
      return '#/attractions';
    case 'dining':
      return '#/dining';
    case 'contact':
      return '#/contact';
    case 'listing':
      return `#/listing/${route.id}`;
  }
}

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = localStorage.getItem('galle-compass-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

function AppContent({
  theme,
  toggleTheme,
}: {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}) {
  const [route, setRoute] = useState<RoutePath>(() => parseHashRoute());
  const { toastMessage } = useTrip();

  const navigate = useCallback((nextRoute: RoutePath) => {
    setRoute(nextRoute);
    const targetHash = toHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (nextRoute.page === 'home' && nextRoute.scrollToMap) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const mapEl = document.getElementById('coastal-map');
          if (mapEl) {
            mapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Dynamic document title per page / listing
  useEffect(() => {
    switch (route.page) {
      case 'home':
        document.title = 'Galle Compass — Heritage, Stays & Coast';
        break;
      case 'stays':
        document.title = 'Hotels & Stays — Galle Compass';
        break;
      case 'attractions':
        document.title = 'Locations & Attractions — Galle Compass';
        break;
      case 'dining':
        document.title = 'Food & Restaurants — Galle Compass';
        break;
      case 'contact':
        document.title = 'Contact & Enquiry — Galle Compass';
        break;
      case 'listing': {
        const listing = getListingById(route.id);
        document.title = `${listing.name} — Galle Compass`;
        break;
      }
    }
  }, [route]);

  const routeKey =
    route.page === 'listing' ? `listing-${route.id}` : route.page;

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col">
      <Header
        currentPage={route.page}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
      />

      <div key={routeKey} className="page-enter flex-1 flex flex-col">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}
        {route.page === 'stays' && (
          <HotelsPage initialQuery={route.initialQuery} onNavigate={navigate} />
        )}
        {route.page === 'attractions' && (
          <AttractionsPage initialQuery={route.initialQuery} onNavigate={navigate} />
        )}
        {route.page === 'dining' && (
          <DiningPage initialQuery={route.initialQuery} onNavigate={navigate} />
        )}
        {route.page === 'listing' && (
          <ListingDetailPage listingId={route.id} onNavigate={navigate} />
        )}
        {route.page === 'contact' && (
          <ContactPage
            prefillTopic={route.prefillTopic}
            prefillSubject={route.prefillSubject}
          />
        )}
      </div>

      <Footer onNavigate={navigate} />
      <BackToTop />
      <TripDrawer onNavigate={navigate} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="panel-enter fixed bottom-5 left-1/2 -translate-x-1/2 z-[80] px-5 py-2.5 rounded-full glass-panel font-label text-[13px] font-medium text-on-surface border border-primary/40 shadow-xl whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => getInitialTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('galle-compass-theme', theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#161412' : '#F5F0E8');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const isStaffMode =
    typeof window !== 'undefined' &&
    (Boolean(window.electronAPI?.isDesktop) ||
      new URLSearchParams(window.location.search).get('mode') === 'staff');

  const isMobileMode =
    typeof window !== 'undefined' &&
    !isStaffMode &&
    (Boolean(
      (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } })
        .Capacitor?.isNativePlatform?.()
    ) ||
      new URLSearchParams(window.location.search).get('mode') === 'mobile');

  useEffect(() => {
    if (isStaffMode) {
      document.title = 'Galle Compass — Staff Management';
    } else if (isMobileMode) {
      document.title = 'Galle Compass — Visitor App';
    }
  }, [isStaffMode, isMobileMode]);

  if (isStaffMode) {
    return (
      <StaffStoreProvider>
        <StaffShell theme={theme} onToggleTheme={toggleTheme} />
      </StaffStoreProvider>
    );
  }

  if (isMobileMode) {
    return (
      <TripProvider>
        <MobileShell theme={theme} onToggleTheme={toggleTheme} />
      </TripProvider>
    );
  }

  return (
    <TripProvider>
      <AppContent theme={theme} toggleTheme={toggleTheme} />
    </TripProvider>
  );
}
