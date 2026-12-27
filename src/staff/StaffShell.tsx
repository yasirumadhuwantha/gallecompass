import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  LayoutDashboard,
  Mail,
  Map,
  MapPin,
  Moon,
  Route,
  Settings,
  Sun,
} from 'lucide-react';
import { GalleLogo } from '../components/GalleLogo';
import { StaffDashboardView } from './StaffDashboardView';
import { StaffEnquiriesView } from './StaffEnquiriesView';
import { StaffItinerariesView } from './StaffItinerariesView';
import { StaffListingsView } from './StaffListingsView';
import { StaffMapView } from './StaffMapView';
import { StaffSettingsView } from './StaffSettingsView';
import { useStaffStore } from './staffStore';
import { StaffSection } from './staffTypes';

interface StaffShellProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: StaffSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'listings', label: 'Places & Listings', icon: MapPin },
  { id: 'itineraries', label: 'Itineraries', icon: Route },
  { id: 'enquiries', label: 'Visitor Enquiries', icon: Mail },
  { id: 'map', label: 'Map Inspector', icon: Map },
  { id: 'settings', label: 'Backup & Settings', icon: Settings },
];

export function StaffShell({ theme, onToggleTheme }: StaffShellProps) {
  const { data, isDesktopApp, saveStatus, toastMessage } = useStaffStore();
  const [section, setSection] = useState<StaffSection>('dashboard');

  const openEnquiryCount = data.enquiries.filter((e) => e.status !== 'resolved').length;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-surface text-on-surface">
      {/* Left Desktop Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col justify-between border-r border-outline-variant bg-surface-container-low p-4">
        <div className="space-y-6">
          {/* Brand */}
          <div className="flex items-center gap-3 px-2 pt-1">
            <div className="flex h-10 w-10 items-center justify-center shrink-0">
              <GalleLogo className="h-9 w-9" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-on-surface">Galle Compass</div>
              <div className="text-[11px] font-medium text-primary">Staff Desktop</div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </span>
                  {item.id === 'enquiries' && openEnquiryCount > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        active
                          ? 'bg-on-primary/20 text-on-primary'
                          : 'bg-amber-500/20 text-amber-400'
                      }`}
                    >
                      {openEnquiryCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Status Card */}
        <div className="space-y-3 border-t border-outline-variant pt-4">
          <div className="rounded-xl bg-surface-card p-3 border border-outline-variant">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-on-surface">
                {isDesktopApp ? 'Windows Local Mode' : 'Web Staff Mode'}
              </span>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            </div>
            <div className="mt-1 text-[11px] text-on-surface-variant">
              {saveStatus === 'saving'
                ? 'Saving changes...'
                : saveStatus === 'error'
                ? 'Save error'
                : 'Auto-saved locally'}
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-outline-variant bg-surface-card px-3 py-2 text-xs font-semibold text-on-surface hover:border-primary/50 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                Switch to Light Theme
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-primary" />
                Switch to Dark Theme
              </>
            )}
          </button>

          <a
            href="https://yasirumadhuwantha.github.io/gallecompass/"
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-medium text-on-surface-variant hover:text-primary"
          >
            <ExternalLink className="h-3 w-3" />
            Open Public Website
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl p-6 lg:p-8">
          {section === 'dashboard' && <StaffDashboardView onNavigate={setSection} />}
          {section === 'listings' && <StaffListingsView />}
          {section === 'itineraries' && <StaffItinerariesView />}
          {section === 'enquiries' && <StaffEnquiriesView />}
          {section === 'map' && <StaffMapView theme={theme} />}
          {section === 'settings' && <StaffSettingsView />}
        </div>
      </main>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-primary/40 bg-surface-card px-4 py-3 text-sm font-medium text-on-surface shadow-xl">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
