# Tech Stack: DraftTable

## Platform Decision

**React + Vite + TypeScript** — DraftTable is a web application behind authentication. It doesn't need SSR or SEO for the core app (the dashboard, generators, etc.). A landing page could be static or a simple marketing page.

### Why NOT Next.js
- Core app is behind auth — SEO irrelevant for authenticated pages
- No server-side rendering needed — all content is dynamic (AI-generated)
- Simpler deployment and architecture
- Faster dev iteration with Vite's HMR

### Why NOT Mobile (Flutter)
- DMs prep on laptops/desktops primarily
- Mobile usage is secondary (quick lookups during sessions)
- React PWA provides adequate mobile experience without native app complexity
- Can add Flutter mobile app later if demand warrants

## Core Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Framework** | React 19+ (Vite) | SPA behind auth, fast dev cycle, largest ecosystem |
| **Language** | TypeScript (strict mode) | Type safety, no `any`, interfaces for all data |
| **Styling** | TailwindCSS + clsx | Utility-first, fast iteration, consistent design |
| **Routing** | React Router v7 | Standard SPA routing, nested routes |
| **State (local)** | useState / useReducer | Simple component state |
| **State (global)** | Zustand | Campaign context, auth state, generation limits |
| **Server state** | TanStack Query v5 | API calls, caching, optimistic updates |
| **Auth** | Supabase Auth | Google OAuth + email/password, JWT, free tier |
| **Database** | Supabase (PostgreSQL) | Free tier (500MB), real-time, row-level security |
| **AI API** | Anthropic Claude API | Primary AI for content generation |
| **AI API (fallback)** | OpenAI GPT-4o-mini | Cheaper model for simple generations |
| **Payments** | Stripe | Subscription billing, checkout, customer portal |
| **Hosting** | Vercel | Free tier, automatic deploys, edge functions |
| **Validation** | Zod | Runtime validation at API boundaries |
| **Icons** | Lucide React | Consistent, lightweight icon set |

## Key Architecture Decisions

### 1. AI Generation Architecture

```
Client → Vercel Edge Function → AI API (Claude/GPT) → Response
                ↓
        Supabase (save generation + update campaign context)
```

- Edge functions proxy AI API calls (keeps API keys server-side)
- Each generation includes campaign context from Supabase
- Generated content saved to DB and linked to campaign
- Campaign context is a rolling summary, not raw conversation history (cost control)

### 2. Campaign Memory Implementation

Campaign context stored as structured JSON in Supabase:

```typescript
interface CampaignContext {
  worldDescription: string;
  tone: string;
  partyDetails: PartyDetails;
  npcs: NPCSummary[];        // name, role, key traits (compact)
  locations: LocationSummary[];
  factions: FactionSummary[];
  recentEvents: string[];    // last 5 session summaries
  customNotes: string;
}
```

Context is summarized/compressed periodically to stay within AI token limits (~2,000 tokens max context injection per generation).

### 3. Database Schema (Supabase)

Core tables:
- `users` — auth, profile, subscription status
- `campaigns` — name, system, party details, context JSON
- `generations` — type (npc/encounter/loot/recap/hook), content JSON, campaign_id, created_at
- `subscriptions` — Stripe customer ID, plan, status, period_end

Row-Level Security (RLS):
- Users can only read/write their own campaigns and generations
- No cross-user data access

### 4. Free Tier Rate Limiting

- Daily generation count tracked in Supabase
- Server-side verification (edge function checks before calling AI API)
- Client-side counter for UX (shows remaining generations)
- Reset at midnight UTC

### 5. Content Generation Prompts

Prompts are server-side (not in client code) and structured:

```
System prompt: You are a tabletop RPG content generator. You understand {system} mechanics.
Campaign context: {campaignContext}
User request: Generate a {type} with these parameters: {params}
Output format: JSON matching {schema}
```

Structured JSON output ensures consistent rendering in the UI.

## TypeScript Strictness

```json
// tsconfig.json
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
- **Zod schemas** for AI response validation (AI output can be unpredictable)
- **Strong typing for game system content** — NPCs, encounters, loot all have strict interfaces

## Security Considerations

- API keys stored in environment variables (server-side only)
- Supabase RLS enforces data isolation
- Input sanitization on all user inputs (XSS prevention)
- CORS configured for production domain only
- Rate limiting on generation endpoints
- Stripe webhook verification
- HTTPS enforced
- No secrets in client bundle

## Environment Variables

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=     # server-side only
ANTHROPIC_API_KEY=              # server-side only
OPENAI_API_KEY=                 # server-side only (fallback)
STRIPE_SECRET_KEY=              # server-side only
STRIPE_WEBHOOK_SECRET=          # server-side only
VITE_STRIPE_PUBLISHABLE_KEY=
```
