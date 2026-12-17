# Stock decisions dashboard

## Run
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

## Deploy to GitHub Pages
GitHub Actions deploys the app when changes are pushed to `master` or `main`.
Enable GitHub Pages in the repository settings and select **GitHub Actions** as the build and deployment source.
The published site will be available at `https://tusharmahajan737-max.github.io/Stock-decisions/`.

## Structure
- `src/App.jsx`: page layout, loading and error states, isPaid flag
- `src/components/`: FilterBar, KpiCards, Tabs, StockView, CoverChart, ShareChart, TransfersTable, LockedPanel
- `src/hooks/`: useDashboardData (fetch), useFilters (filters synced to the URL)
- `src/utils/`: formatting, filtering and summary logic, CSV export
- `public/stock_dashboard.json`: sample data

## Libraries
React and Vite only. Charts are plain HTML and CSS, which gives exact control over the band and dots
without a chart library. URL state uses URLSearchParams, so no router is needed.

## With more time
Unit tests for filtering and CSV, a card layout for the table on phones, better tooltip placement, TypeScript.

## Screenshots
Add `screenshots/laptop.png` and `screenshots/phone.png` (375 px).
