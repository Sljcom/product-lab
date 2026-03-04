# Tech Stack: CashPulse

## Platform
**Web (PWA)** — React + Vite SPA as a Progressive Web App. No SSR needed (no SEO for the app itself — only the landing page needs SEO, and we can add a static landing page later or pre-render it).

## Frontend

| Technology | Purpose | Why |
|-----------|---------|-----|
| **React 19** | UI framework | Latest stable, concurrent features, component model |
| **Vite 6** | Build tool + dev server | Fast HMR, ESM-native, optimized builds |
| **TypeScript (strict)** | Type safety | `strict: true`, no `any`, proper interfaces |
| **Tailwind CSS 4** | Styling | Utility-first, fast prototyping, dark mode support |
| **clsx** | Conditional classes | Clean className composition for state variants |
| **React Router 7** | Client-side routing | Dashboard, transactions, settings as routes |
| **Zustand** | State management | Lightweight, TypeScript-friendly, no boilerplate |
| **Framer Motion** | Animations | Page transitions, thermometer fills, micro-interactions |
| **Lucide React** | Icons | Free, tree-shakeable, consistent outline style |
| **sonner** | Toast notifications | Lightweight, beautiful confirmation toasts |
| **Recharts** | Charts | Pie/donut charts, bar charts, sparklines — React-native |

## Data Layer

| Technology | Purpose | Why |
|-----------|---------|-----|
| **Dexie.js** | IndexedDB wrapper | TypeScript-first, reactive queries, easy migrations, battle-tested |
| **IndexedDB** | Local storage | Built into browsers, handles structured data, no size limit |
| **Service Worker (Workbox)** | Offline support | PWA caching for offline-first behavior |

## Why Dexie.js over Raw IndexedDB
- **Type safety:** Dexie has full TypeScript support with typed tables
- **Reactive queries:** `useLiveQuery` hook for auto-updating React components when data changes
- **Migrations:** Built-in schema versioning for IndexedDB upgrades
- **Simplicity:** 90% less code than raw IndexedDB API
- **Battle-tested:** 10M+ weekly npm downloads, used by major apps

## Typography

| Font | Package | Purpose |
|------|---------|---------|
| **DM Sans** | `@fontsource-variable/dm-sans` | Headings |
| **Inter** | `@fontsource-variable/inter` | Body text |
| **JetBrains Mono** | `@fontsource/jetbrains-mono` | Money amounts, numbers |

## Future (Post-MVP)

| Technology | Purpose | When |
|-----------|---------|------|
| **Supabase** | Encrypted cloud sync | Pro tier (v1.1) |
| **Web Crypto API** | End-to-end encryption | Sync feature — encrypt before sending |
| **Stripe** | Subscription payments | Pro/Family tier billing |
| **vite-plugin-pwa** | PWA manifest + service worker | MVP (installability) |

## Development Tools

| Tool | Purpose |
|------|---------|
| **ESLint** | Linting |
| **Prettier** | Formatting |
| **TypeScript strict mode** | No `any`, no `unknown` without narrowing |

## Decision Rationale

### Why React + Vite (not Next.js)?
CashPulse is a client-side app with no SEO needs (budget data is private). Next.js's SSR/SSG adds complexity without benefit. Vite provides faster dev experience and simpler deployment (static files only).

### Why IndexedDB + Dexie (not localStorage)?
- localStorage has a 5-10MB limit. Budget data can grow over years.
- IndexedDB handles structured data with indexes for fast queries by date, category, etc.
- Dexie provides a clean, typed API on top of IndexedDB.
- No server needed — the entire app runs offline.

### Why PWA (not native mobile)?
- Zero distribution friction — no app store, no installation required
- Works on all platforms (iOS, Android, desktop) from a single codebase
- Installable to home screen with full-screen experience
- Offline-first with service worker caching
- Smaller development scope than Flutter/React Native

### Why Zustand (not Redux/Context)?
- Minimal boilerplate — no actions, reducers, or providers
- TypeScript-first with inference
- Selectors for performant re-renders
- Small bundle size (~1KB)
