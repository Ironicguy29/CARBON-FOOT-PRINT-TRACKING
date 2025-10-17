# Carbon Footprint Tracker

Interactive web app for logging daily transport, food, and home energy activities, estimating their associated carbon footprint, and suggesting actionable ways to reduce impact.

## Features

- Track emissions across three categories using curated emission factors stored in `src/data/emissionFactors.json`.
- Summaries with total footprint, category breakdown, and active-day averages.
- Personalised recommendations that adapt to the largest contributors in the log.
- LocalStorage persistence via `usePersistentState` so entries survive page reloads.
- Responsive UI styled with Tailwind CSS.
- Unit/integration test coverage with Vitest and Testing Library.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS + PostCSS + Autoprefixer
- ESLint (TypeScript ESLint + React hooks) + Prettier
- Vitest + @testing-library/react

## Getting Started

```bash
npm install
npm run dev
```

Dev server runs on `http://localhost:5173/`.

## Available Scripts

```bash
npm run dev     # Start Vite dev server
npm run build   # Production build
npm run preview # Preview build locally
npm run lint    # Lint source with ESLint
npm run test    # Run Vitest in watch mode
```

## Project Structure

- `src/App.tsx` – main application shell and layout.
- `src/components/` – form, summary, and recommendation UI components.
- `src/lib/footprint.ts` – emission calculations and recommendation engine.
- `src/hooks/usePersistentState.ts` – localStorage-backed React state.
- `src/data/emissionFactors.json` – baseline emission factors used in calculations.

## Testing

Execute the full suite once:

```bash
npm run test -- --run
```

Tests rely on jsdom and clear localStorage between runs.

## Styling

Tailwind is configured in `tailwind.config.ts` with a brand colour palette. Global styles live in `src/index.css`, where Tailwind layers are imported and base tokens (fonts, focus rings) are declared.

## Data & Persistence

Entries are stored in the browser’s `localStorage` under the key `carbon-footprint-tracker:entries`. Delete them via the “Reset data” button in the UI or by clearing site storage.
