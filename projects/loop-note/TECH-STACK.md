# Tech Stack: LoopNote

## Platform Decision
**Chosen:** React + Vite + TypeScript

**Rationale:** SPA is appropriate — journaling is a private, auth-gated experience with no SEO needs. The Web Speech API is a client-side browser API, making React + Vite the natural fit. No server-side rendering needed.

## Full Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Framework | React 18 + Vite | Client-side SPA, Web Speech API integration |
| Language | TypeScript (strict) | No `any` |
| Styling | TailwindCSS v4 | @theme for brand tokens |
| Icons | `lucide-react` | Consistent outline icons |
| Animations | `framer-motion` | Mic pulse, mood picker, page transitions |
| Routing | `react-router-dom` v7 | Client-side routing |
| State | `zustand` | Auth state, current recording state |
| Server state | `@tanstack/react-query` | Entries CRUD, mood data |
| Forms | `react-hook-form` + `zod` | Login/signup validation |
| Voice API | `Web Speech API` | Browser-native, zero cost, local processing |
| Auth | Supabase Auth | Email + password |
| Database | Supabase (PostgreSQL) | Journal entries, mood data |
| Payments | Stripe | Pro subscription ($3.99/mo, $29.99/yr) |
| Hosting | Vercel | Free tier sufficient |
| Fonts | `@fontsource/instrument-serif` + `@fontsource/inter` | No CDN |

## Database Schema

```sql
profiles (
  id uuid PRIMARY KEY REFERENCES auth.users,
  display_name text,
  is_pro boolean DEFAULT false,
  stripe_customer_id text,
  streak_count integer DEFAULT 0,
  last_entry_date date,
  created_at timestamptz DEFAULT now()
)

journal_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id),
  content text NOT NULL,             -- transcript text
  mood_rating smallint,              -- 1-5 or null
  entry_type text DEFAULT 'voice',   -- 'voice' | 'text'
  word_count integer,
  created_at timestamptz DEFAULT now()
)

subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) UNIQUE,
  stripe_subscription_id text,
  status text,
  current_period_end timestamptz,
  created_at timestamptz DEFAULT now()
)
```

## Local Development
```bash
supabase start    # Local Supabase
npm run dev       # Vite on localhost:5173
# DEMO_MODE=true  # Mock entries, bypass auth
```

## Security
- Supabase RLS: users read/write only their own entries
- No audio stored server-side (Web Speech API processes locally)
- Input validation via Zod
- Stripe webhook signature verification
