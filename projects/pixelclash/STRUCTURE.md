# Project Structure: PixelClash

> Full project architecture and directory layout

**Date:** 2026-02-17
**Phase:** 4 -- Design & Feature Planning

---

## Directory Tree

```
projects/pixelclash/app/
├── public/
│   ├── favicon.ico                     # Pixel art sword/brush icon
│   └── og-image.png                    # Open Graph preview image for social sharing
│
├── src/
│   ├── main.tsx                        # App entry point — font imports, React root mount
│   ├── App.tsx                         # Root component — BrowserRouter, routes, providers
│   ├── index.css                       # TailwindCSS imports + @theme (colors, fonts, tokens)
│   │
│   ├── components/                     # Shared, reusable UI components
│   │   ├── ui/                         # Design system primitives
│   │   │   ├── Button.tsx              # Primary/secondary/ghost/danger variants, sizes
│   │   │   ├── Card.tsx                # Elevated surface container with optional glow
│   │   │   ├── Modal.tsx               # Dialog overlay with backdrop blur, close handling
│   │   │   ├── Badge.tsx               # Rank badges, status indicators, tags
│   │   │   ├── Input.tsx               # Text input with label, error state, validation
│   │   │   ├── Skeleton.tsx            # Loading placeholder (animated pulse)
│   │   │   ├── Timer.tsx               # Countdown timer with color/pulse states
│   │   │   ├── ProgressBar.tsx         # XP bar, battle pass progress, rank progress
│   │   │   ├── Tooltip.tsx             # Hover tooltip for icons and abbreviated text
│   │   │   ├── Avatar.tsx              # User avatar (pixel art or generated)
│   │   │   └── CookieConsent.tsx       # GDPR cookie consent banner component
│   │   │
│   │   ├── icons/                      # Custom SVG components (logo, illustrations)
│   │   │   ├── Logo.tsx                # PixelClash logo — full, wordmark, and icon variants
│   │   │   ├── RankBadge.tsx           # Rank tier badges (Bronze through Grandmaster) as SVG
│   │   │   ├── PixelSword.tsx          # Decorative pixel sword SVG
│   │   │   └── illustrations/          # Empty state and decorative illustrations
│   │   │       ├── EmptyGallery.tsx    # Blank canvas on easel — "No art yet"
│   │   │       ├── EmptyHistory.tsx    # Sheathed swords — "No battles yet"
│   │   │       ├── NotFound.tsx        # Lost pixel character — 404 page
│   │   │       ├── ErrorState.tsx      # Broken canvas — error page
│   │   │       ├── Matchmaking.tsx     # Animated pixel characters approaching — loading
│   │   │       └── WinCelebration.tsx  # Confetti and trophy — victory screen
│   │   │
│   │   ├── canvas/                     # Pixel art canvas editor components
│   │   │   ├── PixelCanvas.tsx         # Core canvas — HTML5 Canvas with grid, pixel placement, zoom/pan
│   │   │   ├── ColorPalette.tsx        # Color swatch grid — current color highlight, palette switching
│   │   │   ├── ToolBar.tsx             # Drawing tools — pencil, eraser, fill, eyedropper, undo/redo, grid toggle
│   │   │   ├── CanvasControls.tsx      # Zoom in/out, reset view, fullscreen toggle
│   │   │   └── CanvasPreview.tsx       # Read-only pixel art renderer (for gallery, results, profile)
│   │   │
│   │   ├── game/                       # Game-specific components (match flow)
│   │   │   ├── MatchView.tsx           # Orchestrator — manages match phases (prompt → draw → vote → result)
│   │   │   ├── PromptReveal.tsx        # Animated prompt display with countdown
│   │   │   ├── DrawingPhase.tsx        # Canvas editor + timer + tools during active drawing
│   │   │   ├── VotingView.tsx          # Side-by-side/stacked art reveal with vote buttons and live tally
│   │   │   ├── ResultsView.tsx         # Winner announcement, XP/RP gains, play again/share actions
│   │   │   ├── MatchmakingOverlay.tsx  # "Finding opponent..." overlay with animation
│   │   │   └── OpponentIndicator.tsx   # "Opponent is drawing..." indicator during draw phase
│   │   │
│   │   ├── layout/                     # App shell and navigation components
│   │   │   ├── Header.tsx              # Desktop top nav — logo, nav links, search, notifications, avatar
│   │   │   ├── MobileNav.tsx           # Mobile bottom tab bar — Home, Play, Challenge, Gallery, Profile
│   │   │   ├── Footer.tsx              # Minimal footer — privacy policy, terms, about links
│   │   │   ├── AppLayout.tsx           # Layout wrapper — header/footer + main content area + mobile nav
│   │   │   └── PageTransition.tsx      # Framer Motion wrapper for page enter/exit animations
│   │   │
│   │   ├── profile/                    # Profile-related components
│   │   │   ├── ProfileCard.tsx         # User profile header — avatar, name, rank, stats
│   │   │   ├── ProfileGallery.tsx      # Grid of user's pixel art with sort/filter
│   │   │   ├── MatchHistory.tsx        # List of matches — opponent, art, result, date
│   │   │   ├── RankDisplay.tsx         # Large rank badge with tier name and RP progress bar
│   │   │   ├── StatsRow.tsx            # Wins, losses, win rate, streak stats
│   │   │   └── AchievementsList.tsx    # Badges and milestones earned
│   │   │
│   │   ├── gallery/                    # Community gallery components
│   │   │   ├── GalleryGrid.tsx         # Masonry/uniform grid of art cards with infinite scroll
│   │   │   ├── ArtCard.tsx             # Individual art piece — image, prompt, artist, votes, timestamp
│   │   │   ├── ArtDetail.tsx           # Expanded art view — large render, context, share, report
│   │   │   ├── VoteButton.tsx          # Upvote button with count and animation
│   │   │   └── GalleryFilters.tsx      # Sort/filter bar — trending, newest, by category, by rank
│   │   │
│   │   ├── challenge/                  # Daily challenge components
│   │   │   ├── ChallengeCard.tsx       # Today's challenge — prompt, constraint, timer, CTA
│   │   │   ├── ChallengeCanvas.tsx     # Canvas editor with challenge constraints applied
│   │   │   ├── ChallengeGallery.tsx    # Submissions gallery for a specific challenge
│   │   │   ├── StreakTracker.tsx        # Daily streak count, calendar, next milestone
│   │   │   └── ChallengeResults.tsx    # End-of-day results — top 10, winner, rewards
│   │   │
│   │   └── shop/                       # Cosmetic shop components
│   │       ├── ShopGrid.tsx            # Grid of shop items by category
│   │       ├── ShopItemCard.tsx        # Individual item — preview, name, price, buy button
│   │       ├── PalettePreview.tsx      # Color swatch preview for palette packs
│   │       ├── FramePreview.tsx        # Frame style preview wrapped around sample art
│   │       ├── PurchaseModal.tsx       # Stripe checkout flow in a modal
│   │       └── InventoryView.tsx       # User's owned items — equip/unequip
│   │
│   ├── pages/                          # Top-level route pages
│   │   ├── LandingPage.tsx             # Public landing — hero, how it works, sample gallery, CTAs
│   │   ├── HomePage.tsx                # Authenticated home — dashboard, quick actions, activity feed
│   │   ├── GamePage.tsx                # Match page — renders MatchView with match ID from URL
│   │   ├── GalleryPage.tsx             # Community gallery browser
│   │   ├── ArtDetailPage.tsx           # Individual art piece detail view
│   │   ├── ProfilePage.tsx             # User profile (own or other user's)
│   │   ├── ChallengePage.tsx           # Daily challenge hub
│   │   ├── ChallengeDrawPage.tsx       # Drawing canvas for challenge submission
│   │   ├── ShopPage.tsx                # Cosmetic shop
│   │   ├── SettingsPage.tsx            # Account settings, preferences, privacy, data export/delete
│   │   ├── PrivacyPage.tsx             # Privacy policy (static content)
│   │   ├── TermsPage.tsx               # Terms of service (static content)
│   │   └── NotFoundPage.tsx            # 404 page with pixel art illustration
│   │
│   ├── hooks/                          # Shared custom hooks (used across features)
│   │   ├── useAuth.ts                  # Auth state hook — current user, login, logout, signup
│   │   ├── useGame.ts                  # Game state orchestration — phase management, match lifecycle
│   │   ├── useCanvas.ts                # Canvas logic — pixel grid state, tools, undo/redo, export to PNG
│   │   ├── useMatchmaking.ts           # Matchmaking logic — find opponent, AI backfill, cancel
│   │   ├── useVoting.ts                # Voting logic — cast vote, subscribe to vote updates
│   │   ├── useProfile.ts              # Profile data fetching and caching
│   │   ├── useGallery.ts               # Gallery data fetching, infinite scroll, voting
│   │   ├── useChallenge.ts             # Daily challenge data, submission, streak tracking
│   │   ├── useShop.ts                  # Shop items, purchases, inventory
│   │   ├── useConsent.ts               # GDPR consent state management
│   │   ├── useLocalStorage.ts          # Type-safe localStorage read/write
│   │   └── useMediaQuery.ts            # Responsive breakpoint detection (mobile/tablet/desktop)
│   │
│   ├── stores/                         # Zustand stores (complex client state)
│   │   ├── gameStore.ts                # Current match state — phase, prompt, timer, canvas data, opponent
│   │   ├── authStore.ts                # Auth state — user session, profile data, loading state
│   │   └── shopStore.ts                # Shop state — cart, equipped items, inventory cache
│   │
│   ├── lib/                            # Utilities, clients, and helpers
│   │   ├── supabase.ts                 # Supabase client initialization (createClient with env vars)
│   │   ├── stripe.ts                   # Stripe client initialization (loadStripe with publishable key)
│   │   ├── consent.ts                  # GDPR consent utilities — get/set/check/clear consent state
│   │   ├── canvas-utils.ts             # Canvas helper functions — grid-to-pixel coords, export PNG, color conversion
│   │   ├── prompts.ts                  # Prompt library management — fetch, categorize, difficulty filter
│   │   ├── rank.ts                     # Rank calculation — tier thresholds, RP math, display names
│   │   ├── xp.ts                       # XP calculation — level thresholds, XP rewards, level-up checks
│   │   ├── ai-opponent.ts              # AI opponent logic — generate pixel art from templates with randomization
│   │   ├── constants.ts                # App-wide constants — canvas size, timer duration, rank thresholds, etc.
│   │   ├── utils.ts                    # General utilities — formatDate, classNames helper, debounce, etc.
│   │   └── validators.ts               # Zod schemas — display name, email, match data, shop item, etc.
│   │
│   ├── types/                          # Shared TypeScript interfaces and types
│   │   ├── database.ts                 # Auto-generated Supabase types (via `supabase gen types`)
│   │   ├── game.ts                     # Game types — MatchPhase, MatchState, DrawingTool, CanvasGrid
│   │   ├── user.ts                     # User types — Profile, RankTier, UserStats, UserPreferences
│   │   ├── gallery.ts                  # Gallery types — ArtPiece, GalleryFilter, SortOption
│   │   ├── shop.ts                     # Shop types — ShopItem, ItemType, Purchase, Inventory
│   │   └── challenge.ts                # Challenge types — DailyChallenge, Submission, Streak
│   │
│   └── assets/                         # Static assets bundled by Vite
│       ├── palettes/                   # Palette definition JSON files
│       │   ├── default.json            # Default 16-color palette
│       │   ├── neon-night.json         # Neon Night palette (purchasable)
│       │   ├── pastel-dream.json       # Pastel Dream palette (purchasable)
│       │   └── retro-console.json      # Retro Console palette (purchasable)
│       └── audio/                      # Sound effect files (small, optional)
│           ├── pixel-place.mp3         # Pixel placement click sound
│           ├── timer-tick.mp3          # Timer second tick
│           ├── timer-warning.mp3       # Timer 10-second warning
│           ├── reveal.mp3              # Match reveal whoosh
│           ├── win.mp3                 # Victory fanfare
│           └── rank-up.mp3            # Rank-up celebration sound
│
├── index.html                          # Vite HTML entry point
├── vite.config.ts                      # Vite configuration (React plugin, Tailwind plugin, path alias)
├── tsconfig.json                       # TypeScript configuration (strict mode)
├── tsconfig.node.json                  # TypeScript config for Vite/Node files
├── package.json                        # Dependencies and scripts
├── .env.example                        # Environment variable template (committed)
├── .gitignore                          # Ignore .env, node_modules, dist, etc.
├── vercel.json                         # Vercel deployment config (headers, rewrites)
└── eslint.config.js                    # ESLint flat config (TypeScript + React rules)
```

---

## Architecture Decisions

### Component Organization: Feature-Based Co-location

Components are grouped by feature domain (`canvas/`, `game/`, `gallery/`, `challenge/`, `shop/`, `profile/`) rather than by component type. This means:

- All canvas-related components live in `components/canvas/`
- All game flow components live in `components/game/`
- All gallery components live in `components/gallery/`

**Exception:** The `ui/` folder contains pure design-system primitives (Button, Card, Modal, etc.) that are used across all features. These are domain-agnostic.

**Why:** Co-location makes it easy to find all code related to a feature. When working on the gallery, everything you need is in `components/gallery/` + `hooks/useGallery.ts` + `types/gallery.ts` + `pages/GalleryPage.tsx`.

### Pages vs Components

- **Pages** (`pages/`) are top-level route components. They compose feature components and handle routing params. Pages are thin -- they delegate to feature components.
- **Components** (`components/`) contain the actual UI and logic. They are reusable and testable.

Example: `GamePage.tsx` reads the match ID from the URL, fetches initial match data, and renders `<MatchView matchId={id} />`. The MatchView component handles all game logic.

### State Management Layers

| Layer | Tool | Scope | Examples |
|-------|------|-------|---------|
| **Component state** | `useState` | Single component | Form inputs, toggle states, dropdown open/close |
| **Feature state** | Custom hooks | Feature scope | `useCanvas` (canvas grid data, current tool, undo stack) |
| **Global client state** | Zustand stores | App-wide, client-only | Current match state, auth session, equipped cosmetics |
| **Server state** | TanStack Query | App-wide, cached | User profiles, gallery art, match history, shop items |
| **Real-time state** | Supabase Realtime | Match-scoped | Live vote counts, opponent status, match phase transitions |
| **Persistent state** | localStorage | Browser-persistent | Theme preference, sound settings, consent state |

### Data Flow

```
User Action
    ↓
Page Component (route handler)
    ↓
Feature Component (UI + logic)
    ↓
Custom Hook (business logic)
    ↓
├── Zustand Store (optimistic client state)
├── TanStack Query (server data fetch/cache)
│       ↓
│   Supabase Client (API calls)
│       ↓
│   Supabase PostgreSQL (persistent data)
│
└── Supabase Realtime (WebSocket subscriptions)
        ↓
    Zustand Store (real-time state updates)
        ↓
    Feature Component (re-renders with new state)
```

### Canvas Architecture

The pixel art canvas is the most performance-critical component. Architecture:

```
PixelCanvas.tsx (React component)
    │
    ├── useCanvas hook
    │   ├── Grid state: 2D array of color values (16x16 = 256 cells)
    │   ├── Tool state: current tool, current color
    │   ├── History state: undo/redo stack (array of grid snapshots)
    │   ├── Viewport state: zoom level, pan offset
    │   └── Methods: placePicel, fill, erase, undo, redo, exportPNG
    │
    ├── HTML5 Canvas element (renders the pixel grid)
    │   ├── Renders each cell as a fillRect
    │   ├── Renders grid lines as strokeRect
    │   ├── Handles mouse/touch events for pixel placement
    │   └── requestAnimationFrame for smooth rendering
    │
    ├── ColorPalette.tsx (color selection)
    ├── ToolBar.tsx (tool selection)
    └── CanvasControls.tsx (zoom, reset)
```

The canvas uses `requestAnimationFrame` for rendering and only redraws when the grid state changes. Mouse/touch events are captured at the canvas level and translated to grid coordinates.

### Matchmaking Architecture

```
useMatchmaking hook
    │
    ├── 1. Subscribe to Supabase Realtime "matchmaking" channel
    │       ├── Broadcast presence: "I'm looking for a match"
    │       └── Listen for: "Match found" broadcast
    │
    ├── 2. If human found within 10s:
    │       ├── Both players join match channel "match:[id]"
    │       ├── Server (Supabase function) creates match record
    │       └── Match begins
    │
    ├── 3. If no human found after 10s:
    │       ├── Create match with AI opponent
    │       ├── AI opponent logic runs client-side (ai-opponent.ts)
    │       └── Match begins (player doesn't know it's AI)
    │
    └── 4. Match lifecycle:
            ├── prompt-reveal → drawing → voting → results
            ├── State transitions broadcast via match channel
            └── Results written to Supabase (match record, art, rank updates)
```

### Authentication Flow

```
App.tsx
    │
    ├── AuthProvider (checks Supabase session on mount)
    │   ├── Session exists → set user in authStore, render authenticated UI
    │   └── No session → render guest UI (can still play matches)
    │
    ├── Guest flow:
    │   ├── Play up to 3 matches without account
    │   ├── After 3rd match, prompt signup (non-blocking)
    │   ├── On signup, link guest match data to new account
    │   └── Auth state updates → authStore → UI re-renders
    │
    └── Authenticated flow:
        ├── All features available
        ├── Profile, rank, gallery, shop, settings
        └── Session refresh handled by Supabase client automatically
```

---

## Key File Responsibilities

### Entry Points

| File | Responsibility |
|------|---------------|
| `main.tsx` | Mount React app, import fonts, import global CSS |
| `App.tsx` | Route definitions, provider wrappers (QueryClientProvider, AuthProvider), layout |
| `index.css` | TailwindCSS import, @theme definitions (all design tokens) |

### State Stores

| File | State | Consumers |
|------|-------|-----------|
| `gameStore.ts` | Current match phase, prompt, timer value, canvas snapshot, opponent info, vote counts | MatchView, DrawingPhase, VotingView, ResultsView |
| `authStore.ts` | Current user session, profile data, loading/error states, guest match count | Header, MobileNav, ProfileCard, any auth-gated component |
| `shopStore.ts` | Equipped palette/frame/title, cart items, inventory list | ShopGrid, PurchaseModal, InventoryView, ColorPalette (reads equipped palette) |

### Custom Hooks

| Hook | Logic | Used By |
|------|-------|---------|
| `useAuth` | Login, logout, signup, session check, guest-to-account upgrade | LoginModal, SignupModal, SettingsPage, Header |
| `useGame` | Match lifecycle orchestration: create match, phase transitions, result computation | GamePage, MatchView |
| `useCanvas` | Grid state management, tool actions, undo/redo, zoom/pan, PNG export | DrawingPhase, ChallengeCanvas, solo practice |
| `useMatchmaking` | Realtime matchmaking: presence, pairing, AI backfill, timeout handling | GamePage, MatchmakingOverlay |
| `useVoting` | Cast votes, subscribe to live vote updates, compute results | VotingView, GalleryGrid (upvotes), ChallengeGallery |
| `useProfile` | Fetch user profile, stats, gallery art (TanStack Query) | ProfilePage, ProfileCard |
| `useGallery` | Fetch gallery art (paginated, filtered), vote on art | GalleryPage, GalleryGrid |
| `useChallenge` | Fetch today's challenge, submit entry, track streak | ChallengePage, ChallengeCard |
| `useShop` | Fetch shop items, initiate purchase, manage inventory | ShopPage, ShopGrid, PurchaseModal |
| `useConsent` | Read/write GDPR consent state, check specific consent categories | CookieConsent, AnalyticsLoader, SettingsPage |
| `useLocalStorage` | Type-safe localStorage get/set with JSON serialization | useConsent, theme preference, sound settings |
| `useMediaQuery` | Check screen size breakpoints (mobile/tablet/desktop) | AppLayout, responsive component variants |

### Library Modules

| File | Purpose |
|------|---------|
| `supabase.ts` | Initialize and export Supabase client with env vars |
| `stripe.ts` | Initialize and export Stripe promise with publishable key |
| `consent.ts` | GDPR consent state: getConsent, setConsent, hasConsent, clearConsent |
| `canvas-utils.ts` | Grid coordinate math, color hex conversion, PNG export from grid data |
| `prompts.ts` | Prompt fetching, category filtering, difficulty selection |
| `rank.ts` | Rank tier thresholds, RP calculations, tier display names and colors |
| `xp.ts` | XP reward calculations, level thresholds, level-up detection |
| `ai-opponent.ts` | AI pixel art generation: template-based with randomized color/position variation |
| `constants.ts` | CANVAS_SIZE, TIMER_DURATION, RANK_THRESHOLDS, MAX_UNDO_STEPS, etc. |
| `utils.ts` | formatRelativeTime, formatNumber, debounce, generateShareUrl |
| `validators.ts` | Zod schemas: DisplayNameSchema, MatchDataSchema, VoteSchema, etc. |

---

## Routing Map

| Path | Page Component | Auth Required | Description |
|------|---------------|---------------|-------------|
| `/` | LandingPage (guest) / HomePage (auth) | No | Landing or dashboard |
| `/play` | GamePage | No (guest can play) | Matchmaking + match |
| `/play/match/:id` | GamePage | No | Active match |
| `/gallery` | GalleryPage | No | Community gallery |
| `/gallery/:artId` | ArtDetailPage | No | Individual art detail |
| `/challenge` | ChallengePage | No (view) / Yes (submit) | Daily challenge |
| `/challenge/draw` | ChallengeDrawPage | Yes | Challenge canvas |
| `/profile` | ProfilePage | Yes | Own profile |
| `/profile/:username` | ProfilePage | No | Other user's profile |
| `/shop` | ShopPage | Yes | Cosmetic shop |
| `/settings` | SettingsPage | Yes | Account settings |
| `/privacy` | PrivacyPage | No | Privacy policy |
| `/terms` | TermsPage | No | Terms of service |
| `/*` | NotFoundPage | No | 404 |

---

## Build Output

After `npm run build`, Vite produces:

```
dist/
├── index.html              # Entry HTML with hashed script/style references
├── assets/
│   ├── index-[hash].js     # Main bundle (React + app code)
│   ├── index-[hash].css    # Compiled Tailwind CSS
│   ├── vendor-[hash].js    # Vendor chunk (React, Supabase, Framer Motion, etc.)
│   └── [font files]        # Press Start 2P and Inter woff2 files
└── [static assets]         # Copied from public/
```

Estimated bundle sizes (production, gzipped):
- Main JS: ~80-120KB (app code + Zustand + React Router)
- Vendor JS: ~100-150KB (React + Supabase + Framer Motion + Stripe + TanStack Query)
- CSS: ~15-25KB (Tailwind, only used classes)
- Fonts: ~50KB (Press Start 2P) + ~100KB (Inter Variable)
- **Total initial load: ~350-450KB gzipped** -- excellent for a browser game

---

## Implementation Order

Development should follow this sequence to build incrementally testable milestones:

| Phase | Components | Milestone |
|-------|-----------|-----------|
| **1. Scaffold + Design System** | Vite setup, Tailwind theme, ui/ components (Button, Card, Modal, Badge, Skeleton), Logo, AppLayout, Header, MobileNav, Footer, PageTransition | App shell renders with navigation and design system |
| **2. Canvas Editor** | PixelCanvas, ColorPalette, ToolBar, CanvasControls, useCanvas, canvas-utils | Standalone pixel art drawing tool works |
| **3. Auth + Profiles** | Supabase setup, useAuth, authStore, login/signup modals, ProfilePage, ProfileCard, SettingsPage, CookieConsent, consent.ts | Users can sign up, log in, view profile |
| **4. Game Loop** | useGame, gameStore, MatchView, PromptReveal, DrawingPhase, VotingView, ResultsView, Timer, prompts.ts, rank.ts, xp.ts | Complete match flow works (with mock opponent) |
| **5. Matchmaking + AI** | useMatchmaking, MatchmakingOverlay, ai-opponent.ts, Supabase Realtime channels | Real matchmaking + AI backfill works |
| **6. Gallery + Voting** | useGallery, useVoting, GalleryGrid, ArtCard, ArtDetail, VoteButton, GalleryFilters, CanvasPreview | Community gallery with voting works |
| **7. Daily Challenges** | useChallenge, ChallengeCard, ChallengeCanvas, ChallengeGallery, StreakTracker, ChallengeResults | Daily challenge flow works |
| **8. Polish + GDPR** | All illustrations, animations, empty states, PrivacyPage, TermsPage, data export, account deletion, responsive QA | Production-ready, GDPR-compliant |
