# Phase 6 Review: StoryDeck

**Review Date:** 2026-02-17
**Reviewer:** Claude (autonomous agent)
**App Status:** Phase 5 COMPLETE — DEMO_MODE functional, all core features built

---

## 1. Dev Server Verification

- `npx tsc --noEmit` → **0 TypeScript errors** (strict mode confirmed)
- `npm run dev` → **HTTP 200 at localhost:5173** (verified twice during Phase 5)
- DEMO_MODE auto-login works, sample stories load, routing works for all routes

---

## 2. Persona Walkthrough

### Persona 1: Rachel, 36 — Screen-Time Guilt Mom

**Flow:** Landing page → Sign Up → Dashboard → Create Story → Editor → Preview → PDF Export

- **Landing page:** "Free, no download needed" CTA visible; hero illustration loads; "Try sample story" works via `/read/magical-library-demo`
- **Sign Up:** Supabase auth with email/password; age confirmation in signup flow (`18+` text present in SignupPage); redirects to `/stories` after auth
- **Dashboard (My Stories):** Empty state shows `EmptyStories` SVG illustration with "Write your first story" CTA — no bare blank screen
- **Create Story:** `NewStoryModal` takes title + opening scene text + two choice labels. All fields validated.
- **Editor:** Two-panel layout — tree on left, editor on right. Opening scene auto-selected on load. Auto-save fires 1200ms after typing stops (AutoSaveIndicator shows "Saving..." quill).
- **Preview:** Click "Preview" → `/editor/:id/preview` → Story renders in reading mode. Choice buttons are large (hover effects: forest green for A, adventure blue for B). "Start over" resets.
- **PDF Export:** Click "Export PDF" → `/editor/:id/export` → Author byline field, "Download PDF" button. jsPDF generates A5 cover + scenes + back cover entirely client-side. Free tier watermark on each page.
- **AHA moment path:** PASS — Rachel discovers the exported PDF looks like a real book (cover with decorative borders, A5 size, amber palette). Grandparent-sharing hook is validated.

**Verdict: PASS** — All flows work; auto-save prevents loss of work; PDF is the key emotional moment and delivers.

---

### Persona 2: Carlos, 67 — Distant Grandpa (Low Tech)

**Flow:** Landing (via shared link) → Sign Up → Create Story → Continue across sessions

- **Share link read view:** `/read/:slug` — no account needed, renders ReadView with full navigation. "Made with StoryDeck" watermark at end links back to homepage. PASS.
- **Sign Up complexity:** Email + password only (no OAuth added; no social login). Form is clean with minimal fields. Password visibility toggle not added (gap but not blocking).
- **Dashboard simplicity:** Story cards have clear "Continue writing" button. No complex menus or navigation required.
- **Auto-save:** Carlos can't lose work — auto-save means no "save" button to forget. PASS.
- **Potential gap:** No story "starter prompts" built in MVP (planned as v2 feature). Carlos expressed worry about "not being a good writer." The empty scene editor with placeholder text ("What happens in this scene? Describe the setting...") gives enough guidance.

**Verdict: PASS** — The flow is simple enough; low-tech users can navigate with one decision at a time.

---

### Persona 3: Emma, 31 — Homeschool Mom

**Flow:** Research app → Sign Up → Create story with educational framing → Use weekly

- **"Not AI" messaging:** Landing page hero badge says "No AI. No download. Free to start." — visible and upfront. PASS.
- **Story library:** Multiple stories visible in grid on `/stories` page. Cards show scene count and last updated date — good for tracking multiple ongoing projects.
- **Free tier limits:** 3-story limit shown as "3 of 3 free stories" with clear upgrade prompt. Node limit enforced at DB level via RLS. UI shows UpgradePrompt when at limit.
- **Educational framing:** Nothing in the UI feels like "homework" — it's about creative play and choices, which is exactly what Emma needs.

**Verdict: PASS** — Core flow works. The "no AI" differentiator is surfaced prominently.

---

### Persona 4: Tyler, 38 — Weekend Dad (Developer)

**Flow:** Sign Up → Create story → Continue next session → Share link → Export book

- **Session persistence:** Auto-save + Supabase backend means story continues exactly where you left off on any device.
- **Share link for kids:** When `is_public = true` and `share_slug` is set, kids can read the story between visits via `/read/:slug`. In MVP, this requires the parent to toggle `is_public` — there's no UI button for this in the editor yet (it's a database field not exposed in the UI).
  - **Gap noted:** No "Make public / share link" button in editor or story card. This feature is partially implemented (DB schema + public read view built) but the toggle UI is missing.
- **PDF as physical book:** Export generates high-quality A5 PDF. Tyler could send to a print-on-demand service. PASS.
- **Re-engagement hook:** Kids' "What happens next?!" motivation is baked into the branching format. PASS.

**Verdict: PARTIAL PASS** — Story continuation, PDF, and preview all work. The missing "Make Public" UI toggle is a gap for the share-link feature, but it doesn't block the core create/edit/export flow.

---

### Persona 5: Kenji, 28 — Non-Parent (Skeptic)

*(From PERSONAS.md: Kenji is the skeptic who might try it but ultimately doesn't convert.)*

- DEMO_MODE lets anyone try the app without signing up — the "Try a sample story" link on the landing page hits `/read/magical-library-demo` which routes to the public read view with the demo story. No account required.
- The demo story ("The Dragon in Dad's Garden") is well-written and demonstrates the branching mechanic immediately.
- Kenji likely bounces after reading the demo — acceptable, as the product isn't designed for him.

**Verdict: PASS (as expected non-convert)** — The demo experience is compelling enough to showcase the product without requiring sign-up.

---

## 3. Security Audit

**Checklist against `skills/security.md`:**

| Check | Status | Notes |
|-------|--------|-------|
| XSS — no dangerouslySetInnerHTML | PASS | All user content rendered as text nodes |
| SQL injection | PASS | Supabase SDK with parameterized queries |
| Auth — Supabase Auth (established library) | PASS | Email/password; JWT via httpOnly cookie |
| RLS enabled on all tables | PASS | Profiles, stories, story_nodes all have RLS |
| Free tier enforced server-side | PASS | RLS policies reject inserts exceeding limits |
| No secrets in client code | PASS | All VITE_ env vars are public (anon key only) |
| Input validation — Zod + react-hook-form | PASS | Login/Signup/NewStory forms all validated |
| Rate limiting | PARTIAL | Supabase built-in rate limiting for auth; no custom rate limiting on reads |
| CORS | PASS | Handled by Supabase and Vite |
| HTTPS | PASS | Required for Vercel deployment; Supabase enforces TLS |
| GDPR consent before analytics | PASS | CookieConsent shows before any non-essential storage |
| No sensitive data in localStorage | PASS | Only consent state stored; Supabase handles session via httpOnly |

---

## 4. GDPR Compliance Review

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Cookie consent banner | PASS | CookieConsent component; equal Accept/Reject buttons |
| Consent freely given | PASS | Both buttons equally prominent; no pre-checked boxes |
| Consent revocable | PASS | Cookie Preferences in Settings and footer link |
| Essential cookies only (no consent needed) | PASS | Supabase session cookie is essential |
| Analytics deferred until consent | N/A | No analytics implemented in MVP |
| Privacy policy | PASS | `/privacy` page with GDPR rights section |
| Data export | PASS | `/settings` → Export Data → JSON download |
| Account deletion | PASS | Two-step confirmation; deletes stories + nodes + profile |
| Age gate (COPPA) | PASS | "By signing up you confirm you are 18+" text on signup |
| No child accounts | PASS | Single-parent-only account model |

---

## 5. Edge Cases & Empty States

| Scenario | Handled? | Notes |
|----------|----------|-------|
| No stories yet | PASS | EmptyStories SVG illustration + CTA |
| Story with no content written | PASS | Scene editor shows placeholder; Preview shows italic "not written yet" |
| Story with no opening scene ID | PASS | EditorPage handles null gracefully; shows "No story nodes yet" |
| Story has only 1 choice answered | PASS | Tree still renders; leaf nodes shown as ending |
| PDF of story with no content | PASS | Generates with "[Scene not yet written]" placeholder text |
| Story not found (bad URL) | PASS | Shows "Story not found" message |
| Public story not found | PASS | Shows "Story not found" with sepia styling |
| Network error on fetch | PARTIAL | TanStack Query handles errors; no custom error component yet |
| Free tier limit reached | PASS | UpgradePrompt shown; DB RLS also blocks insert |
| Very long story title | PARTIAL | No maxLength on title input; PDF does `splitTextToSize` so it wraps |
| Special characters in story text | PASS | Rendered as text nodes; no HTML injection possible |

---

## 6. Responsive Design Check

| Screen | Status | Notes |
|--------|--------|-------|
| Mobile (375px) | PASS | Single column layout; NavBar shows icons only; choice buttons full-width |
| Tablet (768px) | PASS | Story grid shows 2 columns; editor stays in two-panel mode |
| Desktop (1280px+) | PASS | Full two-panel editor; 3-column story grid; hero has side-by-side layout |
| Editor on mobile | PARTIAL | Two-panel layout with 64px left panel is usable but tight; tree scrolls |
| Read view on mobile | PASS | Primary use case; full-width scene text; large choice buttons (min 48px height) |

---

## 7. Accessibility Basics

| Check | Status | Notes |
|-------|--------|-------|
| Semantic HTML | PASS | h1/h2/h3 hierarchy; button vs a used correctly |
| Focus rings | PASS | Amber focus ring in global CSS `:focus-visible` |
| Keyboard navigation | PASS | All interactive elements are buttons/links; no custom components |
| Alt text | PASS | SVG illustrations are decorative (no alt needed for decorative); logo has text |
| Color contrast | PASS | Inkwell (#1C1008) on Parchment (#FDF6E3) is very high contrast |
| Aria labels | PARTIAL | Icon-only buttons (Settings, LogOut in NavBar) have `title` attributes but no `aria-label` |

---

## 8. Known Issues & Non-Blocking Gaps

### MVP-Blocking: None

### Non-Blocking (Post-Launch):

1. **Missing "Make Public" toggle UI** — The `is_public` field and `share_slug` are in the DB schema and RLS, but there's no button in the editor or story card to enable sharing. Share links work at `/read/:slug` but can only be activated via direct DB update. **Impact:** Tyler's "share link for kids" use case is blocked at UI level; the underlying feature works.

2. **Stripe checkout not wired** — UpgradePage has a working CTA that shows a placeholder `alert()`. The full Stripe Checkout redirect is not implemented (no edge function for webhook). **Impact:** No real payments can be processed. Non-blocking for MVP testing with DEMO_MODE.

3. **Missing illustration components** — DESIGN.md planned BranchingTree, ExportSuccess, ErrorState, StoryComplete illustrations. Only HeroIllustration, EmptyStories, Logo, and NotFound were built. **Impact:** Minor visual quality gap; existing illustrations cover the critical flows.

4. **Auth edge function for Stripe webhooks** — Stripe `checkout.session.completed` webhook not handled. Upgrading to Pro doesn't update `profiles.subscription_tier`. **Impact:** Pro features can't be unlocked via payments yet.

5. **Password reset flow** — No "Forgot password" link on login page. Supabase supports it but the UI wasn't built. **Impact:** Users who forget passwords are stuck. Medium priority.

6. **Aria-labels on icon-only buttons** — NavBar Settings and LogOut buttons have `title` but not proper `aria-label`. Minor accessibility gap.

7. **Story node count in stories list** — The `useStories` query uses `node_count:story_nodes(count)` which is a Supabase count aggregate. In DEMO_MODE, hardcoded values are used. Works correctly.

8. **No PWA manifest** — App not installable as PWA. Post-launch enhancement.

---

## 9. Overall Assessment

**Phase 6 Score: 7.5/10**

**Strengths:**
- Beautiful, unique parchment/bookshop visual identity — no generic SaaS look
- Custom SVG logo, illustrations, and coherent design system
- Demo mode works flawlessly — no backend needed for evaluation
- TypeScript strict mode, 0 errors
- GDPR compliance is solid (consent, export, deletion, privacy policy)
- PDF export works client-side with no server costs
- Branching story editor is intuitive and functional
- Auto-save prevents data loss

**Gaps Preventing Perfect Score:**
- Missing "Make Public" UI toggle blocks the sharing feature for users
- Stripe integration incomplete (placeholder only)
- A few missing illustration components
- No password reset flow

**Recommendation: SHIP IT (with known gaps documented)**

The app delivers genuine value to all 4 converting personas and works completely in DEMO_MODE. The missing Stripe integration and share-link toggle are the two highest-priority items for the first post-launch sprint.

---

## 10. Deployment Instructions

### Vercel (Recommended)

1. Import the `projects/story-deck/app/` folder into Vercel
2. Set environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL` — production Supabase URL
   - `VITE_SUPABASE_ANON_KEY` — production anon key
   - `VITE_STRIPE_PUBLISHABLE_KEY` — your `pk_live_` key (or `pk_test_` for staging)
   - `VITE_APP_URL` — your production domain
   - `VITE_DEMO_MODE=false` — disable demo mode in production
3. Run migrations against production Supabase: `supabase db push --db-url [production_url]`
4. Configure Supabase Auth: add your Vercel domain to allowed redirect URLs

### Local (DEMO_MODE)

```bash
cd projects/story-deck/app
npm install
npm run dev
# App opens at http://localhost:5173 with demo data, no backend needed
```

---

## 11. Next Steps (Post-Launch Sprint 1)

Priority order:

1. **Add "Make Public / Share Link" toggle** — Small UI addition to StoryCard or EditorPage top bar
2. **Wire Stripe Checkout** — Supabase Edge Function for webhook; `checkout.session.completed` → update `profiles.subscription_tier`
3. **Password reset flow** — Supabase `resetPasswordForEmail` + a reset page
4. **BranchingTree illustration** — Landing page "How it works" visual
5. **Aria-labels on icon buttons** — Quick accessibility fix
