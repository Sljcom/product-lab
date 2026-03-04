# HobbyHub — Technology Stack

> Phase 4 Design | 2026-02-15

---

## Platform Decision: Next.js (App Router)

**Why Next.js and not plain React (Vite)?**

HobbyHub requires SSR and SEO because:
1. **Group pages must be indexed by Google** — "pickleball group austin" should find our group page. This is a core differentiator vs. Heylo and Discord.
2. **Social sharing** — when someone shares a group link on iMessage or Facebook, the Open Graph preview must show the group name, description, and member count. This requires server-rendered metadata.
3. **API routes** — we need server endpoints for auth callbacks, RSVP processing, and data mutations.
4. **Performance** — server components reduce client JavaScript bundle size, important for Margaret-type users on older phones.

Per CLAUDE.md rules: "Websites NEEDING SSR/SEO → Next.js (App Router + TypeScript)"

---

## Stack Overview

| Layer | Technology | Reason |
|-------|-----------|--------|
| **Framework** | Next.js 15 (App Router) | SSR/SEO for public group pages, API routes, server components |
| **Language** | TypeScript (strict mode) | Type safety, per CLAUDE.md rules |
| **Styling** | TailwindCSS + clsx | Per CLAUDE.md rules, utility-first, responsive |
| **Database** | Supabase (PostgreSQL) | Free tier, real-time capable, built-in auth, Row Level Security |
| **Auth** | Supabase Auth | Google OAuth + email/password, session management, free tier |
| **Hosting** | Vercel | Free tier, optimized for Next.js, edge functions, auto-HTTPS |
| **Email** | Resend | Transactional emails (RSVP reminders, welcome emails), 3K free/month |
| **Validation** | Zod | Runtime validation at API boundaries, per security best practices |
| **State (client)** | React server components + useState | Minimal client state needed — most data is server-fetched |
| **CDN / Images** | Vercel Image Optimization | Built into Next.js, handles responsive images and WebP conversion |
| **Payments (future)** | Stripe | For dues collection (Should Have feature) — not in MVP |

---

## Key Technology Decisions

### 1. Supabase (Database + Auth + Real-time)

**Why Supabase over other options:**
- **Free tier is generous:** 500MB database, 2GB bandwidth, 50K monthly active users, unlimited API requests
- **PostgreSQL:** Full relational database — perfect for group → event → RSVP → member relationships
- **Built-in Auth:** Google OAuth, email/password, magic links. No need for separate auth service.
- **Row Level Security (RLS):** Database-level access control — organizer can only edit their own groups, members can only RSVP for groups they belong to
- **Real-time subscriptions:** For future group chat (Should Have) — Supabase Realtime is built-in
- **JavaScript SDK:** `@supabase/supabase-js` with TypeScript types generated from schema

**Trade-offs:**
- Vendor lock-in (mitigated by PostgreSQL being standard — can migrate to any Postgres host)
- Free tier has limits at scale (upgrade to Pro $25/mo at ~10K users)

### 2. Supabase Auth (not NextAuth.js or Clerk)

**Why:**
- Already using Supabase for database — single service for auth + data reduces complexity
- Built-in RLS integration — auth user ID flows directly into database policies
- Google OAuth and email/password support out of the box
- Free tier covers our needs (50K MAU)
- Server-side session validation via `@supabase/ssr`

**How sessions work:**
- Supabase Auth uses JWT tokens stored in httpOnly cookies (via `@supabase/ssr`)
- Server components can access the session without client-side JavaScript
- Middleware validates session on protected routes

### 3. Server Components by Default

**Strategy:** Default to server components. Only use `"use client"` for interactive elements.

| Server Components (default) | Client Components ("use client") |
|-----------------------------|--------------------------------|
| Group page (data fetching + SSR) | RSVP buttons (onClick handlers) |
| Event detail page | Group creation wizard (form state) |
| Browse/search page | Search bar (onChange) |
| Member list | Auth form (form submission) |
| Dashboard (data) | Cookie consent banner |
| Navigation | Mobile menu toggle |

### 4. TailwindCSS + clsx

- **TailwindCSS** for all styling — utility-first, responsive, consistent
- **clsx** for conditional class names (RSVP button states, active nav items, etc.)
- **Mobile-first** responsive design — `sm:`, `md:`, `lg:` breakpoints
- No CSS-in-JS, no CSS modules — TailwindCSS only

### 5. Zod for Validation

- All API route inputs validated with Zod schemas
- Form data validated client-side (for UX) AND server-side (for security)
- Shared types generated from Zod schemas where possible

### 6. Resend for Email

**Why Resend:**
- 3,000 emails/month free tier — enough for MVP
- Simple REST API and React email templates
- Good deliverability
- Used for: RSVP reminders, welcome emails, password reset

**Email types in MVP:**
- Welcome email (account creation)
- Password reset
- RSVP confirmation
- Event reminder (2 days before)
- Event reminder (day-of)
- New member joined (to organizer)

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "incremental": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

**Rules (per CLAUDE.md):**
- `strict: true` — always
- Never use `any` — define proper interfaces
- Never use `unknown` unless doing proper type narrowing immediately
- Zod for runtime validation at API boundaries

---

## Hosting & Deployment

### Vercel (Free Tier)

- **Automatic deploys** from GitHub main branch
- **Preview deploys** for pull requests
- **Edge functions** for middleware (auth checks)
- **Image optimization** built-in
- **Analytics** — basic (Vercel Analytics free tier)
- **HTTPS** — automatic
- **Custom domain** — supported on free tier

### Environment Variables

```env
# Server-only (safe)
SUPABASE_SERVICE_ROLE_KEY=...
RESEND_API_KEY=...

# Client-exposed (prefixed)
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_APP_URL=https://hobbyhub.com
```

---

## Security Implementation

### Per skills/security.md requirements:

| Requirement | Implementation |
|-------------|---------------|
| Input validation | Zod schemas on all API routes |
| Auth | Supabase Auth (Google OAuth + email/password) |
| Session management | httpOnly cookies via `@supabase/ssr` |
| CORS | Next.js config — restrict to own domain |
| CSRF | Next.js Server Actions (built-in protection) |
| Rate limiting | Vercel edge middleware + IP-based limiting |
| XSS prevention | React auto-escaping, no dangerouslySetInnerHTML |
| SQL injection | Supabase SDK (parameterized queries) + RLS |
| HTTPS | Vercel (automatic) |
| Secrets | Environment variables, server-only |
| Security headers | next.config.js (X-Content-Type-Options, X-Frame-Options, etc.) |
| GDPR cookie consent | CookieConsent component, localStorage consent state |
| Privacy policy | `/privacy` page |
| Account deletion | DELETE /api/account — removes all user data |
| Data export | GET /api/account/export — JSON download |

### Row Level Security (RLS) Policies

| Table | Policy | Logic |
|-------|--------|-------|
| groups | SELECT | Anyone (public groups) or members (private groups) |
| groups | INSERT | Authenticated users |
| groups | UPDATE | Group organizer only |
| groups | DELETE | Group organizer only |
| events | SELECT | Anyone (public group) or group members |
| events | INSERT | Group organizer or co-organizer |
| events | UPDATE | Group organizer or co-organizer |
| events | DELETE | Group organizer or co-organizer |
| rsvps | SELECT | Group members |
| rsvps | INSERT | Group members (for themselves only) |
| rsvps | UPDATE | Own RSVPs only |
| members | SELECT | Group members |
| members | INSERT | Via join logic (authenticated users) |
| members | DELETE | Self (leave) or organizer (remove) |
| profiles | SELECT | Anyone (public profile) |
| profiles | UPDATE | Own profile only |
| profiles | DELETE | Own profile only |

---

## Cost at Scale

| Users | Supabase | Vercel | Resend | Domain | Total |
|-------|----------|--------|--------|--------|-------|
| 0-1,000 | Free | Free | Free | $12/yr | ~$1/mo |
| 1,000-10,000 | Free to $25/mo | Free | $20/mo | $12/yr | ~$46/mo |
| 10,000-50,000 | $25/mo | $20/mo | $20/mo | $12/yr | ~$66/mo |
| 50,000-100,000 | $75/mo | $40/mo | $50/mo | $12/yr | ~$166/mo |

Infrastructure is effectively free through launch and early growth. Revenue from Premium subscriptions covers costs well before they become significant.
