# Promptbook — Project Structure

## Directory Layout

```
projects/promptbook/
├── app/                              # Vite + React application
│   ├── public/
│   │   ├── favicon.ico
│   │   └── og-image.png
│   ├── src/
│   │   ├── main.tsx                  # App entry point
│   │   ├── App.tsx                   # Router + providers setup
│   │   │
│   │   ├── pages/                    # Top-level route components
│   │   │   ├── LandingPage.tsx       # / (public)
│   │   │   ├── AppPage.tsx           # /app (library — main screen)
│   │   │   ├── SignInPage.tsx        # /signin
│   │   │   ├── SignUpPage.tsx        # /signup
│   │   │   ├── PricingPage.tsx       # /pricing
│   │   │   ├── SettingsPage.tsx      # /app/settings
│   │   │   ├── ImportPage.tsx        # /app/import
│   │   │   ├── PublicProfilePage.tsx # /[username] (public)
│   │   │   ├── PrivacyPage.tsx       # /privacy
│   │   │   └── NotFoundPage.tsx      # 404
│   │   │
│   │   ├── features/
│   │   │   ├── library/              # Main prompt library feature
│   │   │   │   ├── LibraryView.tsx          # Two-pane layout wrapper
│   │   │   │   ├── Sidebar.tsx              # Left sidebar: tags, filters
│   │   │   │   ├── PromptGrid.tsx           # Grid/list of prompt cards
│   │   │   │   ├── PromptCard.tsx           # Individual prompt card + copy button
│   │   │   │   ├── SearchBar.tsx            # Cmd+K search (Fuse.js)
│   │   │   │   ├── NewPromptButton.tsx      # Floating action button
│   │   │   │   ├── PromptModal.tsx          # Create/edit prompt modal
│   │   │   │   └── EmptyLibrary.tsx         # Empty state (SVG + CTA)
│   │   │   │
│   │   │   ├── search/
│   │   │   │   ├── SearchModal.tsx          # Cmd+K modal with instant results
│   │   │   │   └── useSearch.ts             # Fuse.js search hook
│   │   │   │
│   │   │   ├── import/
│   │   │   │   ├── ImportDropzone.tsx       # Drag-and-drop file upload
│   │   │   │   ├── CSVColumnMapper.tsx      # Map CSV columns to prompt fields
│   │   │   │   ├── ImportPreview.tsx        # Preview table before import
│   │   │   │   └── useImport.ts             # Import processing logic
│   │   │   │
│   │   │   ├── public-profile/
│   │   │   │   ├── ProfileHeader.tsx        # Name, bio, prompt count
│   │   │   │   └── PublicPromptList.tsx     # Read-only prompts with copy
│   │   │   │
│   │   │   └── pricing/
│   │   │       └── PricingCards.tsx         # Pro vs Free comparison
│   │   │
│   │   ├── components/               # Shared UI components
│   │   │   ├── ui/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Badge.tsx            # Tag chips, model badges
│   │   │   │   ├── Modal.tsx            # Reusable modal shell
│   │   │   │   ├── Skeleton.tsx         # Loading skeleton shapes
│   │   │   │   └── Toast.tsx            # Copy success, save notifications
│   │   │   ├── layout/
│   │   │   │   ├── AppShell.tsx         # Auth-gated app layout (sidebar + content)
│   │   │   │   ├── Navbar.tsx           # Landing page nav
│   │   │   │   └── Footer.tsx           # Landing page footer
│   │   │   ├── illustrations/
│   │   │   │   ├── Logo.tsx             # PromptBook logo SVG component
│   │   │   │   ├── EmptyLibraryIllustration.tsx
│   │   │   │   ├── NoSearchResults.tsx
│   │   │   │   └── NotFoundPage.tsx
│   │   │   └── gdpr/
│   │   │       └── CookieConsent.tsx    # Slide-up banner, equal buttons
│   │   │
│   │   ├── lib/
│   │   │   ├── supabase.ts              # Supabase browser client
│   │   │   ├── search.ts                # Fuse.js configuration
│   │   │   ├── storage.ts               # localStorage prompt CRUD (guest mode)
│   │   │   ├── stripe.ts                # Stripe client-side utils
│   │   │   └── utils.ts                 # clsx, formatters
│   │   │
│   │   ├── store/
│   │   │   ├── auth.store.ts            # Current user, session state
│   │   │   ├── ui.store.ts              # Sidebar open, dark mode, filter state
│   │   │   └── library.store.ts         # Active filters, sort order
│   │   │
│   │   ├── hooks/
│   │   │   ├── useAuth.ts               # Supabase auth + session init
│   │   │   ├── usePrompts.ts            # TanStack Query: fetch all prompts
│   │   │   ├── useMutatePrompt.ts       # Create, update, delete prompt mutations
│   │   │   ├── useTags.ts               # Fetch + manage tags
│   │   │   └── useSubscription.ts       # Current Pro/free status
│   │   │
│   │   └── types/
│   │       ├── database.types.ts        # Supabase-generated types
│   │       ├── prompt.types.ts          # Prompt, Tag, PromptWithTags interfaces
│   │       └── user.types.ts            # UserProfile, SubscriptionTier
│   │
│   ├── supabase/
│   │   ├── config.toml
│   │   └── migrations/
│   │       └── 0001_initial.sql         # All tables + RLS policies
│   │
│   ├── .env.example
│   ├── vite.config.ts
│   ├── tailwind.config.ts              # pb color palette, fonts
│   ├── tsconfig.json                   # strict: true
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
└── REVIEW.md                           # Phase 6
```

---

## Key Implementation Notes

### Guest Mode (localStorage)
- `lib/storage.ts` mirrors the Supabase API but uses localStorage
- On app load: check if user is logged in (Supabase session) → if not, use localStorage mode
- On account creation: call `migrateLocalPromptsToCloud(localPrompts)` → bulk insert to Supabase
- The `usePrompts` hook abstracts this: returns localStorage prompts OR Supabase prompts depending on auth state

### Cmd+K Search
- Global keyboard listener in `App.tsx`
- `Cmd+K` → opens `SearchModal.tsx` overlay
- `Fuse.js` fuzzy searches the TanStack Query cached prompts array
- Arrow keys navigate results, Enter copies the selected prompt
- ESC closes

### Copy Flow
- `PromptCard.tsx` has Copy button
- `navigator.clipboard.writeText(prompt.body)` — async
- On success: button icon swaps to `CheckIcon` (lucide) for 1.5 seconds
- Increment `copy_count` in Supabase (fire-and-forget mutation, no blocking)

### Pro Gate
- `useSubscription` hook returns `{ tier: 'free' | 'pro', promptCount: number }`
- `useMutatePrompt.create()` checks: if tier is 'free' and promptCount >= 50 → show upgrade modal instead of saving
- Upgrade modal: `PricingCards.tsx` in a modal with "Close" option

---

## Phase 4 Gate Checklist

- [x] MVP delivers clear, tangible value (fast prompt access, one-click copy) that daily AI users would recommend
- [x] Revenue model realistic: Pro at $4/mo, 3% conversion, break-even at ~300 paying users
- [x] Defensible angle: personal-first (not marketplace), beautiful dark UI, instant search, cross-tool tagging
- [x] MVP scope achievable: CRUD + search + tags + import/export + Stripe + accounts = realistic in 5-8 dev sessions
- [x] Tech stack realistic: Vite + React + Supabase + Stripe — all proven, well-documented
- [x] Safety checklist:
  - [x] Minimal data collection (prompts + email only)
  - [x] Privacy policy planned
  - [x] Cookie consent planned (equal buttons)
  - [x] Analytics deferred until consent
  - [x] Delete account + data export (JSON export = data portability)
  - [x] Input sanitization (prompt body, title)
  - [x] Supabase Auth (established library)
  - [x] RLS policies on prompts table
  - [x] Rate limiting on create/import endpoints
  - [x] HTTPS (Vercel enforced)
  - [x] Stripe webhook signature verification
  - [x] No secrets in client code (VITE_SUPABASE_ANON_KEY is public by design)

**VERDICT: PASS — Ready for Selection Gate comparison**
