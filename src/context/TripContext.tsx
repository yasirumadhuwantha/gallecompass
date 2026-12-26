import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Itinerary, TripDay, TripItem } from '../types';

const STORAGE_KEY = 'galle-compass-trip';

interface TripContextValue {
  items: TripItem[];
  drawerOpen: boolean;
  activeItinerary: Itinerary | null;
  toastMessage: string | null;
  isSaved: (id: string) => boolean;
  toggleSave: (id: string, name?: string) => void;
  removeItem: (id: string) => void;
  setItemDay: (id: string, day: TripDay) => void;
  moveItem: (id: string, direction: 'up' | 'down') => void;
  clearAll: () => void;
  loadItinerary: (itinerary: Itinerary, openAfter?: boolean) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  setActiveItinerary: (itinerary: Itinerary | null) => void;
}

const TripContext = createContext<TripContextValue | null>(null);

function readInitialTrip(): TripItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is TripItem =>
        x &&
        typeof x.id === 'string' &&
        (x.day === 1 || x.day === 2),
    );
  } catch {
    return [];
  }
}

export const TripProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<TripItem[]>(() => readInitialTrip());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeItinerary, setActiveItinerary] = useState<Itinerary | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore quota/storage errors
    }
  }, [items]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const isSaved = useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items],
  );

  const toggleSave = useCallback(
    (id: string, name?: string) => {
      setItems((prev) => {
        const exists = prev.some((item) => item.id === id);
        if (exists) {
          showToast(name ? `Removed ${name} from My Trip` : 'Removed from My Trip');
          return prev.filter((item) => item.id !== id);
        }
        const day1Count = prev.filter((i) => i.day === 1).length;
        const suggestedDay: TripDay = day1Count >= 4 ? 2 : 1;
        showToast(
          name
            ? `Saved ${name} to Day ${suggestedDay}`
            : `Saved to Day ${suggestedDay}`,
        );
        return [...prev, { id, day: suggestedDay }];
      });
    },
    [showToast],
  );

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const setItemDay = useCallback((id: string, day: TripDay) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, day } : item)),
    );
  }, []);

  const moveItem = useCallback((id: string, direction: 'up' | 'down') => {
    setItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (!target) return prev;
      const sameDayIndices = prev
        .map((item, idx) => (item.day === target.day ? idx : -1))
        .filter((idx) => idx !== -1);
      const currentIdx = prev.findIndex((i) => i.id === id);
      const posInDay = sameDayIndices.indexOf(currentIdx);
      const swapPosInDay = direction === 'up' ? posInDay - 1 : posInDay + 1;
      if (swapPosInDay < 0 || swapPosInDay >= sameDayIndices.length) return prev;
      const swapIdx = sameDayIndices[swapPosInDay];
      const next = [...prev];
      const tmp = next[currentIdx];
      next[currentIdx] = next[swapIdx];
      next[swapIdx] = tmp;
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setItems([]);
    showToast('Cleared My Trip');
  }, [showToast]);

  const loadItinerary = useCallback(
    (itinerary: Itinerary, openAfter = true) => {
      setItems((prev) => {
        const next = [...prev];
        for (const stopId of itinerary.stopIds) {
          if (!next.some((i) => i.id === stopId)) {
            next.push({ id: stopId, day: 1 });
          }
        }
        return next;
      });
      setActiveItinerary(itinerary);
      showToast(`Added "${itinerary.title}" to My Trip`);
      if (openAfter) setDrawerOpen(true);
    },
    [showToast],
  );

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const value = useMemo(
    () => ({
      items,
      drawerOpen,
      activeItinerary,
      toastMessage,
      isSaved,
      toggleSave,
      removeItem,
      setItemDay,
      moveItem,
      clearAll,
      loadItinerary,
      openDrawer,
      closeDrawer,
      setActiveItinerary,
    }),
    [
      items,
      drawerOpen,
      activeItinerary,
      toastMessage,
      isSaved,
      toggleSave,
      removeItem,
      setItemDay,
      moveItem,
      clearAll,
      loadItinerary,
      openDrawer,
      closeDrawer,
    ],
  );

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
};

export function useTrip(): TripContextValue {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error('useTrip must be used within TripProvider');
  return ctx;
}
