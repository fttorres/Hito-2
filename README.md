# 🎵 Festival Desafío Latam 2026 — Artist Lineup & Ticket Reservation

A modern, interactive, and high-performance web application built with **TypeScript**, **Vite 8**, **Tailwind CSS v4**, and tested with **Vitest (TDD)** for managing and reserving tickets for the **Festival Desafío Latam 2026**.

---

## 🚀 Technologies Used

- **Language**: TypeScript (`ES2023`, strict mode, 0 `any` usage).
- **Bundler & Dev Server**: Vite 8 / Rolldown (Minified & compressed build in ~15.7 kB gzip).
- **Styling**: Tailwind CSS v4 (with Outfit typography, emerald neon accents, and stage lighting effects).
- **Icons**: Lucide Icons (with in-memory SVG caching via `Map<string, string>`).
- **Unit Testing**: Vitest + JSDOM (19/19 TDD unit tests passing 100%).

---

## ✨ Key Features

1. **⏳ Live Asynchronous Countdown Timer**:
   - Asynchronous API consumption via `fetch` using `FestivalService.getFestivalInfo()`.
   - Displays a real-time glowing badge `FALTAN 7 DÍAS | XXh XXm XXs` updating second-by-second.
2. **Interactive Day-by-Day Lineup**: Dynamically organized by festival days (Thursday, Friday, Saturday) using an optimized $O(N)$ single-pass algorithm.
3. **Featured Artist Banner**: Prominently highlights the headlining performance.
4. **Real-Time Ticket Reservation System**:
   - Direct artist pre-selection by clicking on artist cards.
   - Strict Chilean **RUT** validation using static regular expressions.
   - Ticket quantity bounds (minimum 1, maximum 9 tickets per user).
   - Asynchronous server simulation with loading spinners and unique confirmation code generation (`RSV-*`).
5. **Strict HTTP & Network Error Handling**:
   - Custom strongly-typed error classes: `HttpError` and `ValidationError`.
   - Detection and graceful fallback for network disconnects with clear user notification.
6. **Official Local Image Gallery**: Optimized local image storage for all 9 official festival artists in `public/images/artistas/`.
7. **Immersive User Experience (UX/UI)**:
   - Skeleton Loaders during initial asynchronous data fetching.
   - Dedicated views for empty states and global error handling with retry capability.

---

## 📁 Project Structure

```text
festival-desafio-latam-2026/
├── public/
│   ├── data/
│   │   └── artistas.json             # Official artist data source
│   └── images/
│       └── artistas/                 # Local image gallery for all 9 official artists
├── src/
│   ├── __tests__/                    # TDD Unit Test Suite (Vitest + JSDOM)
│   │   ├── components.test.ts
│   │   ├── countdown.test.ts
│   │   ├── date.utils.test.ts
│   │   ├── festival.service.test.ts
│   │   └── icon.utils.test.ts
│   ├── components/                   # Declarative UI components
│   │   ├── ArtistCard/               # Artist cards with status badges (Programmed, Live, Finished, Canceled)
│   │   ├── CountdownTimer/           # Real-time countdown timer component
│   │   ├── DaySection/               # Day-grouped lineup sections
│   │   ├── FeaturedBanner/           # Headliner banner
│   │   ├── LoadingSkeleton/          # Visual skeleton loaders
│   │   ├── ReservationForm/          # Interactive form with business validations
│   │   └── StateViews/               # Empty and error state views
│   ├── config/
│   │   └── app.config.ts             # Global parameters & configuration
│   ├── models/                       # Interfaces, Enums & Custom Error classes (HttpError, ValidationError)
│   │   └── festival.model.ts
│   ├── services/                     # Async services & Fetch API logic
│   │   └── festival.service.ts
│   ├── styles/                       # Global styles & Tailwind CSS v4 theme tokens
│   │   └── global.css
│   ├── utils/                        # Utility functions (SVG caching & date formatters)
│   │   ├── date.utils.ts
│   │   └── icon.utils.ts
│   ├── views/                        # Main DOM orchestrator controller (FestivalBoardView)
│   │   └── festivalBoard.view.ts
│   └── main.ts                       # Application entry point
├── index.html                        # Semantic HTML5 with Google Fonts Preconnect
├── package.json
├── tsconfig.json
└── vite.config.ts                    # Vite 8, Rolldown & Vitest configuration
```

---

## 🛠️ Prerequisites & Installation

Ensure you have **Node.js** (v18+ recommended) installed on your system.

1. **Clone the repository or navigate to the project directory**:
   ```bash
   cd festival-desafio-latam-2026
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

---

## 💻 Commands

### 1. Start Development Server
```bash
npm run dev
```
The application will be available at [http://localhost:5173/](http://localhost:5173/).

### 2. Run Unit Test Suite (Vitest)
```bash
# Run all unit tests once (19/19 passing)
npm test

# Real-time Watch Mode for TDD development
npm run test:watch
```

### 3. Build for Production
```bash
npm run build
```
Generates the minified `dist/` directory with purged CSS and optimized Rollup chunks.

### 4. Preview Production Build
```bash
npm run preview
```

---

## ⚡ Performance Optimizations

- **$O(N)$ Grouping**: Single-pass algorithm to group artists by day without nested loops.
- **SVG Caching**: In-memory `Map` cache preventing redundant `outerHTML` DOM serializations.
- **Memory Leak Prevention**: Single event delegation setup in the view constructor.
- **Code Splitting**: Isolates 3rd-party dependencies (like `lucide`) into separate Rollup chunks.

---

## 📜 License

Developed for **Java / Frontend Module 2 — Desafío Latam 2026**.
