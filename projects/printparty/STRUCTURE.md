# PrintParty — Project Structure

## Directory Layout

```
projects/printparty/
├── app/                          # Next.js application
│   ├── public/
│   │   ├── favicon.ico
│   │   └── og-image.png          # OpenGraph image for social sharing
│   ├── src/
│   │   ├── app/                  # Next.js App Router
│   │   │   ├── layout.tsx        # Root layout (fonts, providers, cookie consent)
│   │   │   ├── page.tsx          # Landing page (/)
│   │   │   ├── create/
│   │   │   │   └── page.tsx      # Generator (/create?theme=...)
│   │   │   ├── packs/
│   │   │   │   ├── page.tsx      # Packs gallery (/packs)
│   │   │   │   └── [theme]/
│   │   │   │       └── page.tsx  # Individual pack (/packs/minecraft)
│   │   │   ├── pricing/
│   │   │   │   └── page.tsx      # Pricing (/pricing)
│   │   │   ├── dashboard/
│   │   │   │   ├── page.tsx      # User dashboard (/dashboard)
│   │   │   │   └── lists/
│   │   │   │       └── [id]/
│   │   │   │           └── page.tsx  # Edit saved list
│   │   │   ├── signin/
│   │   │   │   └── page.tsx      # Sign in (/signin)
│   │   │   ├── signup/
│   │   │   │   └── page.tsx      # Sign up (/signup)
│   │   │   ├── privacy/
│   │   │   │   └── page.tsx      # Privacy policy (/privacy)
│   │   │   ├── api/
│   │   │   │   ├── generate/
│   │   │   │   │   └── route.ts  # POST /api/generate — generate bingo/word search data
│   │   │   │   └── webhooks/
│   │   │   │       └── stripe/
│   │   │   │           └── route.ts  # POST /api/webhooks/stripe
│   │   │   └── not-found.tsx     # Custom 404 page
│   │   │
│   │   ├── components/           # Shared UI components
│   │   │   ├── ui/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Badge.tsx
│   │   │   │   ├── Skeleton.tsx
│   │   │   │   └── Toggle.tsx
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── Container.tsx
│   │   │   ├── illustrations/
│   │   │   │   ├── Logo.tsx           # PrintParty logo SVG
│   │   │   │   ├── HeroIllustration.tsx  # Landing page hero
│   │   │   │   ├── GeneratorEmpty.tsx    # Generator empty state
│   │   │   │   ├── DashboardEmpty.tsx    # No saved lists state
│   │   │   │   └── NotFoundBalloon.tsx   # 404 page illustration
│   │   │   └── gdpr/
│   │   │       └── CookieConsent.tsx
│   │   │
│   │   ├── features/             # Feature-specific components (co-located)
│   │   │   ├── generator/
│   │   │   │   ├── GeneratorPage.tsx      # Main generator container
│   │   │   │   ├── ThemeInput.tsx         # Theme search input + chips
│   │   │   │   ├── GeneratorSidebar.tsx   # Customization options
│   │   │   │   ├── PrintablePreview.tsx   # Live preview component
│   │   │   │   ├── BingoCard.tsx          # Rendered bingo card component
│   │   │   │   ├── WordSearch.tsx         # Rendered word search component
│   │   │   │   ├── PrintView.tsx          # Print-optimized layout (CSS @media print)
│   │   │   │   ├── WordListEditor.tsx     # Custom word input UI
│   │   │   │   └── GenerationLimitBanner.tsx  # "You've used 5 free..." message
│   │   │   ├── packs/
│   │   │   │   ├── PacksGallery.tsx       # Grid of available packs
│   │   │   │   ├── PackCard.tsx           # Single pack preview card
│   │   │   │   └── PackDetail.tsx         # Pack purchase page content
│   │   │   ├── pricing/
│   │   │   │   └── PricingCards.tsx       # Teacher Pro pricing comparison
│   │   │   └── dashboard/
│   │   │       ├── DashboardPage.tsx
│   │   │       ├── WordListCard.tsx
│   │   │       └── SubscriptionStatus.tsx
│   │   │
│   │   ├── lib/                  # Utilities and core logic
│   │   │   ├── supabase.ts       # Supabase client (browser + server)
│   │   │   ├── stripe.ts         # Stripe server-side client
│   │   │   ├── generators/
│   │   │   │   ├── bingo.ts      # Bingo card generation algorithm
│   │   │   │   ├── wordsearch.ts # Word search placement algorithm
│   │   │   │   └── themes.ts     # Theme word banks (per-theme vocabulary)
│   │   │   ├── constants.ts      # Theme slugs, pricing, limits
│   │   │   └── utils.ts          # clsx helper, formatters
│   │   │
│   │   ├── store/
│   │   │   └── generator.store.ts  # Zustand: current theme, words, options
│   │   │
│   │   ├── hooks/
│   │   │   ├── useAuth.ts          # Current user + session
│   │   │   ├── useWordLists.ts     # TanStack Query: saved word lists
│   │   │   └── useSubscription.ts  # Current subscription tier/status
│   │   │
│   │   └── types/
│   │       ├── database.types.ts   # Supabase-generated types
│   │       ├── generator.types.ts  # BingoCard, WordSearch, GeneratorConfig
│   │       ├── pack.types.ts       # PremiumPack, PackTheme
│   │       └── user.types.ts       # UserProfile, SubscriptionTier
│   │
│   ├── supabase/
│   │   ├── config.toml           # Local Supabase config
│   │   └── migrations/
│   │       └── 0001_initial.sql  # Profiles, word_lists, pack_purchases, consent_log
│   │
│   ├── .env.example              # All required vars with local defaults
│   ├── next.config.ts
│   ├── tailwind.config.ts        # Brand colors, fonts, custom tokens
│   ├── tsconfig.json
│   └── package.json
│
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md
└── REVIEW.md                     # Created in Phase 6
```

---

## Key Algorithm Files

### `lib/generators/bingo.ts`
- Input: `string[]` (24-25 words), options (grid size, free space)
- Output: `BingoCard` — 2D array of `BingoCell` objects with word, position, isFreeSpace
- Shuffle algorithm: Fisher-Yates on word array before grid fill
- Multiple calls with same words produce different layouts (key for classroom packs)

### `lib/generators/wordsearch.ts`
- Input: `string[]` (up to 20 words), options (grid size, difficulty)
- Output: `WordSearch` — 2D char grid, list of placed words with start/end coords
- Placement algorithm: try each word in random direction, backtrack if no space
- Fill remaining cells with random A-Z letters

### `lib/generators/themes.ts`
- A lookup object: `ThemeSlug → string[]` (list of theme-appropriate words)
- ~20-30 themes at launch (unicorn, Minecraft, dinosaur, etc.)
- Each theme: 30-40 words (more than needed so random selection provides variety)

---

## API Routes

### `POST /api/generate`
- Request: `{ type: 'bingo' | 'wordsearch', theme?: string, customWords?: string[], options: GeneratorOptions }`
- Response: `{ card: BingoCard | WordSearch }`
- Rate limited: 5 requests/hour for anonymous users (Vercel rate limiting middleware)
- Validates word list length and sanitizes input

### `POST /api/webhooks/stripe`
- Handles: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
- Verifies Stripe webhook signature
- Updates Supabase profiles and pack_purchases tables

---

## Component Conventions

- Props interface **directly above** component function
- Destructure props in function signature
- `clsx` for conditional classes (never string concatenation)
- Shared components export from `components/ui/index.ts` (barrel file)
- Feature components are NOT exported via barrel — import directly

---

## Phase 4 Gate Checklist

- [x] MVP delivers clear, tangible value (instant themed printables) that users would recommend or pay for
- [x] Revenue model is realistic (Teacher Pro subscription + premium packs, break-even at 250 subscribers)
- [x] Defensible angle: modern design + themed matching sets + mobile-first vs. 2010-era competitors
- [x] MVP scope is achievable: bingo + word search generator + accounts + packs + stripe = well-defined scope
- [x] Tech stack is realistic: Next.js + Supabase + Stripe + browser PDF = proven stack, no unknowns
- [x] Safety checklist addressed:
  - [x] No unnecessary data collection
  - [x] Privacy policy planned (/privacy)
  - [x] Cookie consent planned (Accept + Reject)
  - [x] Analytics deferred until consent
  - [x] Delete account + data export planned
  - [x] Input sanitization (word list inputs)
  - [x] Auth via Supabase (established library)
  - [x] Rate limiting on API routes
  - [x] HTTPS (Vercel enforced)
  - [x] No secrets in client code
  - [x] Stripe webhook signature verification
  - [x] SQL injection: Supabase parameterized queries

**VERDICT: PASS — Ready for Selection Gate comparison**
