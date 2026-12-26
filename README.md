# Galle Compass

A modern visiting guide website for **Galle, Sri Lanka** — featuring UNESCO Galle Fort landmarks, boutique stays, coastal beaches, local dining, live weather, an interactive multi-pin map, and a personal trip planner.

**Live site:** https://yasirumadhuwantha.github.io/gallecompass/

## Features

- **Dark & Light Coastal Themes** with instant header toggle, persistent `localStorage` state, and adaptive styling.
- **20 Curated Places** with real Wikimedia Commons photographs (Fort landmarks, Clock Tower, Peace Pagoda, Dalawella Beach, Galle International Stadium, Koggala Lake, boutique stays, and Sri Lankan kitchens).
- **Interactive Dual-Mode Map**: Switch between an **All Pins** OpenStreetMap/Leaflet map (with theme-matching tiles & itinerary polylines) and a focused **Google Map** embed.
- **Suggested Itineraries**: Curated routes (`Half-Day Fort Walk`, `Sunset & Street Food`, `Beaches of Unawatuna`) viewable directly on the map or loaded into **My Galle Trip**.
- **My Galle Trip Planner**: Save favorites across Day 1 / Day 2 in `localStorage`, reorder stops, and launch multi-stop directions in Google Maps.
- **Live Conditions & Essentials**: Real-time Galle weather via Open-Meteo, local IST clock, seasonal travel guide, and a quick `LKR / USD / EUR` currency converter.
- **Fullscreen Photo Lightbox**: Click any gallery photo for fullscreen viewing with `←`, `→`, and `Esc` keyboard navigation.
- **Search, Filter & Sort** across Stays, Attractions, and Dining pages.
- **Typography**: `Poppins` across the entire website with smooth scroll-reveal transitions.

## Run Locally

```bash
npm install --legacy-peer-deps
npm run dev
```

Build for production (GitHub Pages subpath `/gallecompass/`):

```bash
npm run build
```

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds `dist/` and deploys automatically to **GitHub Pages**.

In your repository settings, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
