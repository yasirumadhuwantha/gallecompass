import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LISTINGS, getListingById } from '../data/galleData';
import { Itinerary, Listing, ListingCategory } from '../types';

interface MobileMapTabProps {
  theme: 'dark' | 'light';
  activeItinerary: Itinerary | null;
  onClearItinerary: () => void;
  onSelectPlace: (listing: Listing) => void;
}

export function MobileMapTab({
  theme,
  activeItinerary,
  onClearItinerary,
  onSelectPlace,
}: MobileMapTabProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileRef = useRef<L.TileLayer | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);

  const [cat, setCat] = useState<'all' | ListingCategory>('all');
  const [selected, setSelected] = useState<Listing | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: [6.0267, 80.217],
      zoom: 14,
      zoomControl: false,
    });
    const layer = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerRef.current = layer;
    window.setTimeout(() => map.invalidateSize(), 120);

    return () => {
      map.remove();
      mapRef.current = null;
      tileRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileRef.current) map.removeLayer(tileRef.current);

    tileRef.current = L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenStreetMap',
        maxZoom: 19,
        className: theme === 'dark' ? 'gc-leaflet-tiles-dark' : '',
      }
    ).addTo(map);
  }, [theme]);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();

    if (activeItinerary) {
      const stops = activeItinerary.stopIds.map((id) => getListingById(id));
      const latlngs: L.LatLngExpression[] = stops.map((s) => [s.lat, s.lng]);
      if (latlngs.length > 1) {
        L.polyline(latlngs, {
          color: '#E6A93B',
          weight: 3.5,
          dashArray: '6, 6',
        }).addTo(layer);
      }
      stops.forEach((s, idx) => {
        const marker = L.circleMarker([s.lat, s.lng], {
          radius: 9,
          fillColor: '#E6A93B',
          color: '#161412',
          weight: 2,
          fillOpacity: 0.95,
        });
        marker.bindTooltip(`${idx + 1}. ${s.name}`, { direction: 'top' });
        marker.on('click', () => setSelected(s));
        marker.addTo(layer);
      });
      if (latlngs.length > 0) {
        map.fitBounds(L.latLngBounds(latlngs), { padding: [50, 50] });
      }
      return;
    }

    const items = LISTINGS.filter((l) => cat === 'all' || l.category === cat);
    items.forEach((item) => {
      const color =
        item.category === 'stays'
          ? '#5E9496'
          : item.category === 'dining'
          ? '#E6A93B'
          : '#F0B952';
      const marker = L.circleMarker([item.lat, item.lng], {
        radius: 8,
        fillColor: color,
        color: '#161412',
        weight: 2,
        fillOpacity: 0.92,
      });
      marker.on('click', () => setSelected(item));
      marker.addTo(layer);
    });
  }, [cat, activeItinerary]);

  return (
    <div className="relative h-[calc(100vh-64px)] w-full overflow-hidden">
      <div ref={containerRef} className="h-full w-full" />

      {/* Floating Top Chips */}
      <div className="absolute top-3 left-3 right-3 z-[400] flex items-center gap-2 overflow-x-auto no-scrollbar">
        {activeItinerary ? (
          <div className="flex items-center gap-2 rounded-full bg-primary px-3.5 py-2 text-xs font-bold text-on-primary shadow-lg">
            <span>Route: {activeItinerary.title}</span>
            <button
              type="button"
              onClick={onClearItinerary}
              aria-label="Clear route"
              className="rounded-full bg-black/20 p-0.5 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          (['all', 'stays', 'attractions', 'dining'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold capitalize shadow-md backdrop-blur-md cursor-pointer ${
                cat === c
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-card/90 text-on-surface border border-outline-variant'
              }`}
            >
              {c === 'attractions' ? 'Sights' : c}
            </button>
          ))
        )}
      </div>

      {/* Floating Bottom Place Card */}
      {selected && (
        <div className="absolute bottom-3 left-3 right-3 z-[400] rounded-2xl border border-outline-variant bg-surface-card/95 p-3 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-3">
            <img
              src={selected.image}
              alt={selected.imageAlt}
              className="h-16 w-16 shrink-0 rounded-[10px] object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-primary">
                {selected.locationLabel}
              </div>
              <div className="truncate text-sm font-bold text-on-surface">
                {selected.name}
              </div>
              <div className="truncate text-xs text-on-surface-variant">
                {selected.primaryMeta}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="self-start rounded-full p-1 text-on-surface-variant cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSelectPlace(selected)}
              className="rounded-xl border border-outline bg-surface py-2 text-xs font-semibold text-on-surface cursor-pointer"
            >
              View Details
            </button>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${selected.lat},${selected.lng}`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary py-2 text-xs font-bold text-on-primary"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Directions
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
