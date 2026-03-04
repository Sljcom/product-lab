# Project Structure: LinkDrop

## Architecture

Client-side SPA with Supabase as the backend (auth, database, storage, edge functions). The browser extension shares types and Supabase client with the web app. OG metadata extraction runs as a Supabase Edge Function to avoid CORS.

```
┌─────────────────┐     ┌─────────────────┐
│  Web App (React) │     │ Chrome Extension │
│  Dashboard, Drops│     │  Quick Save      │
└────────┬────────┘     └────────┬────────┘
         │                       │
         ▼                       ▼
┌────────────────────────────────────────┐
│        Supabase (Backend-as-a-Service) │
│  ┌──────────┐  ┌───────┐  ┌────────┐  │
│  │ PostgreSQL│  │ Auth  │  │Storage │  │
│  │ (data)   │  │(users)│  │(images)│  │
│  └──────────┘  └───────┘  └────────┘  │
│  ┌─────────────────┐                  │
│  │ Edge Functions   │                  │
│  │ (OG extraction)  │                  │
│  └─────────────────┘                  │
└────────────────────────────────────────┘
```

## Directory Layout

```
app/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── .env.example
├── .env
├── public/
│   └── favicon.svg
│
├── src/
│   ├── main.tsx                    # App entry point
│   ├── App.tsx                     # Router + auth provider + layout
│   ├── index.css                   # Tailwind base + custom theme
│   │
│   ├── types/
│   │   ├── database.ts             # Supabase DB types (generated or manual)
│   │   ├── drop.ts                 # Drop, Link, Tag types
│   │   └── user.ts                 # Profile, Follow types
│   │
│   ├── lib/
│   │   ├── supabase.ts             # Supabase client initialization
│   │   └── utils.ts                # Domain extraction, URL validation, etc.
│   │
│   ├── hooks/
│   │   ├── useAuth.ts              # Auth state hook (Supabase session)
│   │   ├── useDrops.ts             # TanStack Query: CRUD for Drops
│   │   ├── useLinks.ts             # TanStack Query: CRUD for Links
│   │   ├── useFollow.ts            # TanStack Query: follow/unfollow Drops
│   │   ├── useTags.ts              # Tag management
│   │   └── useOgMetadata.ts        # Fetch OG data via Edge Function
│   │
│   ├── store/
│   │   └── uiStore.ts              # Zustand: sidebar state, modals, view mode
│   │
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Modal.tsx
│   │   ├── Skeleton.tsx            # Loading skeletons
│   │   ├── TagInput.tsx            # Tag input with autocomplete
│   │   ├── CookieConsent.tsx
│   │   ├── NavBar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   ├── DevToolsPanel.tsx
│   │   │
│   │   └── illustrations/
│   │       ├── LinkDropLogo.tsx     # Logo + wordmark SVG
│   │       ├── EmptyDrops.tsx      # Empty state: no Drops yet
│   │       ├── EmptyLinks.tsx      # Empty state: no links in Drop
│   │       ├── BrokenLink.tsx      # 404 / error illustration
│   │       └── SaveSuccess.tsx     # Checkmark in droplet
│   │
│   ├── features/
│   │   ├── landing/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── FeaturesSection.tsx
│   │   │   └── SocialProof.tsx
│   │   │
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   └── AuthGuard.tsx       # Route protection wrapper
│   │   │
│   │   ├── dashboard/
│   │   │   ├── DashboardView.tsx   # Main dashboard with Drop grid
│   │   │   ├── DropCard.tsx        # Drop card component
│   │   │   ├── QuickSave.tsx       # URL paste bar
│   │   │   └── FollowingFeed.tsx   # Feed of followed Drops
│   │   │
│   │   ├── drops/
│   │   │   ├── DropDetail.tsx      # Drop detail page
│   │   │   ├── LinkCard.tsx        # Link preview card
│   │   │   ├── LinkGrid.tsx        # Grid/list of link cards
│   │   │   ├── CreateDropModal.tsx # Create/edit Drop modal
│   │   │   └── SaveLinkModal.tsx   # Save new link modal
│   │   │
│   │   ├── explore/
│   │   │   ├── ExploreView.tsx     # Browse trending public Drops
│   │   │   ├── CategoryChips.tsx   # Category filter chips
│   │   │   └── TrendingDrops.tsx   # Trending Drops grid
│   │   │
│   │   ├── profile/
│   │   │   ├── ProfileView.tsx     # User profile page
│   │   │   └── SettingsView.tsx    # Account settings, export, delete
│   │   │
│   │   └── import/
│   │       └── ImportView.tsx      # Import from Pocket/Raindrop/CSV
│   │
│   └── pages/
│       ├── LandingPage.tsx         # /
│       ├── LoginPage.tsx           # /login
│       ├── SignupPage.tsx          # /signup
│       ├── DashboardPage.tsx       # /dashboard
│       ├── DropPage.tsx            # /drops/:id
│       ├── ExplorePage.tsx         # /explore
│       ├── ProfilePage.tsx         # /u/:username
│       ├── SettingsPage.tsx        # /settings
│       ├── PrivacyPage.tsx         # /privacy
│       └── NotFoundPage.tsx        # /404
│
├── extension/                      # Chrome Extension (separate build)
│   ├── manifest.json               # MV3 manifest
│   ├── popup/
│   │   ├── popup.html
│   │   ├── popup.tsx               # React popup UI
│   │   └── popup.css
│   ├── background/
│   │   └── service-worker.ts       # Background script
│   └── content/
│       └── content.ts              # Content script (context menu)
│
└── supabase/
    ├── config.toml
    ├── migrations/
    │   └── 001_initial_schema.sql  # Tables: profiles, drops, links, tags, follows
    └── functions/
        └── og-metadata/
            └── index.ts            # Edge Function: extract OG data from URL
```

## Key Decisions

- **TanStack Query for server state:** The app is data-heavy (Drops, Links, follows, tags). TanStack Query handles caching, pagination, optimistic updates, and background refetching — much better than manual fetch + state management.

- **Supabase Edge Function for OG extraction:** Browser-side fetch of external URLs hits CORS. The Edge Function fetches the target URL server-side, extracts OG meta tags, and returns structured data. Deno-based, runs on Supabase's edge network.

- **Chrome extension as separate build:** The extension has its own manifest.json and build process but shares types and the Supabase client with the web app. This keeps the builds independent while avoiding code duplication.

- **No SSR for MVP:** Public Drop pages would benefit from SSR for social link previews (sharing a Drop URL on Twitter should show an OG card). For MVP, we'll use a Supabase Edge Function that serves dynamic OG tags for `/drops/:id` URLs. Can migrate to Next.js if SEO becomes critical.

- **Feature-based directory structure:** Organized by domain (landing, auth, dashboard, drops, explore, profile) rather than by component type. Shared UI components live in `components/`.
