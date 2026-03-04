# Project Structure: PaletteSnap

## Directory Layout

```
projects/palette-snap/
├── README.md                          # Project overview and status
├── MARKET-ANALYSIS.md                 # Phase 2 research
├── MONETIZATION.md                    # Revenue plan
├── PERSONAS.md                        # Phase 3 personas
├── FEATURES.md                        # Phase 4 MoSCoW features
├── USER-FLOW.md                       # Phase 4 user journeys
├── DESIGN.md                          # Phase 4 visual direction
├── TECH-STACK.md                      # Phase 4 technology choices
├── STRUCTURE.md                       # This file
├── REVIEW.md                          # Phase 6 review (created in Phase 6)
│
├── supabase/                          # Supabase local config + migrations
│   ├── config.toml                    # Supabase project config
│   └── migrations/
│       ├── 001_init.sql               # Core schema: brand_kits, one_time_purchases
│       └── 002_rls.sql                # Row Level Security policies
│
└── app/                               # React + Vite application
    ├── package.json
    ├── tsconfig.json                  # strict: true
    ├── vite.config.ts
    ├── tailwind.config.ts             # Extended with brand colors/fonts
    ├── .env.example                   # All env vars documented
    ├── .env                           # Generated from .env.example (gitignored)
    ├── .gitignore
    ├── index.html                     # Root HTML with font preconnect
    │
    └── src/
        ├── main.tsx                   # App entry point
        ├── App.tsx                    # Router setup + QueryClient + AuthProvider
        │
        ├── components/                # Shared, reusable components
        │   ├── Logo.tsx               # SVG logo + wordmark component
        │   ├── CookieConsent.tsx      # GDPR cookie consent banner
        │   ├── DevToolsPanel.tsx      # Dev-only floating toolbar
        │   ├── ColorSwatch.tsx        # Individual color swatch with hex code
        │   ├── FontPairingCard.tsx    # Font pairing option selector card
        │   ├── BrandCard.tsx          # The output brand card (live preview)
        │   ├── BrandCardCanvas.tsx    # Canvas renderer for PNG export
        │   ├── UploadZone.tsx         # Drag & drop / click upload zone
        │   ├── AestheticTagSelector.tsx # 5 mood preset tag buttons
        │   ├── PricingCard.tsx        # Pricing tier display card
        │   ├── ProBadge.tsx           # Pro subscription status badge
        │   └── illustrations/
        │       ├── HeroIllustration.tsx   # Hero section abstract graphic
        │       ├── EmptyKits.tsx          # Empty state for no saved kits
        │       ├── NotFound.tsx           # 404 illustration
        │       └── DownloadSuccess.tsx    # Success state after download
        │
        ├── pages/                     # Route-level components
        │   ├── LandingPage.tsx        # / — homepage + upload zone
        │   ├── ResultsPage.tsx        # /kit — brand kit results + controls
        │   ├── DashboardPage.tsx      # /dashboard — saved kits list
        │   ├── SettingsPage.tsx       # /settings — account settings
        │   ├── PricingPage.tsx        # /pricing — pricing details
        │   ├── LoginPage.tsx          # /login
        │   ├── SignupPage.tsx         # /signup
        │   ├── PrivacyPage.tsx        # /privacy
        │   ├── AboutPage.tsx          # /about
        │   └── NotFoundPage.tsx       # /* — 404
        │
        ├── features/                  # Feature-specific code (co-located)
        │   ├── color-extraction/
        │   │   ├── useColorExtraction.ts     # Hook: image → palette
        │   │   ├── colorRoleAssigner.ts      # palette → primary/secondary/accent/neutrals
        │   │   ├── colorUtils.ts             # rgb→hex, hex→hsl, contrast ratio
        │   │   └── types.ts                  # ExtractedPalette, ColorRole interfaces
        │   │
        │   ├── font-pairing/
        │   │   ├── fontPairings.json         # Curated 50 font pairings dataset
        │   │   ├── fontPairingEngine.ts      # aesthetic → top 3 pairings
        │   │   ├── useFontLoader.ts          # Hook: dynamically inject Google Font links
        │   │   └── types.ts                  # FontPairing interface
        │   │
        │   ├── brand-kit/
        │   │   ├── useBrandKit.ts            # Main state hook: all kit state
        │   │   ├── brandKitStore.ts          # Zustand store for current kit
        │   │   ├── shareableUrl.ts           # Encode/decode kit in URL query params
        │   │   └── types.ts                  # BrandKit, SavedKit interfaces
        │   │
        │   ├── brand-card-export/
        │   │   ├── useCardExport.ts          # Hook: trigger PNG/PDF download
        │   │   ├── cardRenderer.ts           # Canvas 2D API renderer
        │   │   └── types.ts                  # CardExportOptions interface
        │   │
        │   ├── auth/
        │   │   ├── AuthProvider.tsx          # Context: user session state
        │   │   ├── useAuth.ts                # Hook: login, logout, session
        │   │   ├── LoginForm.tsx             # Login form component
        │   │   ├── SignupForm.tsx            # Sign up form component
        │   │   └── ProtectedRoute.tsx        # Route guard for authenticated pages
        │   │
        │   ├── saved-kits/
        │   │   ├── useSavedKits.ts           # TanStack Query: fetch/save/delete kits
        │   │   ├── KitCard.tsx               # Dashboard kit grid card
        │   │   └── KitGrid.tsx               # Dashboard kit list/grid layout
        │   │
        │   └── payments/
        │       ├── useStripe.ts              # Stripe checkout flow hook
        │       ├── OneTimePurchaseModal.tsx  # $4.99 one-time payment modal
        │       └── ProUpgradeModal.tsx       # Pro subscription modal
        │
        ├── lib/                       # Utility libraries and configs
        │   ├── supabase.ts            # Supabase client singleton
        │   ├── stripe.ts              # Stripe.js loader
        │   ├── queryClient.ts         # TanStack Query client config
        │   └── analytics.ts           # Plausible analytics (consent-gated)
        │
        ├── hooks/                     # Cross-feature hooks
        │   ├── useConsent.ts          # Cookie consent state
        │   └── useLocalKitHistory.ts  # localStorage recent kits (no account)
        │
        ├── types/                     # Global TypeScript interfaces
        │   └── supabase.ts            # Generated Supabase DB types
        │
        └── styles/
            └── globals.css            # Tailwind base + custom CSS variables
```

---

## Key Architectural Decisions

### 1. Feature-based structure (not page-based)
Code is organized by feature domain (`color-extraction/`, `font-pairing/`, `brand-kit/`), not by type (`hooks/`, `utils/`, `components/`). Each feature folder contains everything needed: hook, utility functions, types, and feature-specific UI components. Shared things go in `components/` or `lib/`.

### 2. Zustand for current kit state
The "current kit being edited" (extracted palette, selected fonts, aesthetic tag, brand name, image preview) lives in a Zustand store (`brandKitStore.ts`). This is accessed by multiple components (controls panel, preview panel, export buttons) without prop drilling. TanStack Query handles the server-side saved kits separately.

### 3. Client-side color extraction, server-side saving
All color extraction and brand card rendering is done in the browser — no images or processing goes through the server. Supabase is only used to save/retrieve named kit configurations (JSON blobs of palette + fonts).

### 4. Shareable URLs without accounts
A kit can be shared via URL without any account. The `shareableUrl.ts` utility encodes the palette (colors as hex strings), aesthetic tag, and font pairing IDs into base64 URL params. Decoding on load restores the exact kit state. Max URL length ~500 chars.

### 5. Edge Functions for Stripe webhooks
Stripe webhooks hit a Supabase Edge Function (deployed alongside the database). This avoids needing a separate server. The Edge Function verifies the webhook signature, then updates the `users` table with Pro status.

---

## Routing Structure

```
/                   LandingPage        (upload zone, hero, pricing preview)
/kit                ResultsPage        (brand kit results, editable, downloadable)
/dashboard          DashboardPage      (requires auth — saved kits grid)
/settings           SettingsPage       (requires auth — account management)
/pricing            PricingPage        (public — full pricing + FAQ)
/login              LoginPage          (public)
/signup             SignupPage         (public)
/privacy            PrivacyPage        (public)
/about              AboutPage          (public)
/*                  NotFoundPage       (404)
```

---

## Data Flow: Core Feature

```
User drops image
    ↓
UploadZone.tsx receives File object
    ↓
useColorExtraction() hook
    ↓
color-thief.js → 7 RGB colors
    ↓
colorRoleAssigner.ts → assigns Primary/Secondary/Accent/Neutral roles
    ↓
brandKitStore.update(palette)
    ↓
fontPairingEngine.ts → filters fontPairings.json by aesthetic tag
    ↓
useFontLoader() → injects Google Font <link> tags
    ↓
BrandCard.tsx re-renders (reactive to Zustand store)
    ↓
User clicks Download PNG
    ↓
cardRenderer.ts → Canvas 2D API → canvas.toBlob() → download
```

---

## Supabase Schema

```sql
-- brand_kits table
CREATE TABLE brand_kits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT 'Untitled Brand Kit',
  palette_json JSONB NOT NULL,  -- {primary, secondary, accent, neutralLight, neutralDark}
  fonts_json JSONB NOT NULL,    -- {heading, body, headingWeight, bodyWeight}
  aesthetic_tag TEXT,           -- 'warm-artisan' | 'minimal-tech' | etc.
  brand_name TEXT,              -- optional user-entered brand name
  source_image_hash TEXT,       -- SHA-256 of source image for dedup (not the image itself)
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- one_time_purchases table
CREATE TABLE one_time_purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  stripe_payment_intent_id TEXT UNIQUE NOT NULL,
  kit_snapshot_json JSONB NOT NULL,  -- full kit snapshot at purchase time
  downloaded_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add Pro status to users via user_metadata or a profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  is_pro BOOLEAN DEFAULT FALSE,
  stripe_customer_id TEXT,
  pro_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Phase 5 Build Order

1. **Project setup:** Vite + React + TypeScript + TailwindCSS + Supabase CLI init
2. **Visual identity:** tailwind.config.ts, globals.css, Logo.tsx, fonts
3. **Shell:** App.tsx router, layout wrapper, CookieConsent.tsx, DevToolsPanel.tsx
4. **Color extraction feature:** useColorExtraction, colorRoleAssigner, ColorSwatch.tsx
5. **Font pairing feature:** fontPairings.json, fontPairingEngine, useFontLoader
6. **Zustand store:** brandKitStore.ts + useBrandKit hook
7. **Landing page:** LandingPage.tsx with UploadZone + AestheticTagSelector
8. **Results page:** ResultsPage.tsx with split panel (controls + BrandCard preview)
9. **PNG export:** cardRenderer.ts + BrandCardCanvas.tsx + download flow
10. **Auth:** AuthProvider, LoginPage, SignupPage, ProtectedRoute
11. **Saved kits:** Supabase migrations, useSavedKits, DashboardPage, KitCard, KitGrid
12. **Payments:** Stripe checkout, OneTimePurchaseModal, ProUpgradeModal, webhook Edge Function
13. **Supporting pages:** PricingPage, SettingsPage (delete account, export data), PrivacyPage, AboutPage, 404
14. **Illustrations:** HeroIllustration, EmptyKits, NotFound, DownloadSuccess
15. **Final polish:** animations, micro-interactions, responsive testing, TypeScript check
