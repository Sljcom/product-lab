# GatherUp — Tech Stack

> Phase 4: Design & Feature Planning (2026-02-17)

---

## Platform Decision: Next.js (App Router)

**Why Next.js over plain React?**

GatherUp needs SSR/SEO for two critical reasons:
1. **Event pages (`/e/[slug]`)** must have Open Graph meta tags for rich link previews when shared via iMessage, WhatsApp, Slack, and social media. These tags must be server-rendered — client-side rendered pages show blank previews.
2. **Landing page and public routes** need SEO for organic growth ("best Evite alternative", "potluck organizer").

The dashboard (host-only, behind auth) uses client components where needed for interactivity.

---

## Core Stack

| Technology | Purpose | Why This Choice |
|-----------|---------|-----------------|
| **Next.js 15** (App Router) | Framework | SSR for event pages + SEO, Server Components for performance, Server Actions for data mutations |
| **TypeScript** (strict mode) | Language | Type safety, no `any`, mandatory per project rules |
| **TailwindCSS** | Styling | Utility-first, rapid prototyping, consistent design, per project rules |
| **clsx** | Class management | Conditional classes for interactive states |
| **Supabase** | Backend-as-a-Service | Auth, PostgreSQL database, Realtime subscriptions, file storage (photos), free tier |
| **Supabase Auth** | Authentication | Google OAuth + email/password, session management, RLS policies |
| **Zod** | Validation | Runtime validation at all boundaries (API inputs, forms, server actions) |
| **Vercel** | Hosting | Optimized for Next.js, free tier (100GB bandwidth, 100K invocations), edge network |

---

## Additional Libraries

| Library | Purpose | Why |
|---------|---------|-----|
| **@supabase/supabase-js** | Supabase client | Database queries, auth, realtime |
| **@supabase/ssr** | Supabase SSR helpers | Server-side auth in Next.js App Router |
| **date-fns** | Date formatting | Lightweight, tree-shakeable, no Moment.js |
| **react-hot-toast** | Toast notifications | Lightweight, accessible toast messages |
| **nanoid** | ID generation | Short, URL-safe IDs for event slugs (e.g., `abc12xyz`) |
| **resend** | Email | Event updates, RSVP confirmations, reminders (3K free/month) |

---

## Database: Supabase PostgreSQL

### Why Supabase
- Free tier: 500MB database, 50K MAU, 1GB file storage, Realtime included
- PostgreSQL = robust, relational, well-suited for event/guest/RSVP relationships
- Row Level Security (RLS) for data access control
- Realtime subscriptions for live RSVP updates
- Built-in Auth with OAuth providers
- File storage for event photos (Should Have feature)

### Key Tables

```sql
-- Hosts (linked to Supabase Auth users)
profiles (
  id uuid PK references auth.users,
  name text,
  email text,
  avatar_url text nullable,
  created_at timestamptz
)

-- Events
events (
  id uuid PK,
  host_id uuid FK → profiles.id,
  slug text unique,          -- short URL-safe ID for /e/[slug]
  title text,
  description text nullable,
  date_time timestamptz,
  location text nullable,
  theme text,                -- theme identifier
  is_recurring boolean default false,
  recurrence_rule text nullable, -- "weekly", "biweekly", "monthly"
  dietary_enabled boolean default true,
  status text,               -- "upcoming", "past", "cancelled"
  created_at timestamptz,
  updated_at timestamptz
)

-- RSVPs
rsvps (
  id uuid PK,
  event_id uuid FK → events.id,
  guest_name text,
  guest_email text nullable,
  status text,               -- "going", "not_going", "maybe"
  plus_one boolean default false,
  plus_one_name text nullable,
  dietary_prefs text[],      -- array: ["vegetarian", "gluten_free"]
  dietary_other text nullable,
  created_at timestamptz,
  updated_at timestamptz
)

-- Potluck Items
potluck_items (
  id uuid PK,
  event_id uuid FK → events.id,
  item_name text,
  claimed_by text nullable,  -- guest name who claimed it
  claimed_at timestamptz nullable,
  created_at timestamptz
)

-- Event Updates (host text blasts)
event_updates (
  id uuid PK,
  event_id uuid FK → events.id,
  message text,
  created_at timestamptz
)
```

### Row Level Security (RLS) Policies

- **Events:** Anyone can SELECT (public pages). Only host (host_id = auth.uid()) can INSERT/UPDATE/DELETE.
- **RSVPs:** Anyone can INSERT (guest RSVP) and SELECT. Only original guest or host can UPDATE. Only host can DELETE.
- **Potluck Items:** Anyone can SELECT. Anyone can UPDATE claimed_by (claim). Only host can INSERT/DELETE.
- **Profiles:** User can SELECT/UPDATE own profile only.
- **Event Updates:** Anyone can SELECT. Only host can INSERT.

---

## Authentication Architecture

```
Host Flow:
  1. Sign up via Google OAuth or email/password (Supabase Auth)
  2. Session stored as httpOnly cookie via @supabase/ssr
  3. Middleware checks auth for /dashboard/* routes
  4. Server Components access session server-side

Guest Flow:
  1. No auth required
  2. Guest name stored in localStorage for return visits
  3. RSVP linked to guest_name + event_id (no account)
  4. Optional: guest provides email for update notifications
```

---

## Server vs Client Components

| Route / Component | Type | Why |
|------------------|------|-----|
| `/` (Landing) | Server | SEO, static content |
| `/e/[slug]` (Event page) | Server | OG meta tags, SEO, initial data fetch |
| RSVP form | Client | Interactive form, state management |
| Potluck claim buttons | Client | Real-time interaction |
| `/dashboard` | Server (layout) + Client (list) | Auth check server-side, interactive client |
| `/dashboard/new` | Client | Multi-section form with state |
| `/dashboard/events/[id]` | Server (data) + Client (interactive) | Initial load server, live updates client |
| Cookie consent banner | Client | localStorage, user interaction |

---

## Realtime Features (Supabase Realtime)

1. **Live RSVP counts** — event page updates when new RSVPs arrive
2. **Live potluck claims** — items show claimed in real-time (prevents double claims)
3. **Host dashboard** — live RSVP feed as guests respond

---

## SEO: Event Page Meta Tags

```tsx
// Dynamic OG tags for /e/[slug] — server-rendered
export async function generateMetadata({ params }): Promise<Metadata> {
  const event = await getEvent(slug);
  return {
    title: `${event.title} — GatherUp`,
    description: `${event.host_name} invites you! ${formatDate(event.date_time)} at ${event.location}`,
    openGraph: {
      title: event.title,
      description: `RSVP now — ${formatDate(event.date_time)}`,
      type: 'website',
    },
  };
}
```

---

## Environment Variables

```env
# .env.local (NEVER committed)
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...        # server-only
RESEND_API_KEY=re_xxx                    # server-only
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Estimated Infrastructure Cost

| Service | Free Tier | Paid Trigger | Monthly Cost |
|---------|-----------|-------------|-------------|
| Vercel | 100GB BW, 100K invocations | ~100K visits/mo | $20/mo |
| Supabase | 500MB DB, 50K MAU, 1GB storage | ~50K users | $25/mo |
| Resend | 3,000 emails/mo | ~3K emails/mo | $20/mo |
| Domain | N/A | Day 1 | $1/mo ($12/yr) |
| **Total at launch** | | | **~$1/mo** |
| **Total at 10K users** | | | **~$66/mo** |
