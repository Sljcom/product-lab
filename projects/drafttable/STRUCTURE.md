# Project Structure: DraftTable

## Directory Layout

```
projects/drafttable/app/
├── public/
│   └── favicon.svg
│
├── src/
│   ├── main.tsx                          # App entry point
│   ├── App.tsx                           # Root component, router setup
│   ├── index.css                         # TailwindCSS imports
│   │
│   ├── components/                       # Shared, reusable components
│   │   ├── ui/                           # Primitive UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Spinner.tsx
│   │   │   └── Toast.tsx
│   │   ├── layout/                       # Layout components
│   │   │   ├── AppLayout.tsx             # Authenticated app shell (sidebar + main)
│   │   │   ├── Sidebar.tsx               # Campaign nav sidebar
│   │   │   ├── Header.tsx                # Top bar with user menu
│   │   │   └── MarketingLayout.tsx       # Landing/pricing page layout
│   │   ├── CookieConsent.tsx             # GDPR cookie consent banner
│   │   └── GenerationCounter.tsx         # Free tier usage counter
│   │
│   ├── features/                         # Feature modules (co-located)
│   │   ├── auth/
│   │   │   ├── AuthPage.tsx              # Login/signup page
│   │   │   ├── AuthCallback.tsx          # OAuth callback handler
│   │   │   ├── useAuth.ts               # Auth hook (login, logout, session)
│   │   │   └── AuthGuard.tsx             # Protected route wrapper
│   │   │
│   │   ├── campaigns/
│   │   │   ├── CampaignListPage.tsx      # All campaigns view
│   │   │   ├── CampaignCard.tsx          # Campaign card in list
│   │   │   ├── CreateCampaignPage.tsx    # New campaign onboarding flow
│   │   │   ├── CampaignDashboard.tsx     # Campaign overview + quick-generate
│   │   │   ├── CampaignSettings.tsx      # Edit campaign details
│   │   │   ├── useCampaigns.ts          # Campaign CRUD hooks
│   │   │   └── campaignTypes.ts          # Campaign interfaces
│   │   │
│   │   ├── generators/
│   │   │   ├── GeneratorLayout.tsx       # Shared generator page layout
│   │   │   ├── NpcGenerator.tsx          # NPC generation form + results
│   │   │   ├── EncounterGenerator.tsx    # Encounter generation
│   │   │   ├── LootGenerator.tsx         # Loot/treasure generation
│   │   │   ├── RecapGenerator.tsx        # Session recap generation
│   │   │   ├── HookGenerator.tsx         # Plot hook generation
│   │   │   ├── GenerationResult.tsx      # Shared result card component
│   │   │   ├── useGenerate.ts           # AI generation hook
│   │   │   └── generatorTypes.ts         # Generation interfaces
│   │   │
│   │   ├── library/
│   │   │   ├── ContentLibrary.tsx        # Browse/search all content
│   │   │   ├── NpcDetail.tsx             # Individual NPC view/edit
│   │   │   ├── EncounterDetail.tsx       # Individual encounter view/edit
│   │   │   ├── ContentCard.tsx           # Generic content card
│   │   │   ├── useLibrary.ts            # Content library queries
│   │   │   └── libraryTypes.ts           # Library interfaces
│   │   │
│   │   ├── subscription/
│   │   │   ├── PricingPage.tsx           # Plan comparison + upgrade CTAs
│   │   │   ├── SubscriptionManager.tsx   # Current plan, billing, cancel
│   │   │   ├── UpgradePrompt.tsx         # Inline upgrade nudge
│   │   │   ├── useSubscription.ts       # Subscription state hook
│   │   │   └── subscriptionTypes.ts      # Subscription interfaces
│   │   │
│   │   └── settings/
│   │       ├── SettingsPage.tsx           # Account settings tabs
│   │       ├── ProfileSettings.tsx       # Name, email, password
│   │       ├── PrivacySettings.tsx       # Cookie prefs, data handling
│   │       ├── DataExport.tsx            # Export all data as JSON
│   │       └── DeleteAccount.tsx         # Account deletion flow
│   │
│   ├── pages/                            # Static/marketing pages
│   │   ├── LandingPage.tsx               # Public landing page
│   │   ├── PrivacyPolicy.tsx             # GDPR privacy policy
│   │   └── TermsOfService.tsx            # Legal terms
│   │
│   ├── lib/                              # Utilities and services
│   │   ├── supabase.ts                   # Supabase client init
│   │   ├── api.ts                        # API helper functions
│   │   ├── stripe.ts                     # Stripe client helpers
│   │   └── constants.ts                  # App-wide constants
│   │
│   ├── stores/                           # Zustand global stores
│   │   ├── authStore.ts                  # User auth state
│   │   ├── campaignStore.ts              # Active campaign context
│   │   └── uiStore.ts                    # UI state (sidebar, modals)
│   │
│   └── types/                            # Shared type definitions
│       ├── database.ts                   # Supabase DB types (generated)
│       ├── gameSystem.ts                 # D&D 5e / PF2e type definitions
│       ├── generation.ts                 # AI generation request/response types
│       └── user.ts                       # User/subscription types
│
├── api/                                  # Vercel serverless functions
│   ├── generate.ts                       # AI generation endpoint (proxies to Claude/GPT)
│   ├── stripe-webhook.ts                # Stripe webhook handler
│   └── export-data.ts                   # Data export endpoint
│
├── supabase/
│   └── migrations/                       # Database migration files
│       ├── 001_create_users.sql
│       ├── 002_create_campaigns.sql
│       ├── 003_create_generations.sql
│       └── 004_create_subscriptions.sql
│
├── .env.local                            # Local environment variables (gitignored)
├── .env.example                          # Template for env vars
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vercel.json                           # Vercel deployment config
└── README.md                             # Setup and run instructions
```

## Key Architectural Patterns

### 1. Feature-Based Organization
Each feature module (auth, campaigns, generators, library, subscription, settings) contains its own:
- Page components
- Feature-specific components
- Custom hooks
- Type definitions

This keeps related code co-located and makes features easy to find and modify.

### 2. Component Conventions
Following CLAUDE.md rules:
- Props interface directly above each component
- Object props with destructuring
- Functional components only
- TailwindCSS + clsx for styling

### 3. Data Flow
```
UI Component → Custom Hook → TanStack Query → Supabase/API
                    ↑
              Zustand Store (for cross-component state)
```

### 4. AI Generation Flow
```
User clicks "Generate" in GeneratorPage
  → useGenerate hook calls /api/generate
    → Edge function loads campaign context from Supabase
    → Constructs prompt with context + user request
    → Calls Claude API
    → Validates response with Zod
    → Saves generation to Supabase
    → Returns structured content to client
  → GenerationResult renders the output
  → User can Save / Regenerate / Edit / Copy
```

### 5. Auth Flow
```
User clicks "Sign Up" → Supabase Auth (Google OAuth or email)
  → Auth callback → Create/update user profile in DB
  → AuthGuard checks session on protected routes
  → JWT token stored by Supabase client
  → Auth state in Zustand store
```

## Database Schema Overview

### users
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | Supabase auth user ID |
| email | text | User email |
| display_name | text | Display name |
| subscription_tier | text | 'free' / 'pro' / 'team' |
| stripe_customer_id | text | Stripe customer reference |
| daily_generation_count | int | Today's generation count |
| daily_generation_reset | timestamp | When to reset counter |
| created_at | timestamp | Account creation |

### campaigns
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | Campaign ID |
| user_id | uuid (FK) | Owner |
| name | text | Campaign name |
| game_system | text | 'dnd5e' / 'pf2e' / 'generic' |
| party_size | int | Number of players |
| party_level | int | Average party level |
| party_classes | text[] | Class list (optional) |
| world_description | text | World/setting description |
| tone | text | Campaign tone |
| context_json | jsonb | Campaign memory (NPCs, locations, factions, events) |
| created_at | timestamp | |
| updated_at | timestamp | |

### generations
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | Generation ID |
| campaign_id | uuid (FK) | Belongs to campaign |
| user_id | uuid (FK) | Owner |
| type | text | 'npc' / 'encounter' / 'loot' / 'recap' / 'hook' |
| input_params | jsonb | What the user requested |
| content | jsonb | Generated content (structured) |
| is_saved | boolean | User saved this to library |
| created_at | timestamp | |

### subscriptions
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | |
| user_id | uuid (FK) | |
| stripe_subscription_id | text | Stripe sub reference |
| plan | text | 'pro' / 'team' |
| status | text | 'active' / 'canceled' / 'past_due' |
| current_period_end | timestamp | When billing period ends |
| created_at | timestamp | |
