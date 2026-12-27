# Galle Compass

A modern visiting guide website for **Galle, Sri Lanka** — featuring UNESCO Galle Fort landmarks, boutique stays, coastal beaches, local dining, live weather, an interactive multi-pin map, and a personal trip planner.

**Live site:** https://yasirumadhuwantha.github.io/gallecompass/

## Features

- **Twilight Coast Gold & Sunlit Limestone Themes** with instant header toggle, persistent `localStorage` state, and adaptive styling.
- **Custom Galle Lighthouse & Compass Emblem** (`GalleLogo`) across the web header, footer, favicon, and desktop app.
- **20 Curated Places** with real Wikimedia Commons photographs (Fort landmarks, Clock Tower, Peace Pagoda, Dalawella Beach, Galle International Stadium, Koggala Lake, boutique stays, and Sri Lankan kitchens).
- **Interactive Dual-Mode Map**: Switch between an **All Pins** OpenStreetMap/Leaflet map (with theme-matching tiles & itinerary polylines) and a focused **Google Map** embed.
- **Suggested Itineraries**: Curated routes (`Half-Day Fort Walk`, `Sunset & Street Food`, `Beaches of Unawatuna`) viewable directly on the map or loaded into **My Galle Trip**.
- **My Galle Trip Planner**: Save favorites across Day 1 / Day 2 in `localStorage`, reorder stops, and launch multi-stop directions in Google Maps.
- **Live Conditions & Essentials**: Real-time Galle weather via Open-Meteo, local IST clock, seasonal travel guide, and a quick `LKR / USD / EUR` currency converter.
- **Fullscreen Photo Lightbox**: Click any gallery photo for fullscreen viewing with `←`, `→`, and `Esc` keyboard navigation.
- **Search, Filter & Sort** across Stays, Attractions, and Dining pages.
- **Typography**: `Poppins` across the entire website with smooth scroll-reveal transitions.

## Management Staff Desktop App (Windows)

Includes a standalone **Electron + React + TypeScript** desktop application for single-staff local management:

- **Dashboard**: Catalog counts, priority enquiries, and a persistent staff desk checklist.
- **Places & Listings**: Search, filter, create, edit, delete, feature/unfeature places, and export Excel-ready CSV.
- **Itineraries**: Create routes, reorder stops, and launch Google Maps directions.
- **Visitor Enquiries**: Track `New` / `In Progress` / `Resolved` requests, log walk-in enquiries, save staff notes, and export CSV.
- **Map Inspector**: Interactive OpenStreetMap pin inspector (no API key required).
- **Local Windows Storage & Backups**: Auto-saves to `%APPDATA%/galle-compass-staff/galle-staff-data.json` with native `.json` backup/restore.

```bash
# Run desktop app in development mode
npm run desktop:dev

# Package unpacked Windows app (dist-electron/win-unpacked)
npm run desktop:pack

# Build Windows NSIS installer & portable .exe (dist-electron/)
npm run desktop:build
```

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
