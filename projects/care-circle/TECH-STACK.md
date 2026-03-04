# Tech Stack: CareCircle

## Platform
- **Type:** Web (no SSR) — SPA with client-side routing. Not a content/SEO site; it's a logged-in app. Landing page is the only public-facing page.
- **Skills File:** `skills/react.md`

## Frontend
- **Framework:** React 19 + Vite 6
- **Styling:** TailwindCSS 4 + clsx for complex classNames
- **State Management:**
  - `useState` for local component state
  - Zustand for global UI state (modals, active circle, auth state)
  - TanStack Query v5 for server state (data fetching, caching, optimistic updates)
- **Router:** React Router v7 (SPA mode)
- **TypeScript:** strict: true, no `any`, no `unknown`
- **Icons:** lucide-react
- **Animations:** framer-motion for page transitions, modal/sheet animations, and feed item entry
- **Fonts:** @fontsource-variable/plus-jakarta-sans, @fontsource-variable/inter
- **Date/Time:** date-fns (lightweight, tree-shakeable)
- **Forms:** React Hook Form + Zod for validation

## Backend
- **Database:** Supabase (PostgreSQL) — free tier for MVP
  - Tables: profiles, circles, circle_members, medications, medication_logs, appointments, tasks, notes, note_reactions
  - Row Level Security (RLS) policies: members can only access their own circles' data
  - Realtime subscriptions: activity feed, medication logs (live updates when family members log actions)
- **Auth:** Supabase Auth (email/password + Google OAuth)
- **Storage:** Supabase Storage — for profile photos, care recipient photos, note photo attachments
- **Notifications:** Web Push API for push notifications + Resend for email digests (free tier: 100 emails/day)
- **Edge Functions:** Supabase Edge Functions for: invite link generation, daily summary email trigger, notification dispatch

## Infrastructure
- **Hosting:** Vercel (free tier — SPA deployment)
- **CDN:** Vercel Edge Network
- **Domain:** ~$12/year (Namecheap or Cloudflare Registrar)
- **Monitoring:** Vercel Analytics (free tier)

## Estimated Cost
- **Startup:** ~$12 (domain registration)
- **Monthly (0-1K users):** $0 (all free tiers)
- **Monthly (1K-10K users):** $25-70 (Supabase Pro + Resend growth)
- **Max Investment:** $100 (domain + initial Supabase Pro month if needed early)

## Key Technical Decisions

### Why React + Vite (not Next.js)?
- CareCircle is a logged-in SPA — no SEO requirements for the app itself
- Landing page is simple enough for client-side rendering
- Vite is faster to develop with (HMR, build times) than Next.js for SPAs
- No SSR complexity needed — all data is fetched client-side from Supabase
- If SEO becomes important later (blog, marketing pages), can add a separate Next.js marketing site

### Why Supabase?
- Built-in auth (email + OAuth), PostgreSQL database, realtime subscriptions, storage, and edge functions — all in one service
- Realtime is critical for CareCircle — when someone logs a medication, other family members should see it instantly
- Row Level Security (RLS) provides strong data isolation per circle
- Free tier is generous: 500MB database, 1GB storage, 50K monthly active users
- Supabase CLI enables full local development (`supabase start`)

### Why TanStack Query?
- CareCircle is heavily data-driven — lists of medications, notes, appointments, tasks, feed items
- TanStack Query handles caching, background refetch, optimistic updates, and loading states
- Pairs naturally with Supabase client — each query function wraps a Supabase RPC or table query
- Optimistic updates are important for UX: tapping "Given" should feel instant, not wait for server response

### Why Zustand (not Context)?
- Auth state, active circle selection, and UI state (modals, active tab) need to be globally accessible
- Zustand is simpler than Context for cross-component state without prop drilling
- Lightweight (< 2KB) and no provider wrapper needed

## Rationale
CareCircle needs: real-time collaboration (Supabase Realtime), authentication (Supabase Auth), file storage (Supabase Storage), and a fast, responsive UI (React + Vite). The entire backend is Supabase — no custom server needed, which keeps infrastructure costs near zero and development velocity high. Following `skills/react.md` for component conventions and `skills/security.md` for security patterns.
