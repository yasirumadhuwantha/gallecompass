import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Plus,
  Route,
  Trash2,
  X,
} from 'lucide-react';
import { buildGoogleMapsDirectionsUrl, IMAGES } from '../data/galleData';
import { Itinerary, Listing } from '../types';
import { useStaffStore } from './staffStore';

export function StaffItinerariesView() {
  const { data, upsertItinerary, deleteItinerary } = useStaffStore();
  const [editing, setEditing] = useState<Itinerary | null>(null);
  const [addStopId, setAddStopId] = useState('');

  const listingMap = new Map<string, Listing>(data.listings.map((l) => [l.id, l]));

  const startNew = () => {
    setEditing({
      id: `route-${Date.now()}`,
      title: '',
      duration: '2–3 Hours',
      distance: '1.8 km',
      summary: '',
      image: IMAGES.galleSunsetReal,
      imageAlt: 'Curated Galle route',
      stopIds: [],
      accentTag: 'Staff Route',
    });
    setAddStopId(data.listings[0]?.id ?? '');
  };

  const moveStop = (index: number, delta: -1 | 1) => {
    if (!editing) return;
    const next = [...editing.stopIds];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setEditing({ ...editing, stopIds: next });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    upsertItinerary({
      ...editing,
      title: editing.title.trim(),
      imageAlt: editing.title.trim(),
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Curated Itineraries</h1>
          <p className="text-sm text-on-surface-variant">
            Build and reorder recommended walking and coastal routes for Galle visitors.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition hover:bg-primary-hover cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          New Itinerary
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {data.itineraries.map((route) => {
          const stops = route.stopIds
            .map((id) => listingMap.get(id))
            .filter((x): x is Listing => Boolean(x));
          const mapsUrl = buildGoogleMapsDirectionsUrl(stops);

          return (
            <div
              key={route.id}
              className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface-card p-5 space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                    {route.accentTag}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    {route.duration} • {route.distance}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-on-surface">{route.title}</h2>
                <p className="text-xs leading-relaxed text-on-surface-variant">{route.summary}</p>

                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                    Stops ({stops.length})
                  </div>
                  {stops.map((stop, idx) => (
                    <div
                      key={`${route.id}-${stop.id}-${idx}`}
                      className="flex items-center gap-2 rounded-lg bg-surface-container-low px-2.5 py-1.5 text-xs text-on-surface"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-[11px] font-bold text-primary">
                        {idx + 1}
                      </span>
                      <span className="truncate">{stop.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-outline-variant pt-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Google Maps Route
                </a>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing({ ...route, stopIds: [...route.stopIds] });
                      setAddStopId(data.listings[0]?.id ?? '');
                    }}
                    className="rounded-lg border border-outline-variant px-3 py-1.5 text-xs font-semibold text-on-surface hover:border-primary/50 cursor-pointer"
                  >
                    Edit Stops
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteItinerary(route.id)}
                    title="Delete itinerary"
                    className="rounded-lg border border-outline-variant p-1.5 text-on-surface-variant hover:border-error/50 hover:text-error cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit / Create Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-outline bg-surface-card p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Route className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-bold text-on-surface">Edit Itinerary</h2>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Title *
                  </label>
                  <input
                    required
                    value={editing.title}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Accent Tag
                  </label>
                  <input
                    value={editing.accentTag}
                    onChange={(e) => setEditing({ ...editing, accentTag: e.target.value })}
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Duration
                  </label>
                  <input
                    value={editing.duration}
                    onChange={(e) => setEditing({ ...editing, duration: e.target.value })}
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Distance
                  </label>
                  <input
                    value={editing.distance}
                    onChange={(e) => setEditing({ ...editing, distance: e.target.value })}
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                  Summary
                </label>
                <textarea
                  rows={2}
                  value={editing.summary}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </div>

              {/* Stop Reordering */}
              <div className="space-y-2 rounded-xl border border-outline-variant bg-surface-container-low p-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Route Stops ({editing.stopIds.length})
                </div>
                <div className="space-y-1.5">
                  {editing.stopIds.map((stopId, idx) => {
                    const place = listingMap.get(stopId);
                    return (
                      <div
                        key={`${stopId}-${idx}`}
                        className="flex items-center justify-between gap-2 rounded-lg bg-surface-card px-3 py-2 text-xs"
                      >
                        <span className="font-medium text-on-surface">
                          {idx + 1}. {place?.name ?? stopId}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveStop(idx, -1)}
                            disabled={idx === 0}
                            className="rounded p-1 text-on-surface-variant hover:text-on-surface disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveStop(idx, 1)}
                            disabled={idx === editing.stopIds.length - 1}
                            className="rounded p-1 text-on-surface-variant hover:text-on-surface disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditing({
                                ...editing,
                                stopIds: editing.stopIds.filter((_, i) => i !== idx),
                              })
                            }
                            className="rounded p-1 text-on-surface-variant hover:text-error cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex gap-2 pt-2">
                  <select
                    value={addStopId}
                    onChange={(e) => setAddStopId(e.target.value)}
                    className="flex-1 rounded-xl border border-outline bg-surface px-3 py-1.5 text-xs text-on-surface"
                  >
                    {data.listings.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.name} ({l.category})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      if (!addStopId) return;
                      setEditing({ ...editing, stopIds: [...editing.stopIds, addStopId] });
                    }}
                    className="rounded-xl bg-primary/20 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/30 cursor-pointer"
                  >
                    + Add Stop
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-xl border border-outline px-4 py-2 text-sm font-medium text-on-surface cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-on-primary cursor-pointer"
                >
                  Save Itinerary
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
