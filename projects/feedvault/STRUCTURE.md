# Project Structure: FeedVault

> Privacy-first personal content hub: RSS + bookmarks + read later

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Directory Overview

```
projects/feedvault/app/
├── src/
│   ├── app/                          # Next.js App Router pages and layouts
│   │   ├── layout.tsx                # Root layout: fonts, providers, metadata
│   │   ├── globals.css               # Tailwind @theme, base styles, font variables
│   │   ├── not-found.tsx             # Custom 404 page with illustration
│   │   ├── error.tsx                 # Custom error boundary with illustration
│   │   │
│   │   ├── (public)/                 # Public pages (SSR/SSG, no auth required)
│   │   │   ├── layout.tsx            # Public layout: marketing header + footer
│   │   │   ├── page.tsx              # Landing page (hero, features, pricing, privacy promise)
│   │   │   ├── pricing/
│   │   │   │   └── page.tsx          # Pricing page with plan comparison
│   │   │   ├── privacy/
│   │   │   │   └── page.tsx          # Privacy policy (plain language, GDPR compliant)
│   │   │   └── terms/
│   │   │       └── page.tsx          # Terms of service
│   │   │
│   │   ├── (auth)/                   # Auth pages (no sidebar, centered layout)
│   │   │   ├── layout.tsx            # Auth layout: centered card, logo
│   │   │   ├── login/
│   │   │   │   └── page.tsx          # Login form (email/password + OAuth)
│   │   │   ├── signup/
│   │   │   │   └── page.tsx          # Signup form (email/password + OAuth)
│   │   │   ├── reset-password/
│   │   │   │   ├── page.tsx          # Request password reset (email input)
│   │   │   │   └── confirm/
│   │   │   │       └── page.tsx      # Set new password (with token)
│   │   │   ├── verify/
│   │   │   │   └── page.tsx          # Email verification callback
│   │   │   └── callback/
│   │   │       └── route.ts          # OAuth callback handler (Supabase Auth)
│   │   │
│   │   ├── (onboarding)/             # Onboarding flow (authenticated, no sidebar)
│   │   │   ├── layout.tsx            # Onboarding layout: progress steps, logo
│   │   │   └── onboarding/
│   │   │       ├── page.tsx          # Step 1: Import (Pocket, OPML, or skip)
│   │   │       ├── feeds/
│   │   │       │   └── page.tsx      # Step 2: Choose feeds from suggestions
│   │   │       └── collections/
│   │   │           └── page.tsx      # Step 3: Create first collection
│   │   │
│   │   ├── (app)/                    # Main authenticated app (sidebar layout)
│   │   │   ├── layout.tsx            # App layout: sidebar + main content area
│   │   │   ├── loading.tsx           # Global app loading skeleton
│   │   │   │
│   │   │   ├── feed/                 # RSS feed view
│   │   │   │   ├── page.tsx          # Feed article list (server component: fetch articles)
│   │   │   │   ├── loading.tsx       # Feed loading skeleton
│   │   │   │   ├── FeedArticleCard.tsx       # Article card in feed list
│   │   │   │   ├── FeedFilterBar.tsx         # Filter by feed/folder, sort, mark all read
│   │   │   │   └── FeedEmptyState.tsx        # Empty state when no feeds added
│   │   │   │
│   │   │   ├── bookmarks/            # Saved bookmarks
│   │   │   │   ├── page.tsx          # Bookmark list
│   │   │   │   ├── loading.tsx       # Bookmark loading skeleton
│   │   │   │   ├── BookmarkCard.tsx           # Bookmark card component
│   │   │   │   ├── SaveBookmarkDialog.tsx     # Modal: paste URL to save bookmark
│   │   │   │   └── BookmarkEmptyState.tsx     # Empty state illustration
│   │   │   │
│   │   │   ├── read-later/           # Read-later queue
│   │   │   │   ├── page.tsx          # Read-later list (articles + bookmarks)
│   │   │   │   ├── loading.tsx       # Read-later loading skeleton
│   │   │   │   ├── ReadLaterCard.tsx          # Unified card (article or bookmark)
│   │   │   │   └── ReadLaterEmptyState.tsx    # Empty state illustration
│   │   │   │
│   │   │   ├── collections/          # Collections management
│   │   │   │   ├── page.tsx          # Collections grid/list
│   │   │   │   ├── loading.tsx       # Collections loading skeleton
│   │   │   │   ├── CollectionCard.tsx         # Collection card (name, count, thumbnail)
│   │   │   │   ├── CreateCollectionDialog.tsx # Modal: create new collection
│   │   │   │   ├── CollectionEmptyState.tsx   # Empty state illustration
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx               # Collection detail (items in collection)
│   │   │   │       └── loading.tsx            # Collection detail loading skeleton
│   │   │   │
│   │   │   ├── article/              # Article reader view
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx      # Article reader (server component: fetch content)
│   │   │   │       └── loading.tsx   # Reader loading skeleton
│   │   │   │
│   │   │   ├── search/               # Search
│   │   │   │   ├── page.tsx          # Search page with input and results
│   │   │   │   ├── SearchInput.tsx            # Search input with debounce
│   │   │   │   ├── SearchResultCard.tsx       # Search result with highlighted snippet
│   │   │   │   └── SearchEmptyState.tsx       # No results illustration
│   │   │   │
│   │   │   └── settings/             # Settings
│   │   │       ├── page.tsx          # Settings main page (redirect to /settings/account)
│   │   │       ├── layout.tsx        # Settings layout: tab navigation
│   │   │       ├── account/
│   │   │       │   └── page.tsx      # Account settings (name, email, password)
│   │   │       ├── subscription/
│   │   │       │   └── page.tsx      # Subscription management (plan, upgrade, Stripe portal)
│   │   │       ├── import-export/
│   │   │       │   └── page.tsx      # Import (Pocket, OPML) + Export (JSON, OPML)
│   │   │       ├── privacy/
│   │   │       │   └── page.tsx      # Privacy settings (cookie prefs, data info)
│   │   │       └── danger/
│   │   │           └── page.tsx      # Danger zone (delete account)
│   │   │
│   │   └── api/                      # API routes
│   │       ├── feeds/
│   │       │   ├── route.ts          # GET: list feeds, POST: add feed
│   │       │   ├── [id]/
│   │       │   │   └── route.ts      # PATCH: update feed, DELETE: remove feed
│   │       │   └── discover/
│   │       │       └── route.ts      # POST: discover feed URL from website URL
│   │       ├── articles/
│   │       │   ├── route.ts          # GET: list articles (with pagination, filters)
│   │       │   └── [id]/
│   │       │       └── route.ts      # PATCH: update article (read, bookmark, progress)
│   │       ├── bookmarks/
│   │       │   ├── route.ts          # GET: list bookmarks, POST: add bookmark
│   │       │   └── [id]/
│   │       │       └── route.ts      # PATCH: update bookmark, DELETE: remove
│   │       ├── collections/
│   │       │   ├── route.ts          # GET: list collections, POST: create
│   │       │   └── [id]/
│   │       │       ├── route.ts      # PATCH: update, DELETE: remove
│   │       │       └── items/
│   │       │           └── route.ts  # POST: add item, DELETE: remove item
│   │       ├── search/
│   │       │   └── route.ts          # GET: search articles + bookmarks
│   │       ├── import/
│   │       │   ├── pocket/
│   │       │   │   └── route.ts      # POST: import Pocket HTML export
│   │       │   └── opml/
│   │       │       └── route.ts      # POST: import OPML file
│   │       ├── export/
│   │       │   ├── data/
│   │       │   │   └── route.ts      # GET: export all user data as JSON
│   │       │   └── opml/
│   │       │       └── route.ts      # GET: export feeds as OPML
│   │       ├── account/
│   │       │   └── route.ts          # DELETE: delete account and all data
│   │       ├── webhooks/
│   │       │   └── stripe/
│   │       │       └── route.ts      # POST: Stripe webhook handler
│   │       └── cron/
│   │           └── fetch-feeds/
│   │               └── route.ts      # GET: cron job to poll RSS feeds
│   │
│   ├── components/                   # Shared, reusable components
│   │   ├── ui/                       # Design system primitives
│   │   │   ├── Button.tsx            # Button variants (primary, secondary, danger, ghost)
│   │   │   ├── Input.tsx             # Text input with label, error state
│   │   │   ├── Textarea.tsx          # Multiline text input
│   │   │   ├── Card.tsx              # Card container with variants
│   │   │   ├── Modal.tsx             # Modal/dialog with overlay
│   │   │   ├── Dropdown.tsx          # Dropdown menu (trigger + items)
│   │   │   ├── Badge.tsx             # Status badge / pill
│   │   │   ├── Skeleton.tsx          # Loading skeleton primitives (line, rect, circle)
│   │   │   ├── Tooltip.tsx           # Tooltip on hover
│   │   │   ├── Toast.tsx             # Toast notification (wraps sonner)
│   │   │   ├── ConfirmDialog.tsx     # Confirmation dialog (delete actions)
│   │   │   ├── FileUpload.tsx        # File upload dropzone (OPML, Pocket import)
│   │   │   └── ProgressBar.tsx       # Progress bar (import progress, reading progress)
│   │   │
│   │   ├── feed/                     # Feed-related shared components
│   │   │   ├── FeedList.tsx          # List of subscribed feeds (sidebar or management)
│   │   │   ├── AddFeedDialog.tsx     # Modal: add feed by URL
│   │   │   └── FeedIcon.tsx          # Feed favicon with fallback
│   │   │
│   │   ├── reader/                   # Article reader components
│   │   │   ├── ArticleReader.tsx     # Main reader component (renders sanitized HTML)
│   │   │   ├── ReadingToolbar.tsx    # Top toolbar (back, source, actions)
│   │   │   ├── ReadingProgress.tsx   # Progress bar at top of viewport
│   │   │   ├── ArticleActions.tsx    # Action buttons (bookmark, read-later, collection, share)
│   │   │   └── MobileReaderBar.tsx   # Bottom action bar for mobile
│   │   │
│   │   ├── layout/                   # App layout components
│   │   │   ├── Sidebar.tsx           # Desktop sidebar (nav links, feed folders, plan badge)
│   │   │   ├── MobileNav.tsx         # Bottom navigation bar (mobile)
│   │   │   ├── Header.tsx            # Top header bar (title, actions)
│   │   │   ├── MarketingHeader.tsx   # Public page header (logo, nav, CTA)
│   │   │   ├── Footer.tsx            # Public page footer (links, privacy, social)
│   │   │   └── ThemeToggle.tsx       # Light/dark mode toggle button
│   │   │
│   │   ├── illustrations/           # Custom SVG illustration components
│   │   │   ├── Logo.tsx              # FeedVault logo (shield + RSS signal)
│   │   │   ├── EmptyFeed.tsx         # Empty feed state illustration
│   │   │   ├── EmptyBookmarks.tsx    # Empty bookmarks illustration
│   │   │   ├── EmptyReadLater.tsx    # Empty read-later illustration
│   │   │   ├── EmptyCollections.tsx  # Empty collections illustration
│   │   │   ├── EmptySearch.tsx       # No search results illustration
│   │   │   ├── NotFoundIllustration.tsx  # 404 illustration
│   │   │   ├── ErrorIllustration.tsx     # Error page illustration
│   │   │   ├── OnboardingWelcome.tsx     # Welcome/vault illustration
│   │   │   └── PrivacyShield.tsx         # Privacy hero illustration (landing page)
│   │   │
│   │   └── consent/                  # GDPR consent components
│   │       ├── CookieConsent.tsx     # Cookie consent banner
│   │       └── ConsentPreferences.tsx # Cookie preference customization dialog
│   │
│   ├── lib/                          # Shared utilities and service clients
│   │   ├── supabase/                 # Supabase client setup
│   │   │   ├── client.ts            # Browser Supabase client (anon key, respects RLS)
│   │   │   ├── server.ts            # Server Supabase client (reads cookies for auth)
│   │   │   ├── admin.ts             # Admin Supabase client (service role key — server only)
│   │   │   └── middleware.ts         # Supabase middleware helper (refresh session)
│   │   │
│   │   ├── stripe/                   # Stripe helpers
│   │   │   ├── client.ts            # Stripe server client
│   │   │   ├── checkout.ts          # Create checkout session helper
│   │   │   └── portal.ts            # Create customer portal session helper
│   │   │
│   │   ├── rss/                      # RSS feed utilities
│   │   │   ├── parser.ts            # Parse RSS/Atom feeds (wraps rss-parser)
│   │   │   ├── discover.ts          # Discover feed URL from a website URL
│   │   │   ├── fetcher.ts           # Fetch and process feeds (with SSRF protection)
│   │   │   └── sanitize.ts          # Sanitize article HTML (DOMPurify + jsdom)
│   │   │
│   │   ├── import/                   # Import utilities
│   │   │   ├── pocket.ts            # Parse Pocket HTML export
│   │   │   └── opml.ts              # Parse and generate OPML files
│   │   │
│   │   ├── export/                   # Export utilities
│   │   │   ├── json.ts              # Generate full data export as JSON
│   │   │   └── opml.ts              # Generate OPML from user's feeds
│   │   │
│   │   ├── consent.ts               # Cookie consent state management
│   │   ├── ratelimit.ts             # Rate limiting setup (Upstash)
│   │   ├── utils.ts                 # General utilities (cn helper, formatDate, etc.)
│   │   └── constants.ts             # App constants (tier limits, plan IDs, etc.)
│   │
│   ├── schemas/                      # Zod validation schemas
│   │   ├── auth.ts                  # Signup, login, password reset schemas
│   │   ├── feed.ts                  # Add feed, update feed schemas
│   │   ├── bookmark.ts             # Add bookmark, update bookmark schemas
│   │   ├── collection.ts           # Create/update collection schemas
│   │   ├── search.ts               # Search query schema
│   │   └── import.ts               # Import file validation schemas
│   │
│   ├── types/                        # TypeScript type definitions
│   │   ├── database.ts              # Supabase generated types (from schema)
│   │   ├── feed.ts                  # Feed, Article interfaces
│   │   ├── bookmark.ts             # Bookmark interfaces
│   │   ├── collection.ts           # Collection interfaces
│   │   ├── user.ts                 # User, Profile, SubscriptionTier types
│   │   └── common.ts               # Shared types (PaginatedResponse, ApiError, etc.)
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── useFeeds.ts              # TanStack Query hooks for feeds
│   │   ├── useArticles.ts          # TanStack Query hooks for articles
│   │   ├── useBookmarks.ts         # TanStack Query hooks for bookmarks
│   │   ├── useCollections.ts       # TanStack Query hooks for collections
│   │   ├── useSearch.ts            # Search with debounce hook
│   │   ├── useReadingProgress.ts   # Track scroll position for reading progress
│   │   ├── useMediaQuery.ts        # Responsive breakpoint detection
│   │   └── useKeyboardShortcuts.ts # Keyboard shortcut registration (Should Have)
│   │
│   ├── stores/                       # Zustand stores
│   │   ├── theme.ts                 # Theme preference store (light/dark/system)
│   │   └── reader.ts               # Reader settings (font size, line spacing — future)
│   │
│   ├── actions/                      # Next.js Server Actions
│   │   ├── feeds.ts                 # addFeed, removeFeed, refreshFeed
│   │   ├── articles.ts             # markAsRead, toggleBookmark, toggleReadLater
│   │   ├── bookmarks.ts            # addBookmark, removeBookmark
│   │   ├── collections.ts          # createCollection, addToCollection, removeFromCollection
│   │   └── account.ts              # updateProfile, deleteAccount, exportData
│   │
│   └── providers/                    # React context providers
│       ├── QueryProvider.tsx        # TanStack Query provider
│       └── ThemeProvider.tsx        # Theme context (dark mode class toggle)
│
├── public/                           # Static assets
│   ├── favicon.ico                  # Favicon
│   ├── icon-192.png                 # PWA icon (192x192)
│   ├── icon-512.png                 # PWA icon (512x512)
│   ├── apple-touch-icon.png        # Apple touch icon
│   ├── manifest.json               # PWA manifest (future)
│   └── robots.txt                  # Search engine directives
│
├── supabase/                         # Supabase configuration
│   ├── migrations/                  # SQL migration files
│   │   ├── 001_create_profiles.sql
│   │   ├── 002_create_feeds.sql
│   │   ├── 003_create_articles.sql
│   │   ├── 004_create_bookmarks.sql
│   │   ├── 005_create_collections.sql
│   │   ├── 006_create_tags.sql
│   │   ├── 007_create_highlights.sql
│   │   ├── 008_create_rls_policies.sql
│   │   └── 009_create_indexes.sql
│   └── seed.sql                     # Development seed data (sample feeds, articles)
│
├── .env.example                      # Environment variable template (committed)
├── .env.local                        # Actual environment variables (not committed)
├── .gitignore                        # Git ignore rules
├── next.config.ts                    # Next.js configuration (headers, rewrites, cron)
├── tailwind.config.ts                # Tailwind CSS configuration (if needed beyond globals.css)
├── tsconfig.json                     # TypeScript configuration (strict mode)
├── vercel.json                       # Vercel configuration (cron jobs)
├── package.json                      # Dependencies and scripts
├── package-lock.json                 # Dependency lock file
└── README.md                         # Setup instructions (symlink or copy from project root)
```

---

## Architecture Decisions

### Route Groups

Next.js route groups (parenthesized folders) are used to apply different layouts without affecting URL structure:

| Route Group | Layout | Auth Required | Purpose |
|-------------|--------|---------------|---------|
| `(public)` | Marketing header + footer | No | Landing, pricing, privacy, terms — SSR/SSG for SEO |
| `(auth)` | Centered card, minimal | No | Login, signup, password reset — clean auth forms |
| `(onboarding)` | Progress stepper, minimal | Yes | Import, feed selection, first collection — guided setup |
| `(app)` | Sidebar + main content | Yes | The main product — feeds, bookmarks, reader, settings |

### Server vs Client Components

**Default to Server Components.** Only add `"use client"` when the component needs:
- `useState`, `useEffect`, `useRef`, or other hooks
- Event handlers (`onClick`, `onChange`, etc.)
- Browser APIs (`localStorage`, `window`, etc.)
- Third-party libraries that use hooks (Framer Motion, TanStack Query hooks, Zustand)

**Expected client components:**
- Sidebar (collapsible state, active link highlighting)
- MobileNav (active tab state)
- FeedFilterBar (dropdown state, sort selection)
- SaveBookmarkDialog (modal state, form input)
- CreateCollectionDialog (modal state, form input)
- SearchInput (controlled input, debounce)
- ArticleActions (onClick handlers for bookmark, read-later, etc.)
- ReadingProgress (scroll event listener)
- ThemeToggle (theme state from Zustand)
- CookieConsent (consent state from localStorage)
- All form components (controlled inputs)
- Toast notifications (sonner)
- Framer Motion animations

**Expected server components:**
- All page.tsx files (data fetching)
- ArticleReader (fetch article content, render sanitized HTML)
- Feed list (fetch feeds from Supabase)
- Collection list (fetch collections from Supabase)
- Landing page sections (static content)
- Settings pages (fetch user profile, subscription status)

### Data Flow

```
User action (client)
  → Server Action or API Route (server)
    → Zod validation
    → Supabase query (with RLS — user can only access own data)
    → Response
  → TanStack Query cache update (client)
  → UI re-render
```

For read operations:
```
Page load (server component)
  → Supabase server client (reads auth cookie)
  → Fetch data with RLS
  → Render server component HTML
  → Stream to client
```

### Co-location Rules

Following the Next.js skill guide:

- **Route-specific components:** live in their route folder (e.g., `feed/FeedArticleCard.tsx`)
- **Shared across 2+ routes:** live in `components/` (e.g., `components/ui/Button.tsx`)
- **Feature-specific shared components:** grouped by feature in `components/` (e.g., `components/reader/`, `components/feed/`)
- **Hooks used by one route:** could live in the route folder, but for consistency all hooks live in `hooks/`
- **Types used by one feature:** could co-locate, but for consistency all types live in `types/`

### Middleware

```ts
// middleware.ts (project root)
// Responsibilities:
// 1. Refresh Supabase auth session on every request
// 2. Redirect unauthenticated users away from (app) and (onboarding) routes
// 3. Redirect authenticated users away from (auth) routes (already logged in)
// 4. Redirect new users to onboarding if they haven't completed it

export const config = {
  matcher: [
    // Match all routes except static files and API routes
    "/((?!_next/static|_next/image|favicon.ico|api|.*\\..*$).*)",
  ],
};
```

### API Route Conventions

- All API routes use Zod validation on request bodies
- All API routes check authentication via Supabase server client
- All API routes return consistent JSON response shapes:
  - Success: `{ data: T }` with appropriate HTTP status (200, 201)
  - Error: `{ error: string, details?: unknown }` with appropriate HTTP status (400, 401, 403, 404, 500)
- Rate limiting applied at the route level using Upstash

### Server Action Conventions

- Used for mutations that benefit from progressive enhancement (forms that work without JS)
- Each action file groups related mutations (e.g., `actions/feeds.ts` has `addFeed`, `removeFeed`, `refreshFeed`)
- Actions validate input with Zod, check auth, perform the mutation, and call `revalidatePath` to refresh affected pages
- Actions return typed results: `{ success: true, data: T } | { success: false, error: string }`

---

## File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Pages | `page.tsx` (Next.js convention) | `app/(app)/feed/page.tsx` |
| Layouts | `layout.tsx` (Next.js convention) | `app/(app)/layout.tsx` |
| Loading states | `loading.tsx` (Next.js convention) | `app/(app)/feed/loading.tsx` |
| Error boundaries | `error.tsx` (Next.js convention) | `app/error.tsx` |
| Components | PascalCase | `FeedArticleCard.tsx`, `Button.tsx` |
| Hooks | camelCase, `use` prefix | `useFeeds.ts`, `useReadingProgress.ts` |
| Utilities | camelCase | `utils.ts`, `consent.ts` |
| Types | camelCase, descriptive | `feed.ts`, `database.ts` |
| Schemas (Zod) | camelCase, matches resource | `feed.ts`, `auth.ts` |
| Server Actions | camelCase, matches resource | `feeds.ts`, `articles.ts` |
| Stores (Zustand) | camelCase | `theme.ts`, `reader.ts` |
| API routes | `route.ts` (Next.js convention) | `api/feeds/route.ts` |
| SQL migrations | numbered, snake_case | `001_create_profiles.sql` |
| Environment | `.env.local`, `.env.example` | Standard convention |

---

## Build and Development Scripts

```json
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "db:types": "npx supabase gen types typescript --project-id $SUPABASE_PROJECT_ID > src/types/database.ts",
    "db:migrate": "npx supabase db push",
    "db:seed": "npx supabase db reset --seed"
  }
}
```
