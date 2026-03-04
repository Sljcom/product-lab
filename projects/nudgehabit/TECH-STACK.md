# Tech Stack: NudgeHabit

## Platform Decision: React PWA (Vite + TypeScript)

### Why React (not Next.js, not Flutter)

| Factor | Decision |
|--------|----------|
| **SSR/SEO needed?** | No — NudgeHabit is an app behind interaction, not a content site. The landing page is the only public-facing page, and it doesn't need server-side rendering for SEO to work. |
| **Mobile needed?** | Yes — but a PWA covers this. Install to home screen, offline support, push notifications (Android). No app store needed for MVP. |
| **Complexity level** | Medium — forms, local storage, charts, animations. React + Vite handles this well without Next.js overhead. |
| **Per CLAUDE.md rules** | "Websites NOT needing SSR/SEO: React (Vite + TypeScript)" — this is a dashboard/SPA/tool behind interaction. React is correct. |

### Why PWA (not native)

1. **Zero app store fees** — no $99/year Apple fee, no review process
2. **Single codebase** — works on all platforms (iOS, Android, desktop)
3. **Instant updates** — no waiting for app store approval
4. **Install to home screen** — feels like a native app
5. **Offline support** — service worker caches the app shell
6. **Budget-friendly** — $0 distribution cost

### PWA Limitations (Accepted for MVP)

- iOS push notifications: Limited but improving (iOS 16.4+ supports PWA push)
- No Apple Watch / Wear OS companion
- No home screen widget (requires native wrapper)
- "Add to Home Screen" requires user action (no automatic install prompt on iOS)

---

## Core Stack

| Layer | Technology | Version | Reason |
|-------|-----------|---------|--------|
| **Framework** | React | 19 | Per CLAUDE.md rules |
| **Build tool** | Vite | 6 | Per CLAUDE.md rules, fast HMR, excellent DX |
| **Language** | TypeScript | 5.7+ | Strict mode, no `any` — per CLAUDE.md |
| **Styling** | TailwindCSS | 4 | Per CLAUDE.md rules, utility-first |
| **Class management** | clsx | 2 | Per CLAUDE.md rules, conditional classNames |
| **Routing** | React Router | 7 | Client-side routing for SPA |
| **Local state** | useState / useReducer | — | Simple component state |
| **Complex state** | Zustand | 5 | Habit store, settings, user preferences |
| **Data persistence** | IndexedDB (via idb) | — | Local-first data, offline support, larger than localStorage |
| **Auth** | Supabase Auth | — | Email/password, magic link. Free tier. |
| **Database (sync)** | Supabase (PostgreSQL) | — | Cloud sync for Pro users. Free tier (500MB). |
| **Payments** | Stripe | — | Subscription + one-time (lifetime). Checkout Sessions. |
| **Icons** | Lucide React | — | Clean, consistent icon set |
| **Animations** | Framer Motion | 12 | Garden growth, celebration effects, page transitions |
| **Charts** | Recharts | 2 | Consistency trend graphs (Pro analytics) |
| **Date handling** | date-fns | 4 | Lightweight date manipulation, rolling 30-day calculations |
| **PWA** | vite-plugin-pwa | — | Service worker generation, manifest, offline caching |
| **Validation** | Zod | 3 | Runtime validation at API boundaries |

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

**Rules (per CLAUDE.md):**
- Never use `any` — define proper interfaces and types
- Never use `unknown` unless doing proper type narrowing immediately
- Use Zod for runtime validation at system boundaries

---

## Hosting & Infrastructure

| Service | Tier | Cost | Purpose |
|---------|------|------|---------|
| **Vercel** | Free (Hobby) | $0 | Static hosting, CDN, SSL |
| **Supabase** | Free | $0 | Auth, PostgreSQL (cloud sync), Realtime |
| **Stripe** | Pay-per-use | 2.9% + $0.30/txn | Payment processing |
| **GitHub** | Free | $0 | Source code, CI/CD triggers |
| **Namecheap/Porkbun** | — | ~$12/year | Domain |

**Total monthly cost at launch: ~$1/month** (domain amortized)

---

## Data Architecture

### Local-First Design

NudgeHabit is **local-first** — all data lives on the device by default. Cloud sync is optional (Pro feature).

```
User opens app → reads from IndexedDB → displays data
User checks habit → writes to IndexedDB → updates UI
                   └→ if logged in + Pro → syncs to Supabase in background
```

### IndexedDB Schema

```typescript
interface Habit {
  id: string;           // UUID
  name: string;
  emoji: string;
  color: string;
  schedule: HabitSchedule;
  createdAt: string;    // ISO date
  archivedAt?: string;  // ISO date (soft delete)
  order: number;        // display order
}

interface HabitSchedule {
  type: 'daily' | 'specific_days' | 'x_per_week';
  days?: number[];      // 0=Sun, 1=Mon, ..., 6=Sat (for specific_days)
  timesPerWeek?: number; // for x_per_week
}

interface HabitEntry {
  id: string;
  habitId: string;
  date: string;         // YYYY-MM-DD
  completed: boolean;
  completedAt?: string; // ISO timestamp
}

interface GraceDay {
  id: string;
  date: string;         // YYYY-MM-DD
  createdAt: string;
}

interface MoodEntry {
  id: string;
  date: string;         // YYYY-MM-DD
  rating: 1 | 2 | 3 | 4 | 5;
  createdAt: string;
}

interface UserSettings {
  adhdMode: boolean;
  theme: 'light' | 'dark' | 'system';
  gardenTheme: string;
  reminderTimes: Record<string, string>; // habitId → HH:MM
  onboardingComplete: boolean;
  cookieConsentGiven: boolean;
  isPro: boolean;
  subscriptionId?: string;
}
```

### Supabase Schema (Pro Cloud Sync)

Same structure as IndexedDB, mapped to PostgreSQL tables. Row Level Security (RLS) ensures users only access their own data.

Tables: `habits`, `habit_entries`, `grace_days`, `mood_entries`, `user_settings`, `subscriptions`

---

## Security Considerations

| Concern | Approach |
|---------|----------|
| **Auth** | Supabase Auth (email/password, magic link). JWT-based sessions. |
| **Data at rest** | IndexedDB (client) is browser-sandboxed. Supabase encrypts at rest. |
| **Data in transit** | HTTPS everywhere (Vercel enforces). |
| **API security** | Supabase RLS policies — users can only CRUD their own rows. |
| **Payment security** | Stripe handles all card data — we never touch payment info. |
| **CORS** | Supabase client SDK handles. No custom API to misconfigure. |
| **XSS** | React auto-escapes JSX. No dangerouslySetInnerHTML. |
| **CSRF** | Supabase Auth uses httpOnly cookies with SameSite. |
| **Secrets** | Supabase anon key (public) in client. Service key server-side only (Vercel env vars). Stripe keys in env vars. |
| **Input validation** | Zod schemas for all user inputs (habit names, settings). |
| **Rate limiting** | Supabase built-in rate limiting on auth. Stripe handles payment rate limiting. |

---

## Development Tools

| Tool | Purpose |
|------|---------|
| **ESLint** | Code quality + React-specific rules |
| **Prettier** | Code formatting |
| **TypeScript compiler** | Type checking (`npx tsc --noEmit`) |
| **Git** | Version control |

---

## Build & Deploy

1. `npm run build` → Vite produces optimized static bundle
2. Push to GitHub → Vercel auto-deploys from main branch
3. PWA service worker auto-generated by vite-plugin-pwa
4. Environment variables set in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY` (server-side only, for webhook verification)
