# Project Structure: ColorCraft

## Directory Layout

```
projects/color-craft/
├── README.md                          # Project overview, setup instructions
├── MARKET-ANALYSIS.md                 # Phase 2 research
├── MONETIZATION.md                    # Revenue plan and projections
├── PERSONAS.md                        # Phase 3 persona testing
├── FEATURES.md                        # MoSCoW feature list
├── USER-FLOW.md                       # User journey mapping
├── DESIGN.md                          # Visual design direction
├── TECH-STACK.md                      # Technology decisions
├── STRUCTURE.md                       # This file
├── REVIEW.md                          # Phase 6 self-review (post-build)
│
└── app/                               # Application source code
    ├── index.html                     # Vite entry HTML
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── tailwind.config.ts
    ├── eslint.config.js
    ├── .env.example                   # All env vars documented
    ├── .env                           # Local env (gitignored)
    ├── .gitignore
    │
    ├── public/
    │   └── favicon.svg                # ColorCraft favicon
    │
    ├── supabase/
    │   ├── config.toml                # Supabase local config
    │   └── migrations/
    │       ├── 001_users_profiles.sql
    │       ├── 002_palettes.sql
    │       ├── 003_collections.sql
    │       ├── 004_likes_saves.sql
    │       └── 005_rls_policies.sql
    │
    └── src/
        ├── main.tsx                   # App entry point, providers
        ├── App.tsx                    # Router setup
        ├── index.css                  # Tailwind directives, global styles, CSS vars
        │
        ├── components/                # Shared/global components
        │   ├── Layout.tsx             # App shell (nav + main + footer)
        │   ├── Navbar.tsx             # Top navigation bar
        │   ├── Footer.tsx             # Site footer
        │   ├── Logo.tsx               # SVG logo/wordmark component
        │   ├── ThemeToggle.tsx        # Dark mode toggle (Sun/Moon)
        │   ├── CookieConsent.tsx      # GDPR consent banner
        │   ├── Skeleton.tsx           # Reusable skeleton loader
        │   ├── Toast.tsx              # Sonner toast wrapper (if customized)
        │   ├── DevToolsPanel.tsx      # Dev-only floating toolbar
        │   └── icons/                 # Custom SVG icon components (if any beyond Lucide)
        │
        ├── features/                  # Feature-based modules
        │   ├── generator/             # Palette Generator (core feature)
        │   │   ├── GeneratorPage.tsx  # Main generator page
        │   │   ├── SwatchRow.tsx      # Row of color swatches (draggable, lockable)
        │   │   ├── Swatch.tsx         # Single color swatch with picker
        │   │   ├── ColorPicker.tsx    # Custom HSL color picker (canvas-based)
        │   │   ├── ModeToggle.tsx     # Theory | Photo | Mood toggle
        │   │   ├── TheoryControls.tsx # Harmony selector, color count
        │   │   ├── PhotoUpload.tsx    # Photo upload + extraction preview
        │   │   ├── MoodInput.tsx      # Keyword input + mood tags
        │   │   ├── ColorDetails.tsx   # HEX/RGB/HSL/OKLCH display per color
        │   │   ├── AccessibilityPanel.tsx  # WCAG contrast matrix
        │   │   ├── ContrastCell.tsx   # Single cell in contrast matrix
        │   │   ├── ExportPanel.tsx    # CSS/Tailwind/SCSS/JSON export
        │   │   ├── SavePanel.tsx      # Save to collection / publish
        │   │   └── useGenerator.ts    # Zustand store for generator state
        │   │
        │   ├── community/             # Community Feed
        │   │   ├── FeedPage.tsx       # Browse palettes page
        │   │   ├── PaletteCard.tsx    # Palette card in feed grid
        │   │   ├── PaletteDetail.tsx  # Full palette detail page
        │   │   ├── FilterBar.tsx      # Trending/New/Popular + mood tags
        │   │   └── usePalettes.ts     # TanStack Query hooks for feed
        │   │
        │   ├── daily/                 # Daily Palette
        │   │   ├── DailyPage.tsx      # Daily palette display
        │   │   ├── DailyCard.tsx      # Shareable daily palette card
        │   │   └── useDaily.ts        # Daily palette generation logic
        │   │
        │   ├── auth/                  # Authentication
        │   │   ├── AuthModal.tsx      # Login/signup modal
        │   │   ├── AuthCallback.tsx   # OAuth callback handler
        │   │   └── useAuth.ts         # Auth state and methods
        │   │
        │   ├── profile/               # User Profile & Collections
        │   │   ├── ProfilePage.tsx    # User profile view
        │   │   ├── CollectionGrid.tsx # User's palette collections
        │   │   ├── SettingsPage.tsx   # Account settings, delete, export
        │   │   └── useProfile.ts      # Profile data hooks
        │   │
        │   └── landing/               # Landing Page
        │       ├── LandingPage.tsx    # Hero, features, CTA
        │       ├── HeroSection.tsx    # Animated hero with floating swatches
        │       ├── FeaturesSection.tsx # How it works / feature highlights
        │       └── TrendingPreview.tsx # 3 trending palettes from community
        │
        ├── lib/                       # Utilities and core logic
        │   ├── supabase.ts            # Supabase client initialization
        │   ├── colors.ts              # Color conversion (HEX↔RGB↔HSL↔OKLCH)
        │   ├── harmony.ts             # Color theory harmony algorithms
        │   ├── contrast.ts            # WCAG contrast ratio calculation
        │   ├── extraction.ts          # Photo color extraction (Canvas + k-means)
        │   ├── moods.ts               # Mood/keyword → color mapping
        │   ├── export.ts              # Export formatters (CSS, Tailwind, SCSS, JSON)
        │   ├── daily.ts               # Daily palette seed-based generation
        │   ├── color-names.ts         # CSS named color lookup table
        │   └── constants.ts           # App-wide constants
        │
        ├── types/                     # TypeScript type definitions
        │   ├── palette.ts             # Palette, Color, Collection types
        │   ├── user.ts                # User profile types
        │   ├── database.ts            # Supabase generated types
        │   └── export.ts              # Export format types
        │
        ├── illustrations/             # Custom SVG illustration components
        │   ├── EmptyCollection.tsx     # Empty collection state
        │   ├── NoResults.tsx          # No search results
        │   ├── NotFound.tsx           # 404 broken color wheel
        │   ├── ServerError.tsx        # 500 paint splatter
        │   └── HeroSwatches.tsx       # Landing page floating swatches
        │
        └── pages/                     # Route page components (thin wrappers)
            ├── PrivacyPage.tsx        # Privacy policy
            └── NotFoundPage.tsx       # 404 page
```

## Architecture Decisions

### Feature-Based Organization
Components, hooks, and logic are co-located by feature rather than by type. This means `features/generator/` contains everything related to the palette generator — components, hooks, and types specific to that feature. Shared utilities go in `lib/`, shared components in `components/`, and shared types in `types/`.

### State Architecture
```
┌─────────────────────────────────────────────────────┐
│                     App State                        │
│                                                     │
│  ┌─────────────────┐  ┌──────────────────────────┐  │
│  │   Zustand Store  │  │   TanStack Query Cache   │  │
│  │  (Generator)     │  │  (Server Data)           │  │
│  │                  │  │                          │  │
│  │  - colors[]      │  │  - community palettes    │  │
│  │  - locks[]       │  │  - user collections      │  │
│  │  - harmony mode  │  │  - user profile          │  │
│  │  - history stack │  │  - palette details       │  │
│  │  - active mode   │  │  - likes/saves           │  │
│  │  - color count   │  │  - daily palette         │  │
│  └─────────────────┘  └──────────────────────────┘  │
│                                                     │
│  ┌─────────────────────────────────────────────────┐ │
│  │         React useState (Local UI)               │ │
│  │  - modal open/close, form inputs, dropdowns     │ │
│  └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

### Data Flow
```
User Action → Component → Zustand (client state) or TanStack Query (server state)
                              │                              │
                              ▼                              ▼
                         Local state                    Supabase DB
                         (instant UI)                   (persist + sync)
```

### Routing
```
/                    → LandingPage
/generate            → GeneratorPage
/explore             → FeedPage
/explore/:id         → PaletteDetail
/daily               → DailyPage
/profile/:username   → ProfilePage
/settings            → SettingsPage
/privacy             → PrivacyPage
*                    → NotFoundPage
```

## Database Schema (Supabase / PostgreSQL)

### Tables

**profiles** (extends Supabase auth.users)
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK, FK → auth.users) | |
| username | text (unique) | URL-safe, 3-30 chars |
| display_name | text | |
| avatar_url | text | |
| bio | text | Max 160 chars |
| created_at | timestamptz | |

**palettes**
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | |
| creator_id | uuid (FK → profiles) | Nullable for guest palettes |
| colors | jsonb | Array of {hex, name} objects |
| name | text | User-given name |
| tags | text[] | Mood/category tags |
| harmony | text | Generation method used |
| is_public | boolean | Published to community feed |
| likes_count | int | Denormalized for feed sorting |
| saves_count | int | Denormalized for feed sorting |
| created_at | timestamptz | |

**collections**
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | |
| user_id | uuid (FK → profiles) | |
| name | text | Collection name |
| created_at | timestamptz | |

**collection_palettes** (junction table)
| Column | Type | Notes |
|--------|------|-------|
| collection_id | uuid (FK → collections) | |
| palette_id | uuid (FK → palettes) | |
| added_at | timestamptz | |
| PK | (collection_id, palette_id) | |

**likes**
| Column | Type | Notes |
|--------|------|-------|
| user_id | uuid (FK → profiles) | |
| palette_id | uuid (FK → palettes) | |
| created_at | timestamptz | |
| PK | (user_id, palette_id) | |

**saves** (bookmarks)
| Column | Type | Notes |
|--------|------|-------|
| user_id | uuid (FK → profiles) | |
| palette_id | uuid (FK → palettes) | |
| collection_id | uuid (FK → collections) | Nullable (saved without collection) |
| created_at | timestamptz | |
| PK | (user_id, palette_id) | |

### Row Level Security
- **profiles:** Anyone can read. Only owner can update/delete.
- **palettes:** Public palettes readable by all. Only creator can update/delete. Anyone authed can insert.
- **collections:** Only owner can CRUD.
- **likes/saves:** Only authed users can insert. Only owner can delete.

### Indexes
- `palettes(created_at DESC)` — newest feed
- `palettes(likes_count DESC)` — popular feed
- `palettes(creator_id)` — user's palettes
- `palettes USING gin(tags)` — tag filtering
- `collection_palettes(collection_id)` — collection contents
- `likes(palette_id)` — like count queries
