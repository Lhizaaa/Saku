# Saku — Catatan Keuangan

> **Tahu ke mana uangmu pergi.** / _Know where your money goes._

A private, offline-first personal finance tracker. No login, no server — all data is stored locally on your device via IndexedDB. Built with a modern, premium fintech aesthetic (dark-first).

## Features

- **Dashboard** — large balance card with count-up animation, monthly income/expense, donut chart of spending by category, recent transactions.
- **Transactions** — add via slide-up bottom sheet; filter by month / category / type; edit, swipe-to-delete (mobile) or hover actions (desktop).
- **Statistics** — spending per category (bar), income vs expense trend (6 months), top category, savings rate.
- **Budget** — set monthly limits per category with progress bars and near-limit / over-budget warnings.
- **Settings** — currency (IDR default, with thousands separators), light/dark theme, **EN / ID language switch (English default)**, export CSV & JSON, import JSON, reset all data.
- **PWA** — installable, works fully offline (Workbox service worker + cached fonts).

## Tech stack

React + Vite · Tailwind CSS · Framer Motion · Recharts · lucide-react · localforage (IndexedDB) · date-fns · vite-plugin-pwa.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # generates icons + production build into dist/
npm run preview  # preview the production build (test PWA/offline)
```

## Internationalization

The UI ships with **English (default)** and **Bahasa Indonesia**. Switch instantly from the top bar (`EN / ID`) or in Settings. Strings live in [`src/i18n/translations.js`](src/i18n/translations.js); resolved via `t('namespace.key')` from `useSettings()`. The chosen language persists locally.

## Project structure

```
src/
  components/   shared UI (BalanceCard, BottomSheet, charts, nav, FAB, ...)
  context/      SettingsContext, StoreContext, SheetContext
  features/     transactions / stats / budget building blocks
  i18n/         translations + translate()
  lib/          storage, currency, dateUtils, csvExport, finance, constants
  pages/        Dashboard, Transactions, Stats, Budget, Settings
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel — framework preset **Vite**, output dir **`dist`** (auto-detected).
3. Deploy. The included `vercel.json` rewrites client-side routes to `index.html`.
4. Verify the PWA is installable on the production URL (Lighthouse → Installable).

All financial data stays on the device — nothing is uploaded.
