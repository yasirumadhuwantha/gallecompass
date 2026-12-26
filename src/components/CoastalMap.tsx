import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ArrowRight,
  ExternalLink,
  Layers,
  Map as MapIcon,
  MapPin as MapPinIcon,
  Route,
  X,
} from 'lucide-react';
import { useTrip } from '../context/TripContext';
import {
  MAP_PINS,
  buildGoogleMapsDirectionsUrl,
  getListingById,
} from '../data/galleData';
import { RoutePath } from '../types';
import { Reveal } from './Reveal';

interface CoastalMapProps {
  onNavigate: (route: RoutePath) => void;
}

interface FocusedStop {
  id: string;
  number: number;
  label: string;
  title: string;
  meta: string;
  description: string;
  listingId: string;
  mapQuery: string;
  lat: number;
  lng: number;
  zoom: number;
}

type MapMode = 'all-pins' | 'google';

function getCurrentTheme(): 'dark' | 'light' {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export const CoastalMap: React.FC<CoastalMapProps> = ({ onNavigate }) => {
  const { activeItinerary, setActiveItinerary } = useTrip();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mapMode, setMapMode] = useState<MapMode>('all-pins');
  const [mapLoaded, setMapLoaded] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => getCurrentTheme());

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const stops: FocusedStop[] = activeItinerary
    ? activeItinerary.stopIds.map((stopId, idx) => {
        const listing = getListingById(stopId);
        return {
          id: listing.id,
          number: idx + 1,
          label: listing.name
            .replace('Dutch Reformed Church', 'Dutch Church')
            .replace("Pedlar's Verandah Café", "Pedlar's Café")
            .replace('Flag Rock Street Carts', 'Street Carts')
            .replace('Thaproban Cove House', 'Thaproban'),
          title: listing.name,
          meta: `${listing.streetAddress} · ${listing.routeDistance}`,
          description: listing.about,
          listingId: listing.id,
          mapQuery: listing.mapQuery,
          lat: listing.lat,
          lng: listing.lng,
          zoom: 16,
        };
      })
    : MAP_PINS.map((pin) => ({
        id: pin.id,
        number: pin.number,
        label: pin.label,
        title: pin.title,
        meta: pin.meta,
        description: pin.description,
        listingId: pin.listingId,
        mapQuery: pin.mapQuery,
        lat: pin.lat,
        lng: pin.lng,
        zoom: pin.zoom ?? 16,
      }));

  // Watch theme changes so Leaflet tiles automatically switch Dark <-> Light
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(getCurrentTheme());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setSelectedIndex(0);
  }, [activeItinerary?.id]);

  const selectedStop = stops[selectedIndex] ?? stops[0];
  const embedUrl = `https://maps.google.com/maps?q=${selectedStop.lat},${selectedStop.lng}(${encodeURIComponent(selectedStop.title)})&z=${selectedStop.zoom}&hl=en&output=embed`;
  const externalUrl = activeItinerary
    ? buildGoogleMapsDirectionsUrl(
        activeItinerary.stopIds.map((id) => getListingById(id)),
      )
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedStop.mapQuery)}`;

  useEffect(() => {
    setMapLoaded(false);
  }, [embedUrl]);

  // Initialize Leaflet Map in All-Pins mode
  useEffect(() => {
    if (mapMode !== 'all-pins' || !mapContainerRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [6.0265, 80.2178],
      zoom: 14,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    const markersGroup = L.layerGroup().addTo(map);
    leafletMapRef.current = map;
    markersLayerRef.current = markersGroup;

    // Give layout a tick to settle so tiles fill cleanly
    window.setTimeout(() => map.invalidateSize(), 120);

    return () => {
      map.remove();
      leafletMapRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
    };
  }, [mapMode]);

  // Update Tile Layer whenever theme changes
  useEffect(() => {
    const map = leafletMapRef.current;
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
      },
    ).addTo(map);
  }, [theme, mapMode]);

  // Render All Markers + Optional Active Itinerary Polyline
  useEffect(() => {
    const map = leafletMapRef.current;
    const group = markersLayerRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const coords: [number, number][] = stops.map((s) => [s.lat, s.lng]);

    if (activeItinerary && coords.length >= 2) {
      L.polyline(coords, {
        color: theme === 'dark' ? '#76E6C6' : '#0B5D50',
        weight: 3.5,
        dashArray: '8 6',
        opacity: 0.9,
      }).addTo(group);
    }

    stops.forEach((stop, idx) => {
      const isSelected = idx === selectedIndex;
      const icon = L.divIcon({
        className: 'gc-leaflet-pin-wrap',
        html: `<div class="gc-leaflet-pin ${isSelected ? 'gc-leaflet-pin-active' : ''}">${stop.number}</div>`,
        iconSize: isSelected ? [34, 34] : [28, 28],
        iconAnchor: isSelected ? [17, 17] : [14, 14],
      });

      const marker = L.marker([stop.lat, stop.lng], { icon })
        .on('click', () => setSelectedIndex(idx))
        .bindTooltip(stop.title, {
          direction: 'top',
          offset: [0, -14],
          className: 'gc-leaflet-tooltip',
        });

      marker.addTo(group);
    });
  }, [stops, selectedIndex, activeItinerary, theme, mapMode]);

  // Fit bounds when itinerary changes
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map || stops.length === 0) return;

    if (stops.length === 1) {
      map.flyTo([stops[0].lat, stops[0].lng], 16, { duration: 0.7 });
      return;
    }

    const bounds = L.latLngBounds(stops.map((s) => [s.lat, s.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [46, 46], maxZoom: 16 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeItinerary?.id, mapMode]);

  // Gently pan to selected pin when user clicks a pill chip
  const handleSelectPin = (idx: number) => {
    setSelectedIndex(idx);
    const map = leafletMapRef.current;
    const stop = stops[idx];
    if (map && stop && mapMode === 'all-pins') {
      map.flyTo([stop.lat, stop.lng], Math.max(map.getZoom(), stop.zoom - 1), {
        duration: 0.65,
      });
    }
  };

  return (
    <section
      id="coastal-map"
      className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-section scroll-mt-24"
    >
      <Reveal variant="fade-up">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-md">
          <div>
            <span className="font-label text-[11px] uppercase tracking-[0.18em] text-primary block mb-1">
              {activeItinerary ? 'Route Preview' : 'Explore Live'}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {activeItinerary
                ? `${activeItinerary.title} Map`
                : 'Galle Interactive Map'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Map Mode Switcher: All Pins (Leaflet) vs Google Maps */}
            <div
              role="group"
              aria-label="Choose map mode"
              className="inline-flex p-1 rounded-full bg-surface-card border border-outline-variant"
            >
              <button
                type="button"
                aria-pressed={mapMode === 'all-pins'}
                onClick={() => setMapMode('all-pins')}
                className={`btn-smooth inline-flex items-center gap-1.5 min-h-[34px] px-3.5 rounded-full font-label text-[12px] font-medium cursor-pointer ${
                  mapMode === 'all-pins'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All Pins ({stops.length})</span>
              </button>
              <button
                type="button"
                aria-pressed={mapMode === 'google'}
                onClick={() => setMapMode('google')}
                className={`btn-smooth inline-flex items-center gap-1.5 min-h-[34px] px-3.5 rounded-full font-label text-[12px] font-medium cursor-pointer ${
                  mapMode === 'google'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Google Map</span>
              </button>
            </div>

            {activeItinerary && (
              <button
                type="button"
                onClick={() => setActiveItinerary(null)}
                className="btn-smooth inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-full bg-surface-card border border-outline-variant font-label text-label-sm text-on-surface-variant hover:text-primary hover:border-primary/45 cursor-pointer"
              >
                <span>All landmarks</span>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </Reveal>

      <Reveal variant="scale-in" delay={140}>
        <div className="rounded-xl bg-surface-card border border-outline-variant p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md shadow-xs">
          {activeItinerary && (
            <div className="panel-enter px-4 py-2.5 rounded-lg bg-primary-container border border-primary/25 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-on-primary-container font-label text-[12.5px]">
                <Route className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Viewing ordered route: <strong>{activeItinerary.duration}</strong> ·{' '}
                  {activeItinerary.distance}
                </span>
              </div>
              <span className="font-label text-[11.5px] text-on-primary-container/85">
                {mapMode === 'all-pins'
                  ? 'Dashed path connects stops in order'
                  : 'Tap any stop below to inspect'}
              </span>
            </div>
          )}

          {/* Quick Landmark / Route Stop Selector Pills */}
          <div
            role="tablist"
            aria-label="Select a Galle landmark on the map"
            className="flex flex-wrap gap-gutter-xs"
          >
            {stops.map((stop, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={`${activeItinerary?.id ?? 'default'}-${stop.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectPin(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      handleSelectPin((idx + 1) % stops.length);
                    } else if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      handleSelectPin((idx - 1 + stops.length) % stops.length);
                    }
                  }}
                  className={`btn-smooth inline-flex items-center gap-2 min-h-[38px] px-3.5 rounded-full font-label text-[12.5px] cursor-pointer border whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? 'bg-primary text-on-primary border-primary shadow-sm'
                      : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-primary hover:bg-surface'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-semibold transition-colors ${
                      active
                        ? 'bg-on-primary/20 text-on-primary'
                        : 'bg-primary/18 text-primary'
                    }`}
                  >
                    {stop.number}
                  </span>
                  <span>{stop.label}</span>
                </button>
              );
            })}
          </div>

          {/* Map Viewport + Selected Stop Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            <div className="lg:col-span-8 relative rounded-lg bg-surface-container-low border border-outline-variant overflow-hidden min-h-[360px] md:min-h-[440px]">
              {mapMode === 'all-pins' ? (
                <div
                  ref={mapContainerRef}
                  aria-label="Interactive multi-pin map of Galle landmarks"
                  className="w-full h-full min-h-[360px] md:min-h-[440px] z-0"
                />
              ) : (
                <>
                  {!mapLoaded && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 skeleton-shimmer flex flex-col items-center justify-center gap-2 text-on-surface-variant"
                    >
                      <MapPinIcon className="w-6 h-6 animate-pulse text-primary" />
                      <span className="font-label text-label-sm">
                        Loading Google Map…
                      </span>
                    </div>
                  )}
                  <iframe
                    key={embedUrl}
                    title={`Google Map of ${selectedStop.title}`}
                    src={embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    onLoad={() => setMapLoaded(true)}
                    className={`map-embed-frame w-full h-full min-h-[360px] md:min-h-[440px] border-0 transition-opacity duration-700 ease-out ${
                      mapLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              )}
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between gap-gutter-md">
              <div
                key={selectedStop.id}
                className="panel-enter p-gutter-md md:p-gutter-lg rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-sm flex-1"
              >
                <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-accent">
                  <MapPinIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  {activeItinerary
                    ? `Stop ${selectedStop.number} of ${stops.length}`
                    : `Pin ${selectedStop.number} of ${stops.length}`}
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  {selectedStop.title}
                </h3>
                <p className="font-label text-label-sm text-primary tabular-nums">
                  {selectedStop.meta}
                </p>
                <p className="font-body text-body-md text-on-surface-variant line-clamp-4">
                  {selectedStop.description}
                </p>
                <p className="font-label text-label-sm text-on-surface-variant mt-auto pt-gutter-sm border-t border-outline-variant tabular-nums">
                  {selectedStop.lat.toFixed(4)}° N, {selectedStop.lng.toFixed(4)}° E
                </p>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'listing', id: selectedStop.listingId })
                  }
                  className="group btn-smooth cta-primary-btn inline-flex items-center justify-center gap-gutter-xs min-h-[46px] px-gutter-lg rounded-full bg-primary text-on-primary font-label font-semibold text-label-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>View route &amp; details</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-smooth inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg rounded-full bg-surface text-on-surface border border-outline-variant font-label text-label-sm hover:border-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>
                    {activeItinerary
                      ? 'Open full route in Google Maps'
                      : 'Open in Google Maps'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
