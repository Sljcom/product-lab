# Tech Stack: SkillSprint

## Platform Decision

**React + Vite + TypeScript (PWA)** — SkillSprint is a web application that functions primarily as a progressive web app. The core learning experience is behind authentication. Landing page and sprint catalog could benefit from SEO, but the primary interaction (daily learning sessions) happens after login.

### Why React + Vite (Not Next.js)
- Core learning experience is interactive (card swiping, quizzes, animations) — client-side heavy
- SEO not critical for the main product (learning sessions are behind auth)
- PWA support is more straightforward with Vite
- Faster development iteration with Vite's HMR
- Simpler deployment — static assets + API

### Why PWA (Not Native App)
- Primary users are on mobile but installing from app stores adds friction
- PWA enables: home screen install, offline support, push notifications
- Single codebase for web + mobile
- Can add Flutter native app later if download demand materializes

## Core Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Framework** | React 19+ (Vite) | SPA with PWA, fast dev cycle, card-based UI |
| **Language** | TypeScript (strict mode) | Type safety, no `any`, strict interfaces |
| **Styling** | TailwindCSS + clsx | Utility-first, responsive mobile-first design |
| **Routing** | React Router v7 | SPA routing, nested routes for learning flows |
| **State (local)** | useState / useReducer | Card session state, form state |
| **State (global)** | Zustand | User profile, active sprints, streak data, XP |
| **Server state** | TanStack Query v5 | Sprint catalog, progress sync, leaderboards |
| **Auth** | Supabase Auth | Google OAuth + email/password, JWT, free tier |
| **Database** | Supabase (PostgreSQL) | Free tier (500MB), user progress, sprint content |
| **Payments** | Stripe | Subscription billing for Pro tier |
| **Hosting** | Vercel | Free tier, automatic deploys, PWA-friendly |
| **Validation** | Zod | Runtime validation at API boundaries |
| **Icons** | Lucide React | Consistent, lightweight icon set |
| **Animations** | Framer Motion | Card transitions, celebration animations, progress |

## Key Architecture Decisions

### 1. Sprint Content Storage

Sprint content stored as structured JSON in Supabase:

```typescript
interface Sprint {
  id: string;
  title: string;
  description: string;
  category: SprintCategory;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimated_weeks: number;
  cards: SprintCard[];
  created_at: string;
  rating_avg: number;
  rating_count: number;
}

interface SprintCard {
  id: string;
  order: number;
  type: 'learn' | 'quiz';
  front: string;         // Question or prompt
  back: string;          // Answer or explanation
  image_url?: string;    // Optional illustration
  quiz_options?: string[];  // For quiz cards
  quiz_answer?: number;     // Correct option index
}
```

Sprints are read-heavy, write-rare. Content can be cached aggressively on the client.

### 2. Spaced Repetition Algorithm

Based on a simplified SM-2 algorithm:

```typescript
interface CardProgress {
  card_id: string;
  sprint_id: string;
  user_id: string;
  ease_factor: number;    // 1.3 - 2.5 (difficulty multiplier)
  interval_days: number;  // Days until next review
  repetitions: number;    // Times reviewed
  next_review: string;    // ISO date
  is_mastered: boolean;   // Graduated from review cycle
}
```

- "Got it" → increase interval (interval × ease_factor)
- "Need more practice" → reset interval to 1 day, decrease ease_factor
- Card is "mastered" after 3+ correct reviews at 14+ day intervals

### 3. Session Construction

Each daily session is dynamically assembled:

```
1. Check for due review cards (spaced repetition)
2. If < 3 review cards: add new cards from the sprint sequence
3. Mix: ~40% review cards + ~60% new cards (or all new if no reviews due)
4. Insert quiz cards every 3-4 learning cards
5. Cap at 8-10 cards total per session
```

### 4. Database Schema (Supabase)

Core tables:
- `profiles` — user data, subscription tier, streak info
- `sprints` — sprint metadata + content (JSON cards)
- `user_sprints` — which sprints a user has started/completed
- `card_progress` — per-card spaced repetition state
- `sessions` — completed session log (for XP/streak tracking)
- `subscriptions` — Stripe subscription data

Row-Level Security (RLS):
- Users can only read/write their own progress data
- Sprints are publicly readable (catalog browsing)
- No cross-user data access

### 5. PWA Configuration

```json
// manifest.json
{
  "name": "SkillSprint",
  "short_name": "SkillSprint",
  "start_url": "/dashboard",
  "display": "standalone",
  "theme_color": "#4F46E5",
  "background_color": "#FFFFFF",
  "icons": [...]
}
```

Service worker strategy:
- Cache-first for sprint content (cards don't change often)
- Network-first for user progress (must stay synced)
- Offline fallback: can complete current session, sync when back online

## TypeScript Strictness

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

- **No `any`** — all types defined with interfaces
- **Zod schemas** for sprint content validation (content comes from DB, needs runtime checks)
- **Strong typing for card types** — learn cards, quiz cards, progress state all strictly typed

## Security Considerations

- API keys stored in environment variables (server-side only)
- Supabase RLS enforces data isolation
- Input sanitization on all user inputs
- Sprint content rendered as text (no HTML injection — React auto-escapes)
- CORS configured for production domain
- Rate limiting on API endpoints
- Stripe webhook verification
- HTTPS enforced
- No secrets in client bundle

## Environment Variables

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_STRIPE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=      # server-side only
STRIPE_SECRET_KEY=              # server-side only
STRIPE_WEBHOOK_SECRET=          # server-side only
```
