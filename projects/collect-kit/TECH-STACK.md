# Tech Stack: CollectKit

## Platform Decision

**Chosen:** React + Vite + TypeScript

**Rationale:**
- No SSR/SEO needed for the core app (dashboard, collection, trade feed are behind auth)
- Public collection profiles (`/@username`) DO need SEO — solved with React + react-helmet for meta tags (not full SSR)
- If SEO on profiles becomes a priority in V2, can migrate to Next.js or add a thin Express SSR layer
- Vite + React is simpler, faster to build, and sufficient for MVP

**Alternative considered:** Next.js App Router
- Rejected: SSR complexity not worth it for an MVP behind auth. Public profiles are relatively static — meta tags via react-helmet are sufficient for social sharing (og:image, og:title).

---

## Full Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Frontend framework | React 18 + Vite | Fast SPA, no SSR needed for MVP |
| Language | TypeScript (strict) | Type safety, no `any` |
| Styling | TailwindCSS v4 | Utility-first, Tailwind @theme for custom tokens |
| Class management | `clsx` | Complex conditional classNames |
| Icons | `lucide-react` | Consistent outline icons |
| Animations | `framer-motion` | Page transitions, card hover, skeleton shimmer |
| Routing | `react-router-dom` v7 | Client-side routing |
| State (global) | `zustand` | Auth state, collection filters |
| Server state | `@tanstack/react-query` | Data fetching, caching, optimistic updates |
| Forms | `react-hook-form` + `zod` | Type-safe form validation |
| Auth | Supabase Auth | Email + password, session management |
| Database | Supabase (PostgreSQL) | Collections, profiles, trades, wishlists |
| File Storage | Supabase Storage | Item photos (WebP-compressed, max 1MB) |
| Payments | Stripe | Pro subscription ($5.99/mo, $49.99/yr) |
| Hosting | Vercel | CI/CD, edge network |
| Fonts | `@fontsource/sora` + `@fontsource/dm-sans` + `@fontsource/jetbrains-mono` | No CDN links |

---

## Key Libraries

```json
{
  "dependencies": {
    "react": "^18",
    "react-dom": "^18",
    "react-router-dom": "^7",
    "@supabase/supabase-js": "^2",
    "zustand": "^5",
    "@tanstack/react-query": "^5",
    "react-hook-form": "^7",
    "zod": "^3",
    "@hookform/resolvers": "^3",
    "framer-motion": "^11",
    "lucide-react": "^0.400+",
    "clsx": "^2",
    "@stripe/stripe-js": "^3",
    "@fontsource/sora": "*",
    "@fontsource/dm-sans": "*",
    "@fontsource/jetbrains-mono": "*"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4",
    "typescript": "^5",
    "tailwindcss": "^4",
    "@tailwindcss/vite": "^4",
    "vite": "^5"
  }
}
```

---

## Database Schema (Supabase)

### Tables

```sql
-- users (extends Supabase auth.users)
profiles (
  id uuid PRIMARY KEY REFERENCES auth.users,
  username text UNIQUE NOT NULL,
  display_name text,
  bio text,
  avatar_url text,
  is_pro boolean DEFAULT false,
  stripe_customer_id text,
  collection_public boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
)

-- items in a user's collection
collection_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id),
  category text NOT NULL, -- 'cards' | 'vinyl' | 'toys' | 'comics' | 'sneakers'
  name text NOT NULL,
  description text,
  condition text, -- 'mint' | 'near-mint' | 'good' | 'fair' | 'poor' | 'psa-10' ... etc
  grade text, -- PSA/BGS/CGC grade if applicable
  purchase_price numeric(10,2),
  purchase_date date,
  estimated_value numeric(10,2),
  photo_urls text[], -- array of Supabase Storage URLs
  notes text,
  for_trade boolean DEFAULT false,
  trade_description text, -- what they want in return
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
)

-- wishlist items
wishlist_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id),
  category text NOT NULL,
  name text NOT NULL,
  description text,
  max_price numeric(10,2),
  created_at timestamptz DEFAULT now()
)

-- trade interests (when user expresses interest in another's item)
trade_interests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  from_user_id uuid REFERENCES profiles(id),
  item_id uuid REFERENCES collection_items(id),
  message text,
  status text DEFAULT 'pending', -- pending | accepted | declined
  created_at timestamptz DEFAULT now()
)

-- stripe subscriptions
subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) UNIQUE,
  stripe_subscription_id text UNIQUE,
  status text, -- active | canceled | past_due
  current_period_end timestamptz,
  created_at timestamptz DEFAULT now()
)
```

### Row Level Security (RLS)
- `profiles`: Users read all public profiles; only write own profile
- `collection_items`: Users read public collections; only write own items
- `wishlist_items`: Users read/write own wishlist only (private)
- `trade_interests`: Users see interests on their items; can only create their own
- `subscriptions`: Users see own subscription only

---

## API Routes (Supabase Edge Functions)

| Function | Method | Purpose |
|---------|--------|---------|
| `create-checkout` | POST | Create Stripe checkout session for Pro upgrade |
| `stripe-webhook` | POST | Handle subscription events (created, canceled, updated) |
| `export-collection` | GET | Generate JSON export of user's collection |

---

## Local Development Setup

```bash
# Required tools
supabase start          # Local Supabase stack (Postgres + Auth + Storage)
npm run dev             # Vite dev server on localhost:5173
stripe listen           # Stripe CLI webhook forwarding (optional)
```

**DEMO_MODE=true** — skips Supabase auth, uses mock data (no accounts required to test UI)

---

## Security Checklist

- [x] Supabase RLS on all tables
- [x] Zod validation on all form inputs
- [x] No secrets in client code (env vars via `VITE_` prefix)
- [x] Image uploads: validate MIME type + size (max 5MB) server-side
- [x] Rate limiting via Supabase Edge Function middleware
- [x] Stripe webhook signature verification
- [x] HTTPS enforced (Vercel default)
- [x] CORS: Supabase configured to allow only production domain
