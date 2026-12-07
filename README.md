# Investment Portfolio Dashboard

A responsive investment portfolio tracker built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **TanStack Query**, **Axios**, and **Recharts**.

## Features
- **Portfolio Overview (`/`)**: Displays total value, total return, daily gain, holdings table, performance vs. benchmark area chart, and asset allocation donut chart.
- **Watchlist (`/watchlist`)**: Filterable watchlist cards with target prices and daily percentage changes.
- **Transactions (`/transactions`)**: Buy/Sell order entry form and execution history backed by REST API routes.
- **Authentication (`/login`)**: Client-validated sign-in flow persisted via token storage.
- **Resilient Data Fetching**: TanStack Query + Axios with explicit loading, error (retry), and empty states on every screen.
- **Performance**: Dynamic code splitting (`next/dynamic`) for Recharts visualizations and optimized `next/image` SVG branding.
- **Testing**: Unit & integration tests for login and transaction flows using **Vitest** and **React Testing Library**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts
- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm test` — Run Vitest unit & integration tests
- `npm run lint` — Run ESLint
