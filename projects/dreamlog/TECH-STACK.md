# Tech Stack: DreamLog

## Platform
- **Type:** Web (no SSR needed) — PWA, local-first, no public content that needs SEO
- **Skills File:** `skills/react.md`

## Frontend
- **Framework:** React 18+ (Vite + TypeScript)
- **Styling:** TailwindCSS + `clsx` for conditional classes
- **State Management:** React `useState` for local UI state, Zustand for app state (sleep log entries, settings, habits)
- **TypeScript:** `strict: true`, no `any`, no `unknown`
- **Icons:** `lucide-react` (outline style, strokeWidth 2)
- **Fonts:** `@fontsource-variable/nunito` via Vite
- **Animations:** `framer-motion` for page transitions, onboarding slides, and chart animations. CSS transitions for hover/focus/sliders.
- **Charts:** Recharts — lightweight, React-native, customizable. For sleep quality timeline and correlation bars.
- **PWA:** `vite-plugin-pwa` (VitePWA) — auto-generates service worker, offline caching, installable manifest
- **Dark mode:** CSS custom properties + Zustand store. Dark mode default.

## Backend
- **Database:** None for MVP — all data in IndexedDB (local-first). Using `idb` library for clean IndexedDB wrapper.
- **Auth:** Not needed for MVP — no accounts. Local-only data.
- **AI Analysis:** Two approaches:
  - **Client-side (MVP):** Statistical correlation calculation runs entirely in-browser. Simple Pearson/Spearman correlation between habits and sleep quality. No server needed.
  - **Server-side (future Pro):** Optional Anthropic Claude API call for natural language insight generation. Would require a lightweight Supabase Edge Function or Vercel serverless function.
- **Payments:** Stripe for Pro upgrade. Single checkout page. Stripe.js handles the client side. A small Vercel/Cloudflare serverless function handles webhook for payment confirmation.

## Infrastructure
- **Hosting:** Vercel (static site with PWA) or Cloudflare Pages (even cheaper, unlimited free bandwidth)
- **CDN:** Automatic with Vercel or Cloudflare
- **Serverless Functions:** Vercel Edge Functions or Cloudflare Workers — only needed for Stripe webhooks and optional AI analysis API

## Key Libraries

| Library | Purpose | Version |
|---------|---------|---------|
| `react` / `react-dom` | UI framework | ^18.0 |
| `vite` | Build tool | ^5.0 |
| `tailwindcss` | Styling | ^3.4 |
| `clsx` | Class management | ^2.0 |
| `lucide-react` | Icons | ^0.300 |
| `@fontsource-variable/nunito` | Typography | latest |
| `framer-motion` | Animations | ^10.0 |
| `recharts` | Charts/data visualization | ^2.10 |
| `zustand` | Global state management | ^4.5 |
| `idb` | IndexedDB wrapper | ^8.0 |
| `vite-plugin-pwa` | PWA support (service worker, manifest) | ^0.17 |
| `zod` | Schema validation (settings, import data) | ^3.0 |
| `stripe` | Payments (server-side, for webhook) | ^14.0 |
| `@stripe/stripe-js` | Payments (client-side checkout) | ^2.0 |
| `react-router-dom` | Client-side routing | ^6.20 |
| `date-fns` | Date formatting and calculations | ^3.0 |

## Estimated Cost

- **Startup:** $0-12 (domain registration optional)
- **Monthly at launch:** $0 (Vercel/Cloudflare free tier, no database, no API costs for client-side analysis)
- **Monthly at 10K users:** ~$20 (Vercel Pro for Stripe webhooks + optional AI API calls)
- **Monthly at 100K users:** ~$200 (AI API costs if server-side insights enabled, Vercel Pro)
- **Max Investment:** Under $50 to launch

## Rationale

**Why React + Vite (not Next.js)?**
- No SEO needed — this is a personal tool, not public content
- PWA is the primary distribution channel — Vite + VitePWA is the simplest path
- No server-side rendering needed — all data is local
- Faster build times and simpler configuration than Next.js
- Client-side routing is sufficient (no API routes needed for MVP)

**Why IndexedDB (not Supabase)?**
- Privacy-first means no cloud storage by default
- Zero infrastructure cost — data lives on the user's device
- Works offline — critical for a morning routine app
- No account creation friction — open and start logging immediately
- Can optionally add Supabase cloud sync as a premium feature later

**Why Zustand (not Redux/Context)?**
- Lightweight (~1KB), simple API, works great with TypeScript
- Perfect for app-level state: user settings, current log entry, theme
- No boilerplate — just functions and state

**Why Recharts?**
- React-native charting library (not a D3 wrapper)
- Highly customizable for our specific chart needs
- Good TypeScript support
- Responsive by default
- Lighter than Chart.js or D3 for our simple needs

**Why client-side AI correlation?**
- Privacy: data never leaves the device
- Cost: zero API expense
- Speed: instant results
- Implementation: Pearson correlation is simple math, not complex ML
- The "AI" label comes from the insight generation and recommendation engine, not the statistical analysis itself
