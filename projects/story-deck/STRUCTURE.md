# Project Structure: StoryDeck

## Directory Layout

```
projects/story-deck/
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md
├── REVIEW.md                      (Phase 6)
└── app/                           (Phase 5 — all code here)
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    ├── tsconfig.app.json
    ├── tailwind.config.ts
    ├── index.html
    ├── .env.example
    ├── .env                       (gitignored)
    ├── .gitignore
    │
    ├── supabase/
    │   ├── config.toml
    │   └── migrations/
    │       ├── 001_init.sql       (users + profiles)
    │       ├── 002_stories.sql    (stories + story_nodes tables)
    │       └── 003_rls.sql        (Row Level Security policies)
    │
    ├── public/
    │   ├── favicon.svg
    │   └── og-image.png
    │
    └── src/
        ├── main.tsx               (app entry, font imports)
        ├── App.tsx                (router setup)
        ├── index.css              (Tailwind directives + CSS vars)
        │
        ├── types/
        │   ├── story.ts           (Story, StoryNode, StoryTree interfaces)
        │   ├── user.ts            (UserProfile, Subscription interfaces)
        │   └── pdf.ts             (PDFExportOptions interface)
        │
        ├── lib/
        │   ├── supabase.ts        (Supabase client, DEMO_MODE safe)
        │   ├── stripe.ts          (Stripe public key config)
        │   └── consent.ts         (cookie consent helpers)
        │
        ├── stores/
        │   ├── useAuthStore.ts    (Zustand: user, session, login/logout)
        │   └── useStoryStore.ts   (Zustand: current story draft state)
        │
        ├── hooks/
        │   ├── useStories.ts      (TanStack Query: list user stories)
        │   ├── useStory.ts        (TanStack Query: fetch single story + nodes)
        │   └── useSubscription.ts (check user tier: free vs pro)
        │
        ├── components/
        │   ├── ui/
        │   │   ├── Button.tsx
        │   │   ├── Input.tsx
        │   │   ├── Textarea.tsx
        │   │   ├── Modal.tsx
        │   │   ├── LoadingSkeleton.tsx
        │   │   ├── CookieConsent.tsx
        │   │   └── UpgradePrompt.tsx    (inline limit-reached prompt)
        │   │
        │   ├── layout/
        │   │   ├── AppLayout.tsx        (nav + footer + outlet)
        │   │   ├── NavBar.tsx
        │   │   ├── Footer.tsx
        │   │   └── ProtectedRoute.tsx
        │   │
        │   └── illustrations/
        │       ├── Logo.tsx             (StoryDeck logo SVG)
        │       ├── HeroIllustration.tsx (parent + child over open book)
        │       ├── BranchingTree.tsx    (how it works illustration)
        │       ├── EmptyStories.tsx     (empty bookshelf)
        │       ├── ExportSuccess.tsx    (book on shelf)
        │       ├── NotFound.tsx         (404 illustration)
        │       └── ErrorState.tsx       (broken quill)
        │
        ├── features/
        │   ├── auth/
        │   │   ├── LoginPage.tsx
        │   │   └── SignupPage.tsx
        │   │
        │   ├── stories/
        │   │   ├── StoriesPage.tsx      (dashboard: list of user's stories)
        │   │   ├── StoryCard.tsx        (story card in grid)
        │   │   └── NewStoryModal.tsx    (title + opening scene form)
        │   │
        │   ├── editor/
        │   │   ├── EditorPage.tsx       (main story builder: tree + editor panel)
        │   │   ├── StoryTreeView.tsx    (left panel: visual tree of nodes)
        │   │   ├── NodeEditor.tsx       (right panel: edit selected node's content)
        │   │   ├── ChoiceEditor.tsx     (inline sub-component for choice labels)
        │   │   └── AutoSaveIndicator.tsx
        │   │
        │   ├── preview/
        │   │   ├── PreviewPage.tsx      (authenticated preview mode)
        │   │   └── ReadPage.tsx         (public read view via share link)
        │   │
        │   ├── pdf/
        │   │   ├── PDFExportButton.tsx  (trigger export, show progress)
        │   │   ├── PDFRenderer.tsx      (invisible canvas rendering for html2canvas)
        │   │   └── pdfGenerator.ts      (jsPDF logic: cover page + scenes)
        │   │
        │   └── settings/
        │       ├── SettingsPage.tsx
        │       ├── ExportData.tsx       (JSON export)
        │       └── DeleteAccount.tsx
        │
        └── pages/
            ├── LandingPage.tsx
            ├── UpgradePage.tsx
            ├── PrivacyPage.tsx
            └── NotFoundPage.tsx
```

---

## Key Architectural Decisions

### 1. Story Tree as Node Graph
The story structure is a tree stored as flat rows in `story_nodes`. The parent-child relationship is established via `parent_node_id`. The client fetches all nodes for a story and reconstructs the tree in memory using `useStory.ts`.

Benefits:
- Simple DB schema
- Any node can have 0 (leaf), 1, or 2 children
- Easy to traverse for PDF export

### 2. PDF Generation Client-Side
All PDF rendering happens in the browser using jsPDF + html2canvas. The `PDFRenderer.tsx` component renders story scenes in a hidden off-screen div using the exact styling of the PDF, then `html2canvas` captures it and `pdfGenerator.ts` embeds it page-by-page.

This means:
- Zero server PDF infrastructure
- Free for all users to generate (cost is compute on their device, not ours)
- Works in DEMO_MODE with no backend

### 3. Free Tier Limits (Client + Server)
Limits enforced in two places:
1. **Client-side** — `useSubscription` hook gates the "Create Story" and "Add Scene" actions with `<UpgradePrompt />`
2. **Server-side** — Supabase RLS policies reject inserts that exceed limits (belt + suspenders)

### 4. Public Read Views
When a story is set to `is_public = true`, a `share_slug` is generated (UUID-based short string). Anyone with `/read/:slug` can read the story without an account. The read view is fully functional for interactive navigation but cannot edit.

---

## Database Tables

```
auth.users (Supabase managed)
  └── profiles (1:1, public user metadata: display_name, avatar_url, subscription_tier)

stories (1:many from profiles)
  ├── id, user_id, title
  ├── is_public, share_slug
  └── opening_scene_id (FK → story_nodes.id)

story_nodes (many:1 to stories, self-referential parent)
  ├── id, story_id
  ├── parent_node_id (nullable), parent_choice_index (0 or 1)
  ├── content (scene text)
  ├── choice_a_label, choice_b_label (nullable)
  └── is_leaf
```

---

## API / Edge Functions (none in MVP)

No server-side API routes in MVP. All data operations go directly through Supabase client SDK with RLS enforcement. Stripe checkout uses Supabase Edge Functions for webhook handling (or a lightweight serverless function on Vercel).

**Stripe Edge Function needed for:**
- `POST /api/webhooks/stripe` — handle `checkout.session.completed` to update `profiles.subscription_tier`

---

## Env Variables

```bash
# .env.example
VITE_SUPABASE_URL=http://localhost:54321
VITE_SUPABASE_ANON_KEY=...
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
VITE_APP_URL=http://localhost:5173
VITE_DEMO_MODE=true
```

All env vars are `VITE_` prefixed (Vite exposes only `VITE_*` to the browser). No server secrets in client code.

---

## Component Conventions

```tsx
// Props interface directly above the component
interface StoryCardProps {
  story: Story;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

function StoryCard({ story, onEdit, onDelete }: StoryCardProps) {
  // ...
}

export default StoryCard;
```

- Functional components only
- Props interface directly above each component definition
- Destructure props in function signature
- Co-locate feature-specific components with their feature folder
- Shared/reusable components in `components/`
