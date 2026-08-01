# 🚄 My Train — Premium Live Indian Train Tracker

My Train is a premium, real-time Indian Railways tracking application featuring a dark-mode-first aesthetic. Designed with modern usability in mind, it provides interactive maps, live GPS-style tracking, elevation profiles, weather conditions at station halts, and intelligent fallbacks.

---

## 🌟 Key Features

*   **Real-time GPS Tracking:** Live train location tracking using dark vector tiles (MapTiler & MapLibre GL) with smooth route animations, follow-camera mode, and delay status badges.
*   **Virtualised Station Timeline:** A custom virtualised (react-virtuoso) timeline displaying 4 visual states (Passed, Current/Live, Upcoming, and Cancelled/Skipped) that auto-scrolls to center the current train position on load.
*   **Weather Intelligence:** Localized per-station meteorological conditions (temperature, feels-like, wind speed, humidity) via OpenWeather API.
*   **Terrain & Elevation Analytics:** Real-time terrain elevation profile along the railway route powered by OpenTopography.
*   **Intelligent Caching:** Upstash Redis cache-backed architecture to decrease API request latency and protect API rate limits.
*   **Reliable Fallbacks:** Built-in offline database (`TRAINS_DB`) and fallback path generator allowing developers to preview and test the complete visual experience without credentials.
*   **Fluid & Responsive Design:** Glassmorphism UI components, fluid custom transitions, interactive hover cards, and full mobile optimization (floating navigation).

---

## 🛠️ Technology Stack

*   **Framework:** [Next.js](https://nextjs.org/) (App Router, Tailwind CSS, TypeScript)
*   **State & Queries:** [Zustand](https://github.com/pmndrs/zustand) (state management) and [TanStack React Query](https://tanstack.com/query/latest) (data fetching & caching)
*   **Animations:** [Framer Motion](https://www.framer.com/motion/)
*   **Map Rendering:** [MapLibre GL](https://maplibre.org/) & [Turf.js](https://turfjs.org/)
*   **Virtualisation:** [React Virtuoso](https://virtuoso.dev/)

---

## 🚀 Quick Start

### 1. Clone & Install Dependencies

Run the following command to download dependencies:

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file by copying the template file:

```bash
cp .env.example .env.local
```

Open `.env.local` and configure your API tokens (refer to the API guide below).

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 API Keys Guide

| Variable | Source / Portal | Purpose |
| :--- | :--- | :--- |
| `RAILRADAR_API_KEY` | [RailRadar Developer Portal](https://railradar.in) | Live Indian Railways tracker API |
| `NEXT_PUBLIC_MAPTILER_API_KEY` | [MapTiler Cloud](https://www.maptiler.com/) | Custom vector map tiles and style sheets |
| `OPENWEATHER_API_KEY` | [OpenWeather](https://openweathermap.org/) | Current weather at halt stations |
| `OPENTOPOGRAPHY_API_KEY` | [OpenTopography Portal](https://opentopography.org/) | Route topography elevation profiles |
| `UPSTASH_REDIS_REST_URL` & `_TOKEN` | [Upstash Console](https://upstash.com/) | Caching live JSON responses |

*Note: The project operates under local database fallbacks if any API keys are left blank.*

---

## 📂 Project Structure

```text
├── app/                  # Next.js page components, routes, and layout configurations
├── components/           # Reusable UI elements (Timeline, JourneyCard, Layout, Navs)
├── config/               # Environment configuration schemas
├── features/             # Feature-specific packages (Maps, Weather, Terrain, Analytics)
├── hooks/                # Custom React query hooks (useTrainSearch, useLiveJourney)
├── lib/                  # Services wrappers (weather, train-db, railradar client)
├── store/                # Zustand stores (recent searches, favorite trains)
├── styles/               # Global tailwind base styling overrides
└── utils/                # Helper formatting utilities
```
