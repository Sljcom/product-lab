# Tech Stack: LinkDrop

## Platform
- **Type:** Web (no SSR needed — dashboard SPA + browser extension)
- **Skills File:** skills/react.md
- **Note:** Landing page is simple enough that SSR/SEO isn't critical. If SEO becomes important for public Drop pages, can migrate to Next.js later.

## Frontend
- **Framework:** React 18 + Vite 7 + TypeScript (strict mode)
- **Styling:** TailwindCSS v4 + clsx for conditional classes
- **State Management:** useState for component state, Zustand for global UI state (sidebar, modals), TanStack Query for server state (Drops, links, follows)
- **TypeScript:** `strict: true`, no `any`, no `unknown` without immediate narrowing
- **Routing:** React Router v7
- **Animations:** Framer Motion for page transitions, card hover effects, and micro-interactions

## Browser Extension
- **Manifest:** Chrome Manifest V3
- **UI:** React + TailwindCSS (same styles as web app)
- **Communication:** Sends saved links to Supabase via REST API (Supabase JS client)
- **Build:** Vite with extension-specific config
- **Scope:** Chrome only for MVP. Firefox/Safari post-launch.

## Backend
- **Database:** Supabase (PostgreSQL) — users, drops, links, follows, tags
- **Auth:** Supabase Auth (email/password + Google OAuth)
- **Storage:** Supabase Storage for custom Drop cover images and cached OG images
- **Edge Functions:** Supabase Edge Functions for OG metadata extraction (server-side fetch to avoid CORS issues)
- **Payments:** Stripe (for Pro/Creator subscriptions — post-MVP)

## Infrastructure
- **Hosting:** Vercel (static SPA on CDN)
- **CDN:** Vercel Edge Network

## Database Schema (Key Tables)

```sql
-- Users (extended from Supabase Auth)
profiles: id, username, display_name, bio, avatar_url, created_at

-- Collections
drops: id, user_id, title, description, cover_url, is_public, position, created_at, updated_at

-- Saved Links
links: id, drop_id, user_id, url, title, description, og_image_url, favicon_url, domain, position, created_at

-- Tags
tags: id, name (unique)
link_tags: link_id, tag_id

-- Social
follows: follower_id, drop_id, created_at
```

## Estimated Cost
- **Startup:** $0 (all free tiers) + $5/yr Chrome Web Store developer fee
- **Monthly (< 5K users):** $0 (Supabase free tier, Vercel free tier)
- **Monthly (5K-20K users):** $25-45 (Supabase Pro: $25/mo, Vercel Pro: $20/mo)
- **Max Investment:** $300 total (domain + Chrome store fee + first months of scaling)

## Rationale
React + Vite is the right choice because:
1. The Chrome extension popup uses React — sharing the same framework/styling between web app and extension reduces code duplication
2. No SSR needed — the dashboard is a private SPA, public Drop pages don't need immediate SEO (can add prerendering later)
3. TanStack Query handles the data-heavy nature of the app (fetching Drops, links, follows) with caching, pagination, and optimistic updates
4. Supabase provides auth, database, storage, and edge functions in one platform — reduces integration complexity
5. TailwindCSS v4 enables consistent styling between the web app and extension popup
