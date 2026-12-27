import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink, MapPin } from 'lucide-react';
import { Listing, ListingCategory } from '../types';
import { useStaffStore } from './staffStore';

const CATEGORY_COLORS: Record<ListingCategory, string> = {
  stays: '#38BDF8',
  attractions: '#2DD4BF',
  dining: '#F59E0B',
};

export function StaffMapView({ theme }: { theme: 'dark' | 'light' }) {
  const { data } = useStaffStore();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const [filterCat, setFilterCat] = useState<'all' | ListingCategory>('all');
  const [selected, setSelected] = useState<Listing | null>(data.listings[0] ?? null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [6.0267, 80.217],
      zoom: 13,
      zoomControl: true,
    });

    const markersLayer = L.layerGroup().addTo(map);
    mapRef.current = map;
    markersLayerRef.current = markersLayer;

    window.setTimeout(() => map.invalidateSize(), 120);

    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    tileLayerRef.current = L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
        className: theme === 'dark' ? 'gc-leaflet-tiles-dark' : '',
      }
    ).addTo(map);
  }, [theme]);

  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer) return;
    layer.clearLayers();

    const visible = data.listings.filter(
      (l) => filterCat === 'all' || l.category === filterCat
    );

    visible.forEach((listing) => {
      const color = CATEGORY_COLORS[listing.category];
      const marker = L.circleMarker([listing.lat, listing.lng], {
        radius: 8,
        fillColor: color,
        color: '#0A1417',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.92,
      });

      marker.bindTooltip(listing.name, { direction: 'top', offset: [0, -6] });
      marker.on('click', () => {
        setSelected(listing);
      });
      marker.addTo(layer);
    });
  }, [data.listings, filterCat]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Map &amp; Pin Inspector</h1>
          <p className="text-sm text-on-surface-variant">
            Click any pin to verify coordinates, category color, and Google Maps link.
          </p>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-outline-variant bg-surface-card p-1">
          {(['all', 'stays', 'attractions', 'dining'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition cursor-pointer ${
                filterCat === cat
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-outline-variant bg-surface-card">
          <div ref={mapContainerRef} className="h-[540px] w-full" />
        </div>

        <div className="lg:col-span-4 space-y-4">
          {selected ? (
            <div className="rounded-2xl border border-outline-variant bg-surface-card p-5 space-y-4">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                className="h-44 w-full rounded-xl object-cover border border-outline-variant"
              />
              <div>
                <span className="inline-flex rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold capitalize text-primary">
                  {selected.category}
                </span>
                <h2 className="mt-2 text-lg font-bold text-on-surface">{selected.name}</h2>
                <p className="mt-1 text-xs text-on-surface-variant">{selected.subtitle}</p>
              </div>

              <div className="space-y-2 rounded-xl bg-surface-container-low p-3 text-xs">
                <div className="flex items-center gap-2 text-on-surface">
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  <span>{selected.streetAddress || selected.locationLabel}</span>
                </div>
                <div className="font-mono text-on-surface-variant">
                  Lat: {selected.lat.toFixed(5)} | Lng: {selected.lng.toFixed(5)}
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${selected.lat},${selected.lng}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-on-primary hover:bg-primary-hover"
              >
                <ExternalLink className="h-4 w-4" />
                Open in Google Maps
              </a>
            </div>
          ) : (
            <div className="rounded-2xl border border-outline-variant bg-surface-card p-8 text-center text-sm text-on-surface-variant">
              Select a pin on the map to inspect its details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
