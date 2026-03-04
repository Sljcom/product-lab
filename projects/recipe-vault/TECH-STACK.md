# Tech Stack: RecipeVault

## Platform Decision

**Web app (React + Vite)** — Not Next.js.

**Rationale:**
- RecipeVault is a **personal productivity app behind auth**, not a public content site
- Offline-first using IndexedDB requires client-side JavaScript — SSR adds complexity with no benefit
- No SEO requirements for the core app (shared recipe pages /r/[slug] can be server-rendered later as static pages)
- Vite's PWA plugin makes offline setup straightforward
- The grocery list and meal planner are highly interactive — SPA is the right model

---

## Frontend

| Technology | Usage |
|-----------|-------|
| **React 18** | Component model for recipe forms, calendar, grocery list |
| **Vite 6** | Fast dev server + PWA plugin for offline support |
| **TypeScript 5 (strict)** | Full type safety on recipe data models |
| **TailwindCSS 3** | Utility-first styling with RecipeVault design tokens |
| **clsx** | Conditional class management (active states, tag colors, Pro gates) |
| **React Router 6** | Client-side routing (SPA) |
| **Framer Motion 11** | Page transitions, recipe card animations |
| **@fontsource/lora** | Lora serif font — local, no CDN |
| **@fontsource/dm-sans** | DM Sans UI font — local |
| **lucide-react** | Icon library |
| **vite-plugin-pwa** | Progressive Web App support (offline, add-to-home-screen) |
| **Zustand** | Global state: auth user, current recipe, sync status |
| **Zod** | Runtime validation on recipe forms and Supabase responses |

---

## Offline Storage

| Technology | Usage |
|-----------|-------|
| **IndexedDB (via idb)** | Local recipe storage — works offline immediately |
| **localStorage** | Small app state: draft recipe, current week plan, grocery list checks |

**Strategy:** Write to IndexedDB first (always). If Pro user, also sync to Supabase in background. On load, merge local and remote — local wins for drafts, remote wins for multi-device sync.

---

## Backend & Cloud

| Technology | Usage |
|-----------|-------|
| **Supabase** | Auth (email + Google), PostgreSQL for Pro cloud sync, Storage for recipe photos |
| **Supabase Storage** | Recipe cover photos (user-specific bucket with RLS) |
| **Supabase Auth** | Email/password + Google OAuth |
| **Supabase RLS** | All user data strictly isolated by user ID |
| **Supabase Edge Functions** | Stripe webhook handler for Pro subscription updates |

---

## Payments

| Technology | Usage |
|-----------|-------|
| **Stripe** | Pro subscription ($3.99/mo, $29/yr) |
| **Stripe Checkout (hosted)** | Payment page — no PCI scope on our end |

---

## Infrastructure

| Service | Cost |
|---------|------|
| **Vercel** | Free tier sufficient for launch |
| **Supabase** | Free → $25/mo Pro at scale |
| **Total at launch** | $0/month |

---

## Key Libraries

```json
{
  "dependencies": {
    "react": "^18",
    "react-dom": "^18",
    "react-router-dom": "^6",
    "@supabase/supabase-js": "^2",
    "framer-motion": "^11",
    "lucide-react": "latest",
    "clsx": "latest",
    "zod": "latest",
    "zustand": "latest",
    "idb": "latest",
    "@fontsource/lora": "latest",
    "@fontsource/dm-sans": "latest"
  },
  "devDependencies": {
    "vite": "^6",
    "@vitejs/plugin-react": "latest",
    "vite-plugin-pwa": "latest",
    "typescript": "^5",
    "tailwindcss": "^3",
    "autoprefixer": "latest",
    "postcss": "latest"
  }
}
```
