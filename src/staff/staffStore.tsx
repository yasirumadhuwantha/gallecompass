import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { LISTINGS, MAP_PINS, SUGGESTED_ITINERARIES } from '../data/galleData';
import { ElectronAppInfo } from '../electron';
import { Itinerary, Listing, MapPin } from '../types';
import {
  EnquiryStatus,
  StaffEnquiry,
  StaffTask,
  StaffWorkspaceData,
} from './staffTypes';

const LOCAL_FALLBACK_KEY = 'galle-compass-staff-workspace-v1';

const SEED_ENQUIRIES: StaffEnquiry[] = [
  {
    id: 'enq-101',
    visitorName: 'Emma Lindqvist',
    visitorEmail: 'emma.lindqvist@example.com',
    topic: 'Boutique Stays',
    subject: 'Early check-in & airport transfer for Amangalla',
    message:
      'Arriving at Colombo CMB at 07:30 on 14 Jan. Can the concierge arrange a Southern Expressway transfer and early check-in?',
    relatedListingId: 'amangalla',
    status: 'new',
    priority: 'urgent',
    staffNote: '',
    createdAt: '2026-12-26T09:15:00Z',
    updatedAt: '2026-12-26T09:15:00Z',
  },
  {
    id: 'enq-102',
    visitorName: 'Rohan Perera',
    visitorEmail: 'rohan.p@example.lk',
    topic: 'Guided Heritage Walk',
    subject: 'Private Dutch Fort Rampart tour for 6 guests',
    message:
      'Looking for an English-speaking heritage guide for the Half-Day Fort Walk starting 08:30 AM from Old Gate.',
    relatedListingId: 'galle-fort-lighthouse',
    status: 'in-progress',
    priority: 'normal',
    staffNote: 'Confirmed guide availability with Fort Heritage Desk; awaiting guest headcount.',
    createdAt: '2026-12-25T14:40:00Z',
    updatedAt: '2026-12-26T11:20:00Z',
  },
  {
    id: 'enq-103',
    visitorName: 'Sophia Chen',
    visitorEmail: 'sophia.chen@example.com',
    topic: 'Dining & Dietary',
    subject: 'Halal & vegetarian options along Pedlar Street',
    message:
      'We are visiting for 2 days and need recommendations for verified vegetarian & halal Sri Lankan rice and curry spots.',
    status: 'resolved',
    priority: 'normal',
    staffNote: 'Sent curated list of 4 Fort kitchens and Dalawella beach cafes.',
    createdAt: '2026-12-24T08:05:00Z',
    updatedAt: '2026-12-24T16:10:00Z',
  },
];

const SEED_TASKS: StaffTask[] = [
  {
    id: 'task-1',
    title: 'Verify peak-season rates for Fort Boutique Stays',
    category: 'listing',
    done: false,
    dueLabel: 'Today',
  },
  {
    id: 'task-2',
    title: 'Reply to urgent airport transfer enquiry (Amangalla)',
    category: 'enquiry',
    done: false,
    dueLabel: 'Today',
  },
  {
    id: 'task-3',
    title: 'Review Unawatuna Beach & Dalawella sunset pin coordinates',
    category: 'operations',
    done: true,
    dueLabel: 'Completed',
  },
];

function createSeedWorkspace(): StaffWorkspaceData {
  return {
    version: 1,
    lastSavedAt: new Date().toISOString(),
    staffName: 'Galle Management Desk',
    listings: LISTINGS,
    itineraries: SUGGESTED_ITINERARIES,
    pins: MAP_PINS,
    enquiries: SEED_ENQUIRIES,
    tasks: SEED_TASKS,
  };
}

interface StaffStoreContextValue {
  data: StaffWorkspaceData;
  isLoaded: boolean;
  isDesktopApp: boolean;
  appInfo: ElectronAppInfo | null;
  saveStatus: 'saved' | 'saving' | 'error';
  toastMessage: string | null;
  showToast: (msg: string) => void;
  // Listings CRUD
  upsertListing: (listing: Listing) => void;
  deleteListing: (id: string) => void;
  toggleFeaturedListing: (id: string) => void;
  // Itineraries CRUD
  upsertItinerary: (itinerary: Itinerary) => void;
  deleteItinerary: (id: string) => void;
  // Enquiries CRUD
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => void;
  updateEnquiryNote: (id: string, staffNote: string) => void;
  addEnquiry: (enquiry: Omit<StaffEnquiry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteEnquiry: (id: string) => void;
  // Tasks
  toggleTask: (id: string) => void;
  addTask: (title: string, category: StaffTask['category']) => void;
  deleteTask: (id: string) => void;
  // Staff profile & backup
  setStaffName: (name: string) => void;
  exportBackupJson: () => Promise<void>;
  importBackupJson: () => Promise<void>;
  exportListingsCsv: () => Promise<void>;
  exportEnquiriesCsv: () => Promise<void>;
  resetToSeedData: () => void;
}

const StaffStoreContext = createContext<StaffStoreContextValue | null>(null);

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function StaffStoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<StaffWorkspaceData>(() => createSeedWorkspace());
  const [isLoaded, setIsLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved');
  const [appInfo, setAppInfo] = useState<ElectronAppInfo | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const isDesktopApp = Boolean(window.electronAPI?.isDesktop);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // Initial load from Electron userData JSON or localStorage fallback
  useEffect(() => {
    let active = true;
    async function init() {
      try {
        if (window.electronAPI?.isDesktop) {
          const [loaded, info] = await Promise.all([
            window.electronAPI.loadData(),
            window.electronAPI.getAppInfo(),
          ]);
          if (!active) return;
          setAppInfo(info);
          if (loaded && typeof loaded === 'object' && 'listings' in (loaded as object)) {
            setData(loaded as StaffWorkspaceData);
          } else {
            const seed = createSeedWorkspace();
            setData(seed);
            await window.electronAPI.saveData(seed);
          }
        } else {
          const raw = localStorage.getItem(LOCAL_FALLBACK_KEY);
          if (raw) {
            setData(JSON.parse(raw) as StaffWorkspaceData);
          }
        }
      } catch (err) {
        console.error('Failed to load workspace:', err);
      } finally {
        if (active) setIsLoaded(true);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, []);

  const persistWorkspace = useCallback(
    (updater: (prev: StaffWorkspaceData) => StaffWorkspaceData) => {
      setData((prev) => {
        const next: StaffWorkspaceData = {
          ...updater(prev),
          lastSavedAt: new Date().toISOString(),
        };
        setSaveStatus('saving');
        if (window.electronAPI?.isDesktop) {
          window.electronAPI
            .saveData(next)
            .then(() => setSaveStatus('saved'))
            .catch(() => setSaveStatus('error'));
        } else {
          try {
            localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(next));
            setSaveStatus('saved');
          } catch {
            setSaveStatus('error');
          }
        }
        return next;
      });
    },
    []
  );

  const upsertListing = useCallback(
    (listing: Listing) => {
      persistWorkspace((prev) => {
        const exists = prev.listings.some((l) => l.id === listing.id);
        const listings = exists
          ? prev.listings.map((l) => (l.id === listing.id ? listing : l))
          : [listing, ...prev.listings];
        // Keep matching pin coordinates in sync if pin exists
        const pins: MapPin[] = prev.pins.map((p) =>
          p.listingId === listing.id
            ? {
                ...p,
                title: listing.name,
                meta: listing.primaryMeta,
                lat: listing.lat,
                lng: listing.lng,
                mapQuery: listing.mapQuery,
              }
            : p
        );
        return { ...prev, listings, pins };
      });
      showToast(`Saved "${listing.name}"`);
    },
    [persistWorkspace, showToast]
  );

  const deleteListing = useCallback(
    (id: string) => {
      persistWorkspace((prev) => ({
        ...prev,
        listings: prev.listings.filter((l) => l.id !== id),
        pins: prev.pins.filter((p) => p.listingId !== id),
        itineraries: prev.itineraries.map((it) => ({
          ...it,
          stopIds: it.stopIds.filter((stopId) => stopId !== id),
        })),
      }));
      showToast('Listing removed from catalog');
    },
    [persistWorkspace, showToast]
  );

  const toggleFeaturedListing = useCallback(
    (id: string) => {
      persistWorkspace((prev) => ({
        ...prev,
        listings: prev.listings.map((l) =>
          l.id === id ? { ...l, featuredOnHome: !l.featuredOnHome } : l
        ),
      }));
    },
    [persistWorkspace]
  );

  const upsertItinerary = useCallback(
    (itinerary: Itinerary) => {
      persistWorkspace((prev) => {
        const exists = prev.itineraries.some((i) => i.id === itinerary.id);
        const itineraries = exists
          ? prev.itineraries.map((i) => (i.id === itinerary.id ? itinerary : i))
          : [...prev.itineraries, itinerary];
        return { ...prev, itineraries };
      });
      showToast(`Saved itinerary "${itinerary.title}"`);
    },
    [persistWorkspace, showToast]
  );

  const deleteItinerary = useCallback(
    (id: string) => {
      persistWorkspace((prev) => ({
        ...prev,
        itineraries: prev.itineraries.filter((i) => i.id !== id),
      }));
      showToast('Itinerary deleted');
    },
    [persistWorkspace, showToast]
  );

  const updateEnquiryStatus = useCallback(
    (id: string, status: EnquiryStatus) => {
      persistWorkspace((prev) => ({
        ...prev,
        enquiries: prev.enquiries.map((e) =>
          e.id === id ? { ...e, status, updatedAt: new Date().toISOString() } : e
        ),
      }));
      showToast(`Enquiry marked as ${status}`);
    },
    [persistWorkspace, showToast]
  );

  const updateEnquiryNote = useCallback(
    (id: string, staffNote: string) => {
      persistWorkspace((prev) => ({
        ...prev,
        enquiries: prev.enquiries.map((e) =>
          e.id === id ? { ...e, staffNote, updatedAt: new Date().toISOString() } : e
        ),
      }));
      showToast('Staff note saved');
    },
    [persistWorkspace, showToast]
  );

  const addEnquiry = useCallback(
    (enquiry: Omit<StaffEnquiry, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString();
      const newItem: StaffEnquiry = {
        ...enquiry,
        id: `enq-${Date.now()}`,
        createdAt: now,
        updatedAt: now,
      };
      persistWorkspace((prev) => ({
        ...prev,
        enquiries: [newItem, ...prev.enquiries],
      }));
      showToast('New enquiry logged');
    },
    [persistWorkspace, showToast]
  );

  const deleteEnquiry = useCallback(
    (id: string) => {
      persistWorkspace((prev) => ({
        ...prev,
        enquiries: prev.enquiries.filter((e) => e.id !== id),
      }));
      showToast('Enquiry deleted');
    },
    [persistWorkspace, showToast]
  );

  const toggleTask = useCallback(
    (id: string) => {
      persistWorkspace((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
      }));
    },
    [persistWorkspace]
  );

  const addTask = useCallback(
    (title: string, category: StaffTask['category']) => {
      const trimmed = title.trim();
      if (!trimmed) return;
      persistWorkspace((prev) => ({
        ...prev,
        tasks: [
          {
            id: `task-${Date.now()}`,
            title: trimmed,
            category,
            done: false,
            dueLabel: 'Today',
          },
          ...prev.tasks,
        ],
      }));
    },
    [persistWorkspace]
  );

  const deleteTask = useCallback(
    (id: string) => {
      persistWorkspace((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((t) => t.id !== id),
      }));
    },
    [persistWorkspace]
  );

  const setStaffName = useCallback(
    (staffName: string) => {
      persistWorkspace((prev) => ({ ...prev, staffName }));
    },
    [persistWorkspace]
  );

  const exportBackupJson = useCallback(async () => {
    if (window.electronAPI?.isDesktop) {
      const res = await window.electronAPI.exportJson(data);
      if (!res.canceled && res.filePath) {
        showToast(`Backup saved to ${res.filePath}`);
      }
      return;
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `galle-compass-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON downloaded');
  }, [data, showToast]);

  const importBackupJson = useCallback(async () => {
    if (window.electronAPI?.isDesktop) {
      const res = await window.electronAPI.importJson();
      if (!res.canceled && res.data && typeof res.data === 'object' && 'listings' in (res.data as object)) {
        persistWorkspace(() => res.data as StaffWorkspaceData);
        showToast('Backup restored successfully');
      }
      return;
    }
    showToast('Use the desktop app to import local backup files');
  }, [persistWorkspace, showToast]);

  const exportListingsCsv = useCallback(async () => {
    const header = [
      'ID',
      'Category',
      'Name',
      'Location',
      'Primary Meta',
      'Rating',
      'Reviews',
      'Featured',
      'Latitude',
      'Longitude',
      'Street Address',
    ];
    const rows = data.listings.map((l) =>
      [
        l.id,
        l.category,
        l.name,
        l.locationLabel,
        l.primaryMeta,
        l.rating ?? '',
        l.reviewCount ?? '',
        l.featuredOnHome ? 'Yes' : 'No',
        l.lat,
        l.lng,
        l.streetAddress,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const filename = `galle-listings-${new Date().toISOString().slice(0, 10)}.csv`;

    if (window.electronAPI?.isDesktop) {
      const res = await window.electronAPI.exportCsv(filename, csv);
      if (!res.canceled) showToast('Listings CSV exported for Excel');
      return;
    }
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Listings CSV downloaded');
  }, [data.listings, showToast]);

  const exportEnquiriesCsv = useCallback(async () => {
    const header = [
      'ID',
      'Visitor Name',
      'Email',
      'Topic',
      'Subject',
      'Status',
      'Priority',
      'Staff Note',
      'Created At',
    ];
    const rows = data.enquiries.map((e) =>
      [
        e.id,
        e.visitorName,
        e.visitorEmail,
        e.topic,
        e.subject,
        e.status,
        e.priority,
        e.staffNote,
        e.createdAt,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const filename = `galle-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;

    if (window.electronAPI?.isDesktop) {
      const res = await window.electronAPI.exportCsv(filename, csv);
      if (!res.canceled) showToast('Enquiries CSV exported for Excel');
      return;
    }
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Enquiries CSV downloaded');
  }, [data.enquiries, showToast]);

  const resetToSeedData = useCallback(() => {
    persistWorkspace(() => createSeedWorkspace());
    showToast('Workspace reset to default Galle Compass catalog');
  }, [persistWorkspace, showToast]);

  return (
    <StaffStoreContext.Provider
      value={{
        data,
        isLoaded,
        isDesktopApp,
        appInfo,
        saveStatus,
        toastMessage,
        showToast,
        upsertListing,
        deleteListing,
        toggleFeaturedListing,
        upsertItinerary,
        deleteItinerary,
        updateEnquiryStatus,
        updateEnquiryNote,
        addEnquiry,
        deleteEnquiry,
        toggleTask,
        addTask,
        deleteTask,
        setStaffName,
        exportBackupJson,
        importBackupJson,
        exportListingsCsv,
        exportEnquiriesCsv,
        resetToSeedData,
      }}
    >
      {children}
    </StaffStoreContext.Provider>
  );
}

export function useStaffStore(): StaffStoreContextValue {
  const ctx = useContext(StaffStoreContext);
  if (!ctx) {
    throw new Error('useStaffStore must be used inside StaffStoreProvider');
  }
  return ctx;
}
