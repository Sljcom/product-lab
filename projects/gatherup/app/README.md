# GatherUp

The simplest way to plan group events. Create an event, share a link, collect RSVPs with dietary preferences, coordinate who's bringing what, and send updates. All in one place.

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 4
- **Database:** Supabase (PostgreSQL + Auth + Realtime)
- **Validation:** Zod 4
- **Notifications:** react-hot-toast

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the schema file:
   ```
   supabase/schema.sql
   ```
   This creates all tables, indexes, RLS policies, and the auto-profile trigger.

3. In **Authentication > Providers**, enable:
   - Email/Password
   - Google OAuth (optional — configure with Google Cloud credentials)

### 3. Configure Environment Variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Your Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` — Your Supabase service role key (for admin operations like account deletion)
- `NEXT_PUBLIC_APP_URL` — Your app URL (http://localhost:3000 for local dev)

### 4. Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/             # Login, OAuth callback
│   ├── dashboard/          # Host dashboard (protected)
│   │   ├── events/[id]/    # Event management
│   │   ├── new/            # Create event
│   │   └── settings/       # Account settings
│   ├── e/[slug]/           # Public event page (the viral page)
│   ├── privacy/            # Privacy policy
│   └── terms/              # Terms of service
├── actions/                # Server Actions (events, rsvps, potluck, updates, account)
├── components/             # Shared UI components
├── hooks/                  # Custom hooks (useRealtime, useConsent)
├── lib/                    # Supabase clients, utilities, constants
├── types/                  # TypeScript types (database, events, rsvps)
└── validators/             # Zod schemas (events, rsvps, potluck)
```

## Key Features

- **Event Creation** with themed pages (birthday, dinner, game night, etc.)
- **Shareable Links** — guests RSVP without creating an account
- **Dietary Preferences** — built into the RSVP flow
- **Potluck Coordination** — real-time item claiming
- **Event Updates** — host posts announcements visible to all guests
- **GDPR Compliant** — cookie consent, data export, account deletion, privacy policy

## Deployment

Deploy to Vercel:

```bash
npx vercel
```

Set the same environment variables in the Vercel dashboard. Make sure to update `NEXT_PUBLIC_APP_URL` to your production domain.
