# Project Structure: CashPulse

```
projects/cash-pulse/
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md
└── app/
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── tailwind.config.ts        (Tailwind v4 — may use CSS-only config via @theme)
    ├── .env.example
    ├── .env
    ├── .gitignore
    ├── public/
    │   ├── favicon.svg
    │   └── manifest.json         (PWA manifest)
    │
    └── src/
        ├── main.tsx              # Entry point — StrictMode, createRoot
        ├── App.tsx               # BrowserRouter, Routes, Layout
        ├── index.css             # Tailwind imports, @theme config, dark mode CSS vars
        │
        ├── components/           # Shared UI components
        │   ├── Layout.tsx        # App shell: Navbar + Outlet + BottomNav (mobile)
        │   ├── Navbar.tsx        # Desktop sidebar navigation
        │   ├── BottomNav.tsx     # Mobile bottom tab bar (Dashboard, Transactions, +, Insights, Settings)
        │   ├── Logo.tsx          # SVG logo component (icon + wordmark variants)
        │   ├── ThemeToggle.tsx   # Dark/light mode toggle
        │   ├── CookieConsent.tsx # GDPR cookie consent banner
        │   ├── Skeleton.tsx      # Shimmer skeleton loader
        │   └── EmptyState.tsx    # Reusable empty state with SVG illustration
        │
        ├── db/                   # Database layer (Dexie.js + IndexedDB)
        │   ├── database.ts       # Dexie database instance, table definitions, migrations
        │   ├── transactions.ts   # Transaction CRUD operations
        │   ├── categories.ts     # Category CRUD operations
        │   └── budgets.ts        # Budget CRUD operations
        │
        ├── stores/               # Zustand state stores
        │   ├── useAppStore.ts    # Global app state (currency, budget period, onboarding)
        │   └── useUIStore.ts     # UI state (modals, selected category, date range)
        │
        ├── features/             # Feature-specific code (co-located)
        │   │
        │   ├── dashboard/        # Main dashboard view
        │   │   ├── DashboardPage.tsx    # Dashboard layout assembling sub-components
        │   │   ├── ThermometerGrid.tsx  # Grid of budget thermometers
        │   │   ├── Thermometer.tsx      # Single budget thermometer bar
        │   │   ├── SpendingSummary.tsx   # Donut chart + totals
        │   │   ├── DailyChart.tsx       # Daily spending bar chart (last 7 days)
        │   │   └── MonthComparison.tsx  # vs. Last Month quick stat
        │   │
        │   ├── transactions/     # Transaction management
        │   │   ├── TransactionsPage.tsx  # Transaction list with filters
        │   │   ├── TransactionList.tsx   # Scrollable transaction list
        │   │   ├── TransactionRow.tsx    # Single transaction row
        │   │   ├── AddTransaction.tsx    # Add/edit transaction sheet/modal
        │   │   ├── AmountInput.tsx       # Numpad-style amount input
        │   │   ├── CategoryPicker.tsx    # Category selection grid
        │   │   └── FilterBar.tsx        # Date range, category, search filters
        │   │
        │   ├── insights/         # Spending insights (Pro feature)
        │   │   ├── InsightsPage.tsx      # Insights dashboard
        │   │   ├── TrendSparklines.tsx   # Category spending trend sparklines
        │   │   ├── InsightCard.tsx       # Individual insight card
        │   │   └── ProTeaser.tsx         # Upgrade teaser for free users
        │   │
        │   ├── settings/         # Settings
        │   │   ├── SettingsPage.tsx      # Settings menu
        │   │   ├── CategoryManager.tsx   # Add/edit/delete/reorder categories
        │   │   ├── DataExport.tsx        # Export as CSV/JSON
        │   │   └── DataImport.tsx        # Import from CSV (Pro)
        │   │
        │   ├── onboarding/       # First-time onboarding
        │   │   ├── OnboardingFlow.tsx    # 3-step wizard
        │   │   ├── CurrencyStep.tsx      # Step 1: Choose currency
        │   │   ├── CategoryStep.tsx      # Step 2: Pick starter categories
        │   │   └── BudgetStep.tsx        # Step 3: Set initial budgets
        │   │
        │   └── landing/          # Landing page (for non-logged-in / first visit)
        │       └── LandingPage.tsx       # Hero, features, CTA
        │
        ├── pages/                # Standalone pages
        │   ├── PrivacyPage.tsx   # Privacy policy
        │   └── NotFoundPage.tsx  # 404 page
        │
        ├── lib/                  # Utility functions
        │   ├── constants.ts      # App constants (default categories, currencies)
        │   ├── format.ts         # Currency formatting, date formatting
        │   ├── categories.ts     # Default category definitions (icon, color, name)
        │   ├── insights.ts       # Spending analysis algorithms
        │   └── export.ts         # CSV/JSON export formatters
        │
        ├── illustrations/        # SVG illustration components
        │   ├── EmptyWallet.tsx   # Empty state illustration
        │   ├── OnboardingHero.tsx # Onboarding welcome illustration
        │   ├── BrokenPiggy.tsx   # 404 illustration
        │   └── ExportSuccess.tsx # Data export confirmation
        │
        └── types/                # TypeScript type definitions
            ├── transaction.ts    # Transaction, TransactionInput, TransactionFilter
            ├── category.ts       # Category, CategoryInput, BudgetStatus
            ├── budget.ts         # Budget, BudgetPeriod, BudgetProgress
            └── app.ts            # AppSettings, Currency, DateRange
```

## Architecture Notes

### Data Flow
```
User Action → Zustand Store (UI state) → Dexie.js (IndexedDB) → useLiveQuery (reactive) → React Components
```

### Key Patterns
- **Local-first:** All data operations go through Dexie.js directly. No API calls for core features.
- **Reactive queries:** Dexie's `useLiveQuery` hook auto-updates components when IndexedDB data changes. No manual refetching.
- **Feature co-location:** Each feature folder contains its page component + sub-components + hooks. Shared components live in `components/`.
- **Type-safe database:** Dexie table schemas typed with TypeScript interfaces from `types/`.
- **Separation of concerns:** `db/` handles data persistence, `stores/` handles ephemeral UI state, `lib/` handles pure computation.
