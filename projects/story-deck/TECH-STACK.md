# Tech Stack: StoryDeck

## Platform Decision

**React + Vite + TypeScript (SPA, no SSR)**

### Rationale
StoryDeck does NOT need SSR/SEO for most pages:
- The story builder/editor is authenticated (not indexed)
- The read view (shared story links) would benefit from SSR for link previews... but jsPDF rendering is client-side anyway
- Simplicity wins for MVP — React + Vite keeps the stack simple and the bundle lean

**Exception: Read View** — Public story share links (`/read/:storyId`) could benefit from Open Graph tags for social sharing. Solution: Generate OG meta tags client-side using react-helmet-async, which covers 80% of the need without requiring Next.js. If SEO becomes critical (V2), migrate read views to a Next.js route.

**Decision: React + Vite for MVP.** Next.js if SEO becomes a blocker post-launch.

---

## Full Tech Stack

### Frontend
| Tool | Version | Purpose |
|------|---------|---------|
| React | 18+ | UI framework |
| Vite | 5+ | Build tool and dev server |
| TypeScript | 5+ strict | Type safety (strict mode, no `any`) |
| TailwindCSS | 4+ | Utility-first styling |
| clsx | latest | Conditional class management |
| React Router DOM | v6 | Client-side routing |
| Framer Motion | latest | Page transitions, branch animations |
| Zustand | latest | Global state (story draft, auth) |
| TanStack Query | v5 | Server state (stories list, fetch by ID) |
| react-hook-form + Zod | latest | Forms with type-safe validation |
| Lucide React | latest | Icon library |

### PDF Generation
| Tool | Purpose |
|------|---------|
| jsPDF | Client-side PDF generation (no server cost, no API key) |
| html2canvas | Render HTML/CSS story layouts to canvas for PDF embedding |

**Note on PDF generation:** jsPDF + html2canvas allows us to render rich styled layouts as PDF pages entirely client-side. This means:
- No server costs for PDF export
- Works offline after page load
- Generates immediately — no waiting for API response

### Backend
| Tool | Purpose |
|------|---------|
| Supabase | PostgreSQL database + Auth + Realtime + Storage |
| Supabase Auth | Email/password authentication (no OAuth in MVP) |
| Supabase Storage | Story cover images and any user-uploaded assets |

### Payments
| Tool | Purpose |
|------|---------|
| Stripe | Subscription billing (Family Plan $4.99/mo) |
| Stripe Checkout | Hosted checkout page (no custom payment form needed for MVP) |

### Hosting
| Tool | Purpose |
|------|---------|
| Vercel | Static SPA hosting (free tier) |
| Supabase (local via CLI) | Local development |

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

**Rules:**
- No `any` — ever
- No `unknown` without immediate type narrowing
- Zod for all runtime validation (form inputs, API responses)
- Interfaces for all component props (defined directly above component)

---

## Font Configuration

```bash
npm install @fontsource/playfair-display @fontsource/lato @fontsource/merriweather
```

```ts
// main.tsx
import '@fontsource/playfair-display/400.css'
import '@fontsource/playfair-display/700.css'
import '@fontsource/lato/400.css'
import '@fontsource/lato/700.css'
import '@fontsource/merriweather/400.css'
import '@fontsource/merriweather/700.css'
```

---

## Data Architecture

### Story Data Model (Supabase PostgreSQL)

```sql
-- stories table
id: uuid
user_id: uuid (FK → auth.users)
title: text
opening_scene_id: uuid (FK → story_nodes.id)
is_public: boolean (default false)
share_slug: text unique (for /read/:slug links)
created_at: timestamptz
updated_at: timestamptz

-- story_nodes table (each scene/branch)
id: uuid
story_id: uuid (FK → stories.id)
parent_node_id: uuid nullable (FK → story_nodes.id)
parent_choice_index: int nullable (0 or 1 — which choice from parent led here)
content: text (the scene text)
choice_a_label: text nullable (first choice label)
choice_b_label: text nullable (second choice label)
is_leaf: boolean (no children — end of this path)
created_at: timestamptz
```

**Tree structure:** Each `story_node` knows its parent. To render a full story tree, query all nodes for a story_id and reconstruct client-side. For deep trees, this is efficient — max ~50-100 nodes per story in practice.

### Free Tier Limits (enforced in app + RLS)
- 3 stories max per user (free)
- 10 nodes/scenes max per story on free tier (generous for MVP)

---

## Local Development Setup

### Prerequisites
- Node.js 20+
- Supabase CLI (`npm install -g supabase`)
- Docker Desktop (for local Supabase)

### Steps
```bash
# 1. Install dependencies
npm install

# 2. Start local Supabase
supabase start
# This starts Postgres, Auth, Storage, and the Supabase Studio locally

# 3. Run migrations
supabase db push

# 4. Copy env file
cp .env.example .env
# Then fill in Supabase local URL + anon key from `supabase status`

# 5. Start dev server
npm run dev
# Opens at http://localhost:5173
```

---

## Decisions & Trade-offs

| Decision | Chosen | Alternative | Reason |
|----------|--------|-------------|--------|
| SSR | No (Vite SPA) | Next.js | Story builder is auth-gated; complexity not justified for MVP |
| PDF gen | jsPDF + html2canvas | Server-side (Puppeteer) | Zero server cost; works offline; no API latency |
| Auth | Supabase Auth | Clerk | Already using Supabase; one less dependency |
| Payments | Stripe Checkout | Stripe Elements | Hosted form reduces PCI scope; faster to implement |
| State | Zustand | Context API | Less boilerplate for story draft state |
| Animation | Framer Motion | CSS transitions | Branch "slide in" effects need spring physics |
| Icons | Lucide React | Phosphor | Default choice; consistent thin stroke style |
