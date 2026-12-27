import React, { useMemo, useState } from 'react';
import {
  Download,
  Edit3,
  MapPin,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { IMAGES } from '../data/galleData';
import { Listing, ListingCategory } from '../types';
import { useStaffStore } from './staffStore';

type CategoryFilter = 'all' | ListingCategory;

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: 'All Places',
  stays: 'Boutique Stays',
  attractions: 'Attractions',
  dining: 'Dining',
};

function createEmptyListing(): Listing {
  const id = `place-${Date.now()}`;
  return {
    id,
    category: 'attractions',
    name: '',
    subtitle: '',
    locationLabel: 'Galle Fort',
    streetAddress: '',
    image: IMAGES.galleSunsetReal,
    imageAlt: 'Galle listing photo',
    primaryMeta: '',
    footerLeft: 'Galle Fort',
    rating: 4.7,
    reviewCount: 0,
    featuredOnHome: false,
    mapQuery: 'Galle Fort, Sri Lanka',
    lat: 6.0267,
    lng: 80.217,
    about: '',
    facts: [
      { label: 'Area', value: 'Galle Fort', accent: 'default' },
      { label: 'Best Time', value: 'Morning / Sunset', accent: 'primary' },
    ],
    gallery: [],
    routeDistance: '450 m from Fort Gate',
    review: {
      rating: '4.7 / 5',
      quote: 'Verified by Galle Compass Management Desk.',
      author: 'Staff Curated',
    },
    enquiryTopic: 'General Enquiry',
  };
}

export function StaffListingsView() {
  const { data, upsertListing, deleteListing, toggleFeaturedListing, exportListingsCsv } =
    useStaffStore();
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<Listing | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.listings.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.locationLabel.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.primaryMeta.toLowerCase().includes(q)
      );
    });
  }, [data.listings, category, query]);

  const counts = useMemo(() => {
    return {
      all: data.listings.length,
      stays: data.listings.filter((l) => l.category === 'stays').length,
      attractions: data.listings.filter((l) => l.category === 'attractions').length,
      dining: data.listings.filter((l) => l.category === 'dining').length,
    };
  }, [data.listings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    upsertListing({
      ...editing,
      name: editing.name.trim(),
      subtitle: editing.subtitle.trim() || `${editing.locationLabel} listing`,
      imageAlt: editing.imageAlt || editing.name.trim(),
      mapQuery: editing.mapQuery || `${editing.name.trim()}, Galle, Sri Lanka`,
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Places &amp; Listings</h1>
          <p className="text-sm text-on-surface-variant">
            Manage stays, heritage attractions, beaches, and dining spots in the Galle Compass catalog.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={exportListingsCsv}
            className="inline-flex items-center gap-2 rounded-xl border border-outline bg-surface-card px-4 py-2.5 text-sm font-medium text-on-surface transition hover:border-primary/50 hover:bg-surface-container cursor-pointer"
          >
            <Download className="h-4 w-4 text-primary" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setEditing(createEmptyListing())}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition hover:bg-primary-hover cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Place
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-outline-variant bg-surface-card p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(CATEGORY_LABELS) as CategoryFilter[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                category === key
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              {CATEGORY_LABELS[key]} ({counts[key]})
            </button>
          ))}
        </div>

        <div className="relative min-w-[260px] flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, area, or tag..."
            className="w-full rounded-xl border border-outline-variant bg-surface py-2 pl-9 pr-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Listings Table */}
      <div className="overflow-hidden rounded-2xl border border-outline-variant bg-surface-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-outline-variant bg-surface-container-low text-xs uppercase tracking-wider text-on-surface-variant">
              <tr>
                <th className="px-4 py-3.5 font-semibold">Place</th>
                <th className="px-4 py-3.5 font-semibold">Category</th>
                <th className="px-4 py-3.5 font-semibold">Area &amp; Meta</th>
                <th className="px-4 py-3.5 font-semibold">Rating</th>
                <th className="px-4 py-3.5 font-semibold">Featured</th>
                <th className="px-4 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filtered.map((item) => (
                <tr key={item.id} className="transition hover:bg-surface-container-low/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-11 w-14 shrink-0 rounded-lg object-cover border border-outline-variant"
                      />
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-on-surface">{item.name}</div>
                        <div className="truncate text-xs text-on-surface-variant max-w-[260px]">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full bg-surface-container px-2.5 py-1 text-xs font-medium capitalize text-on-surface">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-xs font-medium text-on-surface">
                      <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                      {item.locationLabel}
                    </div>
                    <div className="text-xs text-on-surface-variant">{item.primaryMeta}</div>
                  </td>
                  <td className="px-4 py-3">
                    {item.rating ? (
                      <div className="flex items-center gap-1 text-xs font-semibold text-on-surface">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {item.rating.toFixed(1)}
                        <span className="font-normal text-on-surface-variant">
                          ({item.reviewCount ?? 0})
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-on-surface-variant">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleFeaturedListing(item.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                        item.featuredOnHome
                          ? 'bg-primary/20 text-primary border border-primary/40'
                          : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:text-on-surface'
                      }`}
                    >
                      {item.featuredOnHome ? 'Featured' : 'Standard'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditing({ ...item })}
                        title="Edit place"
                        className="rounded-lg border border-outline-variant p-2 text-on-surface-variant transition hover:border-primary/50 hover:text-primary cursor-pointer"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      {confirmDeleteId === item.id ? (
                        <button
                          type="button"
                          onClick={() => {
                            deleteListing(item.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded-lg bg-error px-2.5 py-1.5 text-xs font-semibold text-on-error cursor-pointer"
                        >
                          Confirm
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          title="Delete place"
                          className="rounded-lg border border-outline-variant p-2 text-on-surface-variant transition hover:border-error/60 hover:text-error cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-sm text-on-surface-variant">
                    No places match your current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-outline bg-surface-card p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-on-surface">
                {data.listings.some((l) => l.id === editing.id) ? 'Edit Place' : 'Add New Place'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container hover:text-on-surface cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Place Name *
                  </label>
                  <input
                    required
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    placeholder="e.g. Fort Printers Hotel"
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Category
                  </label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value as ListingCategory })
                    }
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  >
                    <option value="stays">Boutique Stays</option>
                    <option value="attractions">Attractions</option>
                    <option value="dining">Dining</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                  Subtitle / Short Highlight
                </label>
                <input
                  value={editing.subtitle}
                  onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                  placeholder="e.g. 18th-century Dutch mansion with courtyard pool"
                  className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Area / Location Label
                  </label>
                  <input
                    value={editing.locationLabel}
                    onChange={(e) => setEditing({ ...editing, locationLabel: e.target.value })}
                    placeholder="e.g. Galle Fort"
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Primary Meta (Price / Entry / Hours)
                  </label>
                  <input
                    value={editing.primaryMeta}
                    onChange={(e) => setEditing({ ...editing, primaryMeta: e.target.value })}
                    placeholder="e.g. From $180 / night or Free entry"
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Rating (1–5)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={editing.rating ?? 4.7}
                    onChange={(e) =>
                      setEditing({ ...editing, rating: parseFloat(e.target.value) || 4.7 })
                    }
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Latitude
                  </label>
                  <input
                    type="number"
                    step="0.0001"
                    value={editing.lat}
                    onChange={(e) =>
                      setEditing({ ...editing, lat: parseFloat(e.target.value) || 6.0267 })
                    }
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Longitude
                  </label>
                  <input
                    type="number"
                    step="0.0001"
                    value={editing.lng}
                    onChange={(e) =>
                      setEditing({ ...editing, lng: parseFloat(e.target.value) || 80.217 })
                    }
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                  Street Address
                </label>
                <input
                  value={editing.streetAddress}
                  onChange={(e) => setEditing({ ...editing, streetAddress: e.target.value })}
                  placeholder="e.g. 39 Pedlar Street, Galle Fort 80000"
                  className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                  About / Staff Description
                </label>
                <textarea
                  rows={3}
                  value={editing.about}
                  onChange={(e) => setEditing({ ...editing, about: e.target.value })}
                  placeholder="Detailed description for visitors..."
                  className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 text-sm font-medium text-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editing.featuredOnHome)}
                  onChange={(e) =>
                    setEditing({ ...editing, featuredOnHome: e.target.checked })
                  }
                  className="h-4 w-4 accent-primary"
                />
                Feature this place on the Home overview
              </label>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-xl border border-outline px-4 py-2 text-sm font-medium text-on-surface hover:bg-surface-container cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-on-primary hover:bg-primary-hover cursor-pointer"
                >
                  Save Place
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
