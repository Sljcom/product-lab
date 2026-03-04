# Tech Stack: SprintFit MVP

## Platform Decision: Next.js (App Router + TypeScript)

### Why Next.js over React (Vite)?
SprintFit needs SSR/SEO for:
- **Challenge preview pages** — when someone shares a challenge link, the preview must render with Open Graph meta tags for social media cards (title, description, participant count). This requires server-side rendering.
- **Public challenge discovery** — the "Discover" page showing trending challenges should be SEO-indexable so people can find challenges via Google.
- **Landing page** — the marketing/home page needs SEO for organic traffic.
- **Privacy policy** — static, SEO-friendly page.

The app portions (dashboard, logging, profile) are client-side interactive, but the public-facing pages need SSR. Next.js App Router handles both seamlessly.

---

## Full Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | Next.js 15 (App Router) | SSR for public pages, client components for interactive features, API routes for backend |
| **Language** | TypeScript (strict mode) | Type safety, no `any`, Zod for runtime validation |
| **Styling** | TailwindCSS 4 + clsx | Utility-first, responsive design, `clsx` for conditional classes |
| **Auth** | Supabase Auth | Email/password + Google OAuth, session management, RLS integration |
| **Database** | Supabase (PostgreSQL) | Free tier (500MB), Row Level Security, real-time subscriptions for leaderboards |
| **Storage** | Supabase Storage | Free tier (1GB), used for avatar uploads and check-in photos |
| **State (Client)** | React useState + Zustand | useState for local, Zustand for cross-component state (user session, active challenges) |
| **Server State** | TanStack Query (React Query) | Cache management for API data, optimistic updates for logging activity |
| **Email** | Resend | Free tier (3,000/mo), transactional emails (welcome, invitations, digests) |
| **Hosting** | Vercel | Free tier for Next.js, edge functions, automatic SSL, preview deployments |
| **CDN** | Vercel Edge Network | Built-in with Vercel hosting |
| **Domain** | Cloudflare Registrar | Cheap domains, DNS management |
| **Validation** | Zod | Runtime validation at API boundaries (form inputs, API requests) |
| **Icons** | Lucide React | Consistent, lightweight icon set |
| **Date Handling** | date-fns | Lightweight date formatting and manipulation |
| **Analytics** | Plausible (self-hosted) or none | Privacy-friendly, GDPR-compliant, loaded only after cookie consent. Can skip for MVP. |

---

## Key Architectural Decisions

### 1. Server Components vs. Client Components
- **Server Components (default):** Challenge preview pages, discover/browse, privacy policy, landing page, layout shells
- **Client Components (`"use client"`):** Dashboard, activity logging, leaderboard interactions, reactions, profile editing, challenge creation wizard, notification preferences
- **Rule:** Start server, add `"use client"` only when the component needs interactivity (hooks, event handlers, browser APIs)

### 2. API Design: Server Actions + API Routes
- **Server Actions:** Used for mutations (create challenge, log activity, update profile, join challenge, add reaction)
- **API Routes (Route Handlers):** Used for complex queries, webhook handlers (Stripe, Resend), and any endpoint that external services call
- **No separate backend:** Next.js API routes + Supabase handle everything. No Express/Fastify server needed.

### 3. Database: Supabase PostgreSQL
- **Row Level Security (RLS):** All tables have RLS policies. Users can only read/write their own data unless the resource is public.
- **Real-time subscriptions:** Leaderboard updates use Supabase Realtime for live position changes.
- **Edge Functions:** Used for scheduled tasks (challenge completion, email digests) if needed. Otherwise, Vercel cron.

### 4. Authentication Flow
- Supabase Auth handles sign-up, login, OAuth, and session tokens.
- Auth state is managed via Supabase's `onAuthStateChange` listener in a client-side context provider.
- Server-side auth is checked via Supabase's `createServerClient` in Server Components and Server Actions.
- Middleware protects authenticated routes (dashboard, profile, challenge management).

### 5. Image Uploads
- Check-in photos and avatars uploaded to Supabase Storage.
- Client-side image compression before upload (max 1MB, resize to 1200px width).
- Signed URLs for private images, public URLs for avatars.

### 6. Notifications Strategy (MVP)
- **In-app:** Stored in a `notifications` table, fetched on app load. Bell icon with unread count.
- **Email:** Sent via Resend for key events (challenge invitation, challenge completion). Deferred to background via Vercel cron or Supabase Edge Functions.
- **Push notifications:** Not in MVP (requires service worker + push API). Future enhancement.

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "forceConsistentCasingInFileNames": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

- **No `any`** — every type is explicitly defined
- **Zod schemas** at all API boundaries for runtime validation
- **Supabase generated types** via `supabase gen types typescript` for database type safety

---

## Environment Variables

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=         # Server-only — never exposed to client

# Resend (Email)
RESEND_API_KEY=                    # Server-only

# App
NEXT_PUBLIC_APP_URL=               # Base URL for share links

# Analytics (optional, after consent)
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=      # Only if analytics enabled
```

---

## Performance Targets

| Metric | Target | How |
|--------|--------|-----|
| **LCP** | < 2.5s | Server-rendered challenge pages, optimized images |
| **FID** | < 100ms | Minimal client-side JS, code splitting |
| **CLS** | < 0.1 | Reserved image dimensions, stable layouts |
| **Bundle Size** | < 150KB initial JS | Tree shaking, dynamic imports for heavy components |
| **API Response** | < 200ms | Supabase edge, indexed queries, connection pooling |

---

## Cost at Scale (Revisited)

All services start at free tier:

| Users | Supabase | Vercel | Resend | Total/mo |
|-------|----------|--------|--------|----------|
| 0-1,000 | $0 | $0 | $0 | **$0** |
| 1,000-10,000 | $25 | $20 | $20 | **$65** |
| 10,000-50,000 | $50 | $40 | $50 | **$140** |
| 50,000-100,000 | $75 | $50 | $80 | **$205** |
