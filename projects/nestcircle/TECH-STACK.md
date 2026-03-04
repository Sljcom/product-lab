# Tech Stack: NestCircle

## Platform Decision: Next.js (App Router)

NestCircle needs SSR/SEO because:
- **Landing page** needs to rank in search engines ("best app for book clubs", "simple community platform")
- **Circle pages** should be indexable — when someone shares a circle link, it should show a rich preview (Open Graph)
- **Events** should be indexable — Google can show upcoming events in search results
- **Public content** (guest browsing) benefits from SSR for performance and SEO

## Core Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Framework** | Next.js 15 (App Router) | SSR/SSG for SEO, API routes, server components |
| **Language** | TypeScript (strict mode) | Type safety, better DX, fewer bugs |
| **Styling** | TailwindCSS 4 + clsx | Utility-first, rapid development, consistent design |
| **Database** | Supabase (PostgreSQL) | Free tier (500MB DB, 50K auth users), real-time subscriptions, Row Level Security |
| **Auth** | Supabase Auth | Email/password + Google OAuth, free tier generous, built-in with DB |
| **File Storage** | Supabase Storage | Image uploads for avatars, circle covers, post images. Free 1GB. |
| **Email** | Resend | Transactional emails (notifications, reminders). 3K/mo free. |
| **Hosting** | Vercel | Zero-config Next.js deployment, edge functions, free tier |
| **CDN** | Vercel Edge Network | Automatic, included with Vercel hosting |
| **Domain** | Cloudflare Registrar | Cheap domains, free DNS, DDoS protection |
| **Validation** | Zod | Runtime validation at API boundaries (form data, API inputs) |
| **State (client)** | React useState + Zustand | useState for local, Zustand for cross-component (auth state, circle context) |
| **Data Fetching** | TanStack Query v5 | Server state management, caching, optimistic updates |
| **Date/Time** | date-fns | Lightweight date manipulation (event dates, relative timestamps) |
| **Markdown** | react-markdown + remark-gfm | Render markdown in discussion posts |
| **Icons** | Lucide React | Clean, consistent icon set |
| **Slug Generation** | slugify | URL-friendly circle names |

## Why NOT These Alternatives

| Alternative | Why Not |
|-------------|---------|
| **Plain React (Vite)** | Needs SSR for SEO — circle pages, landing page, events must be indexable |
| **Flutter** | Not a mobile app — web-first PWA, Next.js is better for this |
| **Firebase** | Supabase is more SQL-friendly, better free tier for this use case, PostgreSQL > Firestore for relational data (circles → topics → posts → comments) |
| **Prisma** | Supabase client is sufficient, no need for additional ORM layer. Direct Supabase queries with RLS. |
| **Clerk/NextAuth** | Supabase Auth is already integrated with our DB — using a separate auth provider adds unnecessary complexity |
| **SendGrid/Mailgun** | Resend has a better DX, simpler API, generous free tier |
| **Redux** | Overkill. Zustand is lighter and simpler for our needs. |
| **Chakra/MUI** | TailwindCSS gives more design control for our custom aesthetic |

## Infrastructure Cost at Launch

| Service | Monthly Cost | Notes |
|---------|-------------|-------|
| Supabase | $0 | Free tier: 500MB DB, 50K auth users, 1GB storage |
| Vercel | $0 | Free tier: 100GB bandwidth |
| Resend | $0 | Free tier: 3,000 emails/month |
| Domain | ~$1 | ~$12/year via Cloudflare |
| **Total** | **~$1/mo** | Grows to ~$70/mo at 10K users |

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

- **Never use `any`** — define proper interfaces
- **Zod schemas** at all API boundaries
- **Supabase generated types** for database interactions

## Key Architectural Decisions

1. **Server Components by default** — Only use `"use client"` when interactivity is required (forms, state, event handlers)
2. **Server Actions for mutations** — Create post, RSVP, update settings → Server Actions (not API routes)
3. **API routes for webhooks only** — Supabase webhooks, Stripe webhooks
4. **Row Level Security (RLS)** — All data access controlled at the database level, not middleware
5. **Middleware for auth** — Supabase auth middleware to protect routes (`/onboard`, `/settings/*`, `/c/[slug]/settings`)
6. **Image optimization** — Next.js Image component for all user-uploaded images
7. **PWA support** — next-pwa for installable web app with offline basic shell
