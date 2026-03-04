# NudgeHabit — Guilt-Free Habit Tracker

A habit tracker designed for real humans. No streaks, no shame, just gentle progress. Built with React, TypeScript, TailwindCSS, and Zustand.

## Features

- **Consistency Score** — Rolling 30-day percentage instead of fragile streaks
- **Grace Days** — Mark days off without penalty (4 per month)
- **Growing Garden** — Visual progress where plants grow with your habits (nothing wilts or dies)
- **Flexible Scheduling** — Daily, specific days, or X times per week
- **Local-First** — All data stored in IndexedDB, works fully offline
- **PWA** — Installable on phone/desktop, works offline
- **ADHD-Friendly Mode** — Celebration animations, simplified views
- **Pro Plan** — Unlimited habits, analytics, custom garden themes, cloud sync
- **GDPR Compliant** — Cookie consent, privacy policy, data export, account deletion

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Build | Vite 7 |
| Language | TypeScript 5.9 (strict) |
| Styling | TailwindCSS 4 |
| State | Zustand 5 |
| Storage | IndexedDB (via idb) |
| Auth | Supabase Auth |
| Payments | Stripe |
| Routing | React Router 7 |
| Animations | Framer Motion 12 |
| Charts | Recharts 3 |
| Icons | Lucide React |

## Setup

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your keys (optional — app works without them in local-only mode)
# VITE_SUPABASE_URL=https://your-project.supabase.co
# VITE_SUPABASE_ANON_KEY=your-anon-key
# VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your-key

# Start dev server
npm run dev
```

## Scripts

| Command | Description |
|---------|------------|
| `npm run dev` | Start development server |
| `npm run build` | TypeScript check + production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## Project Structure

```
src/
├── components/       # Shared UI components (Button, Modal, HabitCard, etc.)
├── features/         # Feature-specific components (co-located)
│   ├── habits/       # Habit form, list, schedule picker, grace days
│   ├── garden/       # Garden scene, plant rendering
│   ├── analytics/    # Charts and breakdowns (Pro)
│   └── onboarding/   # Onboarding steps
├── pages/            # Route-level page components
├── stores/           # Zustand stores (habits, settings, auth)
├── lib/              # Utilities (dates, consistency, schedule, DB, constants)
├── hooks/            # Custom React hooks
└── types/            # TypeScript type definitions
```

## Architecture

- **Local-first**: All data stored in IndexedDB by default. No account required.
- **Cloud sync (Pro)**: Optional Supabase sync when logged in with Pro plan.
- **No server code**: Fully client-side SPA. Backend via Supabase SDK + Stripe Checkout.
- **PWA**: Service worker for offline support, installable via "Add to Home Screen".

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SUPABASE_URL` | No | Supabase project URL (for cloud sync) |
| `VITE_SUPABASE_ANON_KEY` | No | Supabase anon key (for cloud sync) |
| `VITE_STRIPE_PUBLISHABLE_KEY` | No | Stripe public key (for Pro upgrades) |

The app works fully without these — local-only mode with all free features.

## Status

### MVP Features

- [x] Habit CRUD (create, edit, delete, archive)
- [x] Flexible scheduling (daily, specific days, X/week)
- [x] Daily check-in with tap-to-complete
- [x] Consistency score (rolling 30-day)
- [x] Grace days with limits
- [x] Growing garden visualization
- [x] Dashboard with encouragement messages
- [x] History / calendar view
- [x] Onboarding flow (4 steps)
- [x] Settings (theme, ADHD mode, data export, delete)
- [x] Auth (Supabase email/password)
- [x] Upgrade page with pricing
- [x] Analytics page (Pro gated)
- [x] Privacy policy
- [x] Terms of service
- [x] Cookie consent banner
- [x] PWA manifest + service worker
- [x] Responsive design (mobile-first)
- [x] Dark mode support

### Deployment

Deploy as a static site to Vercel, Netlify, or Cloudflare Pages. Set environment variables in the hosting dashboard.
