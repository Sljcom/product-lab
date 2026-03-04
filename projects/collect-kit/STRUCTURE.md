# Project Structure: CollectKit

## Directory Layout

```
projects/collect-kit/
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md
├── REVIEW.md                   (Phase 6)
└── app/                        (Phase 5 — React + Vite app)
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    ├── tsconfig.app.json
    ├── index.html
    ├── tailwind.config.ts      (or @theme in index.css for v4)
    ├── .env.example
    ├── .env                    (gitignored)
    ├── .gitignore
    ├── supabase/
    │   ├── config.toml
    │   └── migrations/
    │       ├── 001_init.sql    (profiles, collection_items, wishlist_items)
    │       ├── 002_trades.sql  (trade_interests)
    │       ├── 003_rls.sql     (row level security policies)
    │       ├── 004_storage.sql (items bucket setup)
    │       └── 005_stripe.sql  (subscriptions table)
    └── src/
        ├── main.tsx            (app entry, font imports)
        ├── App.tsx             (Router + QueryClient + Auth init)
        ├── index.css           (Tailwind @theme + global styles)
        │
        ├── lib/
        │   ├── supabase.ts     (Supabase client, DEMO_MODE handling)
        │   ├── stripe.ts       (loadStripe helper)
        │   └── consent.ts      (cookie consent localStorage utils)
        │
        ├── types/
        │   ├── collection.ts   (CollectionItem, WishlistItem interfaces)
        │   ├── profile.ts      (Profile, PublicProfile interfaces)
        │   ├── trade.ts        (TradeInterest interface)
        │   └── subscription.ts (Subscription, ProStatus)
        │
        ├── stores/
        │   ├── useAuthStore.ts     (Zustand: session, profile, isPro)
        │   └── useCollectionStore.ts (Zustand: filters, view mode)
        │
        ├── hooks/
        │   ├── useCollection.ts    (TanStack Query: fetch/mutate collection items)
        │   ├── useProfile.ts       (TanStack Query: fetch public/own profile)
        │   ├── useTradesFeed.ts    (TanStack Query: fetch for-trade items)
        │   ├── useWishlist.ts      (TanStack Query: wishlist CRUD)
        │   └── useSubscription.ts  (check Pro status, trigger checkout)
        │
        ├── components/
        │   ├── ui/                 (shared, reusable primitives)
        │   │   ├── Button.tsx
        │   │   ├── Input.tsx
        │   │   ├── Badge.tsx       (For Trade, Pro, Category badges)
        │   │   ├── Modal.tsx
        │   │   ├── Toast.tsx
        │   │   ├── Skeleton.tsx    (loading skeleton primitives)
        │   │   ├── CategoryPills.tsx
        │   │   └── ValueDisplay.tsx (price with gain/loss indicator)
        │   │
        │   ├── layout/
        │   │   ├── NavBar.tsx      (top nav: logo, search, avatar)
        │   │   ├── Sidebar.tsx     (desktop left nav)
        │   │   ├── BottomNav.tsx   (mobile bottom tab bar)
        │   │   └── AppLayout.tsx   (Outlet wrapper with nav)
        │   │
        │   ├── collection/
        │   │   ├── ItemCard.tsx    (grid card: photo, name, value, trade badge)
        │   │   ├── ItemGrid.tsx    (masonry/uniform grid)
        │   │   ├── ItemList.tsx    (sortable table view)
        │   │   ├── CollectionStats.tsx (total items, value, categories)
        │   │   └── EmptyCollection.tsx (SVG + CTA)
        │   │
        │   ├── item/
        │   │   ├── AddItemForm.tsx  (search + manual entry form)
        │   │   ├── ItemSearch.tsx   (database search component)
        │   │   ├── PhotoUpload.tsx  (drag-drop + preview)
        │   │   └── ConditionSelect.tsx (condition/grade picker)
        │   │
        │   ├── trade/
        │   │   ├── TradeCard.tsx   (for-trade item card)
        │   │   ├── TradeFeed.tsx   (trade browse list)
        │   │   └── TradeModal.tsx  (express interest modal)
        │   │
        │   ├── illustrations/
        │   │   ├── CollectKitLogo.tsx
        │   │   ├── HeroShelf.tsx
        │   │   ├── EmptyCollection.tsx
        │   │   ├── EmptyTrades.tsx
        │   │   ├── EmptyWishlist.tsx
        │   │   └── NotFound.tsx
        │   │
        │   ├── auth/
        │   │   ├── AuthModal.tsx   (login/signup modal)
        │   │   └── ProtectedRoute.tsx
        │   │
        │   └── gdpr/
        │       └── CookieConsent.tsx
        │
        └── pages/
            ├── LandingPage.tsx     (/)
            ├── DashboardPage.tsx   (/dashboard)
            ├── AddItemPage.tsx     (/dashboard/add)
            ├── ItemDetailPage.tsx  (/item/:id)
            ├── ProfilePage.tsx     (/@:username — public)
            ├── ExplorePage.tsx     (/explore — trade feed)
            ├── UpgradePage.tsx     (/upgrade)
            ├── SettingsPage.tsx    (/settings)
            ├── PrivacyPage.tsx     (/privacy)
            └── NotFoundPage.tsx    (* 404)
```

## Key Architectural Decisions

1. **No server-side rendering** — React SPA with Supabase as backend. Public profiles use react-helmet for og: tags.
2. **Supabase Storage for photos** — upload direct from client with presigned URLs; compress to WebP before upload via `canvas.toBlob()`.
3. **Demo mode** — `DEMO_MODE=true` env flag returns mock collection data without Supabase connection.
4. **Item database strategy** — MVP uses manual entry + community-sourced data. No third-party API integration at launch (reduces complexity). Category-specific APIs (TCDB, Discogs, Comic Vine) are V1.1 features.
5. **Trade messaging** — In MVP: simple interest expression + email notification. Not a full messaging system (that's V2).
6. **200 item limit** — Enforced in `useCollection` hook + RLS policy (optional, can be just client-side for MVP).
