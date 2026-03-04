# CashPulse

> See where your money actually goes with a beautiful, real-time visual dashboard — categorize spending in seconds, set visual budget thermometers, and track trends over time — all 100% local, privacy-first, no bank linking required.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development
- [x] Phase 6: Review

## Quick Start

```bash
cd projects/cash-pulse/app
npm install
npm run dev
```

Open http://localhost:5173 in your browser. That's it — no backend, no database setup, no API keys needed.

## What's Built (MVP Features)

- **3-step onboarding wizard** — currency selection, category picker, budget setup
- **Dashboard** — budget thermometers with color-coded progress (green/yellow/red), spending donut chart, daily spending bar chart, month-over-month comparison
- **Transaction entry** — bottom sheet modal with amount input, category picker, description, date selector, expense/income toggle, "save & add another" flow
- **Transaction history** — searchable, filterable list with category chips, edit/delete
- **Insights** — 6-month spending trend line, top categories ranked, monthly comparison bar chart, Pro teaser
- **Settings** — theme toggle (light/dark/system), currency selector, CSV export, JSON export, JSON import, clear all data with confirmation
- **Privacy page** — full GDPR-compliant privacy policy
- **Cookie consent** — accept/reject banner, reopenable from settings
- **Dark mode** — full dark theme with system preference detection
- **Responsive** — mobile-first with bottom nav, desktop sidebar layout
- **Custom visuals** — SVG logo, favicon, empty wallet illustration, broken piggy 404, onboarding hero chart
- **Animations** — Framer Motion page transitions, thermometer fills, list stagger, reduced motion support
- **DevToolsPanel** — floating dev toolbar (hidden in production)

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI framework |
| Vite 6 | Build tool |
| TypeScript (strict) | Type safety — 0 errors |
| Tailwind CSS 4 | Styling with custom theme |
| Dexie.js | IndexedDB wrapper — local-first storage |
| Zustand | State management |
| React Router 7 | Client-side routing |
| Recharts | Charts (pie, bar, line) |
| Framer Motion | Animations |
| Lucide React | Icons |
| Sonner | Toast notifications |
| DM Sans + Inter + JetBrains Mono | Typography via @fontsource |

## Architecture

```
src/
├── components/    # Shared UI (Layout, Navbar, BottomNav, Logo, ThemeToggle, etc.)
├── db/            # Dexie.js database layer (transactions, categories CRUD)
├── features/      # Feature-specific code (co-located)
│   ├── dashboard/     # Thermometers, spending summary, daily chart
│   ├── transactions/  # Add/edit modal, transaction list, row component
│   ├── insights/      # Spending trends, top categories, monthly comparison
│   ├── settings/      # Settings page with data management
│   ├── onboarding/    # 3-step wizard (currency, categories, budgets)
│   └── landing/       # Landing page
├── illustrations/ # Custom SVG illustrations
├── lib/           # Utilities (format, constants, export, category icons)
├── pages/         # Standalone pages (privacy, 404)
├── stores/        # Zustand stores (app settings, UI state)
└── types/         # TypeScript interfaces
```

## Data Storage

All data is stored in **IndexedDB** via Dexie.js. Nothing is sent to any server. The database has two tables:

- `transactions` — id, amount, type, categoryId, description, date, createdAt
- `categories` — id, name, icon, color, budget, isCustom, sortOrder

Data can be exported as CSV or JSON, and imported from JSON. All data can be cleared from Settings.

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

All variables are pre-filled with working defaults. No external API keys are needed for the free tier.

| Variable | Default | Required |
|----------|---------|----------|
| `VITE_APP_URL` | `http://localhost:5173` | No |
| `VITE_DEV_TOOLS` | `true` | No |
| `VITE_DEMO_MODE` | `true` | No |

## Problem
65% of Americans don't know how much they spent last month. Mint shut down. YNAB costs $109/year and has a steep learning curve. Every modern budget app requires bank linking (privacy nightmare) or tedious manual entry with ugly UI. No app combines beautiful visualization + quick manual entry + smart categorization + complete privacy (local-first, no bank connections). People want to "feel" their spending, not just read numbers.

## Solution
CashPulse is a privacy-first, visual-first personal finance tracker that makes manual expense tracking fast and beautiful:
- **Visual Budgets:** Thermometer-style budget progress bars with animated color transitions
- **Quick Entry:** Add expenses in under 10 seconds with category picker and amount input
- **Privacy-First:** 100% local storage (IndexedDB). No bank linking. No data leaves your device.
- **Beautiful UI:** Modern design with custom color palette, typography, and micro-interactions
- **Insights:** Spending trends, top categories, monthly comparisons

## Target Audience
- Young adults (22-35) who know they should budget but find YNAB/Mint overwhelming
- Privacy-conscious users who refuse to share bank credentials
- Freelancers with irregular income who need flexible tracking
- People who've tried budgeting apps and quit because they were too tedious
- Visual thinkers who want to "see" their money, not read spreadsheets

## Key Differentiator
The intersection of privacy-first + visual-first + modern UI. Every premium budget app requires bank linking. Every privacy-first budget tool has dated UI. CashPulse is the first to offer modern design with zero bank linking.

## Monetization
Freemium: Free tier (unlimited for MVP) / Pro $4.99/mo (cloud sync + advanced insights). See MONETIZATION.md for full business plan.
