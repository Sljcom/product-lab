# ResumeForge — Project Structure

> Phase 4: Design & Feature Planning (2026-02-17)

---

## Directory Layout

```
projects/resumeforge/app/
├── public/
│   ├── favicon.ico
│   ├── og-image.png               # Default OG image for social sharing
│   └── templates/                  # Resume template thumbnails
│       ├── classic.png
│       ├── modern.png
│       └── minimal.png
│
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (fonts, metadata, providers)
│   │   ├── page.tsx                # Landing page (/) — SSR for SEO
│   │   ├── globals.css             # Tailwind imports + global styles
│   │   ├── not-found.tsx           # 404 page
│   │   ├── error.tsx               # Error boundary
│   │   │
│   │   ├── tailor/                 # Core tool page (THE product)
│   │   │   ├── page.tsx            # Tool page — upload, paste, tailor
│   │   │   ├── ResumeUploader.tsx  # Drag & drop / paste resume (client)
│   │   │   ├── JobDescInput.tsx    # JD textarea + keyword extraction (client)
│   │   │   ├── MatchScore.tsx      # Visual ATS match score display (client)
│   │   │   ├── TailoredResult.tsx  # Side-by-side original vs tailored (client)
│   │   │   ├── KeywordBreakdown.tsx # Matched/missing/added keywords (client)
│   │   │   ├── DownloadButtons.tsx # PDF/DOCX download with template picker (client)
│   │   │   └── UpgradePrompt.tsx   # Free tier limit upsell (client)
│   │   │
│   │   ├── (auth)/                 # Auth route group
│   │   │   ├── login/
│   │   │   │   └── page.tsx        # Login / Sign up page
│   │   │   └── callback/
│   │   │       └── route.ts        # Supabase OAuth callback
│   │   │
│   │   ├── dashboard/              # Logged-in user area (protected)
│   │   │   ├── layout.tsx          # Dashboard layout
│   │   │   ├── page.tsx            # Dashboard home (resumes, recent tailorings)
│   │   │   ├── ResumeCard.tsx      # Saved resume preview card
│   │   │   ├── TailoringCard.tsx   # Past tailoring summary card
│   │   │   │
│   │   │   ├── history/
│   │   │   │   ├── page.tsx        # Full tailoring history
│   │   │   │   └── HistoryTable.tsx # Sortable history table
│   │   │   │
│   │   │   └── settings/
│   │   │       ├── page.tsx        # Account settings
│   │   │       ├── SubscriptionCard.tsx  # Current plan + manage
│   │   │       ├── DataExport.tsx        # Export data button
│   │   │       └── DeleteAccount.tsx     # Delete account with confirm
│   │   │
│   │   ├── (marketing)/            # Marketing route group
│   │   │   └── pricing/
│   │   │       └── page.tsx        # Pricing page with plan comparison
│   │   │
│   │   ├── (legal)/                # Legal pages route group
│   │   │   ├── privacy/
│   │   │   │   └── page.tsx        # Privacy policy
│   │   │   └── terms/
│   │   │       └── page.tsx        # Terms of service
│   │   │
│   │   └── api/
│   │       ├── tailor/
│   │       │   └── route.ts        # POST: AI resume tailoring endpoint
│   │       ├── parse/
│   │       │   └── route.ts        # POST: Parse uploaded resume file
│   │       ├── score/
│   │       │   └── route.ts        # POST: Calculate ATS match score
│   │       ├── download/
│   │       │   └── route.ts        # POST: Generate PDF/DOCX for download
│   │       ├── account/
│   │       │   ├── route.ts        # DELETE: Delete account (GDPR)
│   │       │   └── export/
│   │       │       └── route.ts    # GET: Export user data (GDPR)
│   │       └── webhooks/
│   │           └── stripe/
│   │               └── route.ts    # Stripe webhook handler
│   │
│   ├── components/                 # Shared UI components
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Progress.tsx        # Progress bar (for match score)
│   │   │   └── Spinner.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx          # Site header (nav, auth status)
│   │   │   └── Footer.tsx          # Site footer
│   │   └── CookieConsent.tsx       # GDPR cookie consent banner
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts           # Browser Supabase client
│   │   │   ├── server.ts           # Server Supabase client (cookies)
│   │   │   └── admin.ts            # Service role client (admin ops)
│   │   ├── ai/
│   │   │   ├── client.ts           # Anthropic Claude client setup
│   │   │   ├── tailor.ts           # Resume tailoring logic (prompt + parse)
│   │   │   ├── score.ts            # ATS match scoring logic
│   │   │   └── keywords.ts         # JD keyword extraction
│   │   ├── resume/
│   │   │   ├── parse-pdf.ts        # PDF text extraction (pdf-parse)
│   │   │   ├── parse-docx.ts       # DOCX text extraction (mammoth)
│   │   │   ├── generate-pdf.ts     # Generate tailored PDF (@react-pdf/renderer)
│   │   │   └── generate-docx.ts    # Generate tailored DOCX (docx)
│   │   ├── stripe/
│   │   │   ├── client.ts           # Stripe server client
│   │   │   ├── checkout.ts         # Create checkout sessions
│   │   │   └── webhooks.ts         # Webhook event handlers
│   │   ├── consent.ts              # Cookie consent state management
│   │   └── utils.ts                # General utilities
│   │
│   ├── hooks/
│   │   ├── useConsent.ts           # Cookie consent hook
│   │   └── useTailoring.ts         # Tailoring state management hook
│   │
│   ├── types/
│   │   ├── database.ts             # Supabase generated types
│   │   ├── resume.ts               # Resume-related types
│   │   └── tailoring.ts            # Tailoring session types
│   │
│   └── validations/
│       ├── resume.ts               # Zod: resume upload validation
│       ├── tailoring.ts            # Zod: tailoring request validation
│       └── account.ts              # Zod: account-related validation
│
├── middleware.ts                    # Auth middleware (protect /dashboard/*)
├── next.config.ts                  # Next.js config (security headers)
├── tailwind.config.ts              # Tailwind configuration
├── tsconfig.json                   # TypeScript config (strict: true)
├── .env.example                    # Environment variable template
├── .env.local                      # Local env vars (gitignored)
├── .gitignore
└── package.json
```

---

## Key Architectural Decisions

### 1. API Routes for AI Processing
AI tailoring happens server-side via API routes (not Server Actions) because:
- AI calls take 10-30 seconds — need streaming/progress feedback
- File upload handling (PDF/DOCX parsing) is server-side only
- Rate limiting is easier on API routes
- Anonymous users (no auth) need public API access

### 2. Dedicated AI Module (`lib/ai/`)
All AI logic isolated in `lib/ai/`:
- `tailor.ts` — the core tailoring prompt and response parsing
- `score.ts` — ATS match score calculation
- `keywords.ts` — JD keyword extraction
Easy to swap AI providers (Claude → OpenAI) by changing the client, not the logic.

### 3. Resume Processing Module (`lib/resume/`)
File format handling isolated:
- `parse-pdf.ts` / `parse-docx.ts` — input parsing (server-side only, these libraries don't work in browser)
- `generate-pdf.ts` / `generate-docx.ts` — output generation
Each format has its own file for maintainability.

### 4. Stripe Module (`lib/stripe/`)
Payment logic isolated from app logic:
- `checkout.ts` — create Checkout sessions
- `webhooks.ts` — handle subscription lifecycle events
- Easy to test and maintain separately

### 5. Co-located Components
The `/tailor` route has 7 co-located components because it's the most complex page:
- `ResumeUploader` — file upload / paste input
- `JobDescInput` — JD textarea
- `MatchScore` — visual score display
- `TailoredResult` — side-by-side comparison
- `KeywordBreakdown` — keyword analysis
- `DownloadButtons` — export options
- `UpgradePrompt` — free tier limit prompt

### 6. Server vs Client Components

| Component | Server/Client | Why |
|-----------|--------------|-----|
| Landing page (`/`) | Server | SEO, static marketing content |
| Tool page (`/tailor/page.tsx`) | Server (shell) | Minimal server, loads client components |
| ResumeUploader | Client | File upload, drag & drop, state |
| MatchScore | Client | Animated score, real-time updates |
| TailoredResult | Client | Interactive diff view |
| Dashboard page | Server | Auth check, data fetch |
| Pricing page | Server | SEO, static content |
| Cookie consent | Client | localStorage, browser API |

---

## File Count Estimate

| Category | Files | Notes |
|----------|-------|-------|
| Pages/routes | ~12 | Landing, tailor, login, dashboard, history, settings, pricing, legal |
| Co-located components | ~12 | Tailor page (7), dashboard (4), settings (3) |
| Shared components | ~10 | UI primitives + layout + consent |
| API routes | ~6 | tailor, parse, score, download, account, stripe webhook |
| Lib modules | ~13 | Supabase (3), AI (4), resume (4), stripe (3), consent, utils |
| Hooks | ~2 | useConsent, useTailoring |
| Types | ~3 | database, resume, tailoring |
| Validations | ~3 | resume, tailoring, account |
| Config | ~5 | next.config, tsconfig, tailwind, .env, middleware |
| **Total** | **~66 files** | Manageable MVP scope |
