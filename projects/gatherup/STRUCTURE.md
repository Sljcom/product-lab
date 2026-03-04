# GatherUp — Project Structure

> Phase 4: Design & Feature Planning (2026-02-17)

---

## Directory Layout

```
projects/gatherup/app/
├── .env.local                  # Environment variables (NEVER committed)
├── .env.example                # Template with placeholder values (committed)
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── middleware.ts                # Auth middleware for /dashboard/* routes
│
├── public/
│   ├── favicon.ico
│   └── og-default.png          # Default Open Graph image
│
└── src/
    ├── app/
    │   ├── layout.tsx           # Root layout (fonts, metadata, cookie consent)
    │   ├── page.tsx             # Landing page (/)
    │   ├── globals.css          # Tailwind imports + custom styles
    │   ├── not-found.tsx        # 404 page
    │   ├── error.tsx            # Error boundary
    │   │
    │   ├── (auth)/              # Auth route group (no URL prefix)
    │   │   ├── login/
    │   │   │   └── page.tsx     # Login / Sign Up page
    │   │   └── auth/
    │   │       └── callback/
    │   │           └── route.ts # Supabase OAuth callback handler
    │   │
    │   ├── e/                   # Public event pages (THE viral page)
    │   │   └── [slug]/
    │   │       ├── page.tsx     # Event page (server-rendered with OG tags)
    │   │       ├── EventDetails.tsx    # Event info display
    │   │       ├── RsvpSection.tsx     # RSVP form + guest list (client)
    │   │       ├── RsvpForm.tsx        # RSVP modal form (client)
    │   │       ├── PotluckList.tsx     # Potluck items with claim buttons (client)
    │   │       ├── GuestList.tsx       # List of RSVPs with status
    │   │       └── DietarySummary.tsx  # Aggregated dietary info (host view)
    │   │
    │   ├── dashboard/           # Host-only, auth-protected
    │   │   ├── layout.tsx       # Dashboard layout (sidebar/nav)
    │   │   ├── page.tsx         # Dashboard home (event list)
    │   │   ├── EventCard.tsx    # Event summary card
    │   │   │
    │   │   ├── new/
    │   │   │   ├── page.tsx     # Create event page
    │   │   │   └── EventForm.tsx # Event creation form (client)
    │   │   │
    │   │   ├── events/
    │   │   │   └── [id]/
    │   │   │       ├── page.tsx          # Event management detail
    │   │   │       ├── RsvpDashboard.tsx  # RSVP overview + dietary summary
    │   │   │       ├── PotluckManager.tsx # Potluck item management
    │   │   │       ├── EventUpdater.tsx   # Send updates form
    │   │   │       └── ShareButton.tsx    # Copy link + share options
    │   │   │
    │   │   └── settings/
    │   │       ├── page.tsx              # Account settings
    │   │       ├── ProfileForm.tsx       # Edit name, email
    │   │       ├── DataExport.tsx        # Export data button
    │   │       ├── DeleteAccount.tsx     # Delete account with confirmation
    │   │       └── CookieSettings.tsx    # Manage cookie preferences
    │   │
    │   ├── privacy/
    │   │   └── page.tsx         # Privacy policy (server-rendered)
    │   │
    │   ├── terms/
    │   │   └── page.tsx         # Terms of service (server-rendered)
    │   │
    │   └── api/
    │       └── webhooks/
    │           └── route.ts     # Future: Stripe webhooks, email webhooks
    │
    ├── components/              # Shared, reusable components
    │   ├── ui/
    │   │   ├── Button.tsx
    │   │   ├── Input.tsx
    │   │   ├── Textarea.tsx
    │   │   ├── Select.tsx
    │   │   ├── Checkbox.tsx
    │   │   ├── Card.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Badge.tsx
    │   │   └── Spinner.tsx
    │   ├── layout/
    │   │   ├── Header.tsx       # Public header (landing, event pages)
    │   │   ├── DashboardNav.tsx # Dashboard navigation
    │   │   └── Footer.tsx       # Footer with links
    │   ├── CookieConsent.tsx    # GDPR cookie consent banner
    │   └── ThemePreview.tsx     # Event theme preview card
    │
    ├── lib/
    │   ├── supabase/
    │   │   ├── client.ts        # Browser Supabase client
    │   │   ├── server.ts        # Server Supabase client (cookies)
    │   │   └── admin.ts         # Service role client (for account deletion)
    │   ├── consent.ts           # Cookie consent state management
    │   ├── constants.ts         # App-wide constants (dietary options, themes)
    │   ├── utils.ts             # Shared utility functions
    │   └── email.ts             # Resend email helpers
    │
    ├── actions/                 # Server Actions
    │   ├── events.ts            # createEvent, updateEvent, deleteEvent
    │   ├── rsvps.ts             # createRsvp, updateRsvp
    │   ├── potluck.ts           # addItem, claimItem, unclaimItem
    │   ├── updates.ts           # sendEventUpdate
    │   └── account.ts           # deleteAccount, exportData
    │
    ├── hooks/                   # Shared custom hooks
    │   ├── useRealtime.ts       # Supabase Realtime subscription hook
    │   └── useConsent.ts        # Cookie consent hook
    │
    ├── types/
    │   ├── database.ts          # Supabase generated types
    │   ├── events.ts            # Event-related types
    │   └── rsvps.ts             # RSVP-related types
    │
    └── validators/              # Zod schemas
        ├── events.ts            # Event creation/update validation
        ├── rsvps.ts             # RSVP validation
        └── potluck.ts           # Potluck item validation
```

---

## Key Architectural Decisions

### 1. Co-located Components
Components belonging to a specific route live in that route's folder (e.g., `RsvpForm.tsx` in `e/[slug]/`). Shared components live in `components/`.

### 2. Server Actions Over API Routes
All data mutations use Server Actions (`actions/`) instead of API routes:
- Built-in CSRF protection
- Type-safe with TypeScript
- Simpler than REST endpoints
- Works with form validation and progressive enhancement

### 3. Supabase SSR Pattern
Three Supabase clients for different contexts:
- `lib/supabase/client.ts` — browser client (realtime, client-side queries)
- `lib/supabase/server.ts` — server client with cookies (Server Components, Server Actions)
- `lib/supabase/admin.ts` — service role client (admin operations like account deletion)

### 4. Zod Validation at Boundaries
Every Server Action validates input with Zod schemas from `validators/`. Frontend forms also validate client-side for UX, but server-side validation is the source of truth.

### 5. Event Slug for URLs
Events use short nanoid slugs instead of UUIDs for clean, shareable URLs: `/e/abc12xyz` instead of `/e/550e8400-e29b-...`.

### 6. Guest Identity Without Auth
Guests identified by `guest_name + event_id`. Name stored in `localStorage` for return visits.

---

## Theme System

Event themes are CSS-driven, stored as a theme identifier in `events.theme`:

```ts
export const EVENT_THEMES = {
  birthday: { bg: 'from-pink-400 to-purple-500', emoji: '🎂' },
  dinner: { bg: 'from-amber-400 to-orange-500', emoji: '🍽️' },
  gamenight: { bg: 'from-blue-400 to-indigo-500', emoji: '🎲' },
  holiday: { bg: 'from-red-400 to-green-500', emoji: '🎄' },
  potluck: { bg: 'from-green-400 to-teal-500', emoji: '🥘' },
  bbq: { bg: 'from-orange-400 to-red-500', emoji: '🔥' },
  babyshower: { bg: 'from-sky-300 to-pink-300', emoji: '👶' },
  casual: { bg: 'from-slate-400 to-gray-500', emoji: '✨' },
} as const;
```

---

## File Count Estimate

| Category | Files | Notes |
|----------|-------|-------|
| Pages/routes | ~12 | Landing, login, event, dashboard, settings, privacy, terms |
| Co-located components | ~15 | Event page, dashboard, forms |
| Shared components | ~12 | UI primitives + layout |
| Library/utilities | ~8 | Supabase clients, consent, constants, utils, email |
| Server Actions | ~5 | events, rsvps, potluck, updates, account |
| Hooks | ~2 | useRealtime, useConsent |
| Types | ~3 | database, events, rsvps |
| Validators | ~3 | events, rsvps, potluck |
| Config files | ~6 | next.config, tsconfig, tailwind, postcss, .env, middleware |
| **Total** | **~66 files** | Manageable MVP scope |
