# ResumeForge

> Upload your master resume once, paste any job description, and get a professionally tailored resume + cover letter in seconds — with ATS keyword matching and a visual match score.

## Status
- [x] Phase 2: Market Research — COMPLETE
- [x] Phase 3: Persona Testing — COMPLETE (4/5 personas would try, 4 payers)
- [x] Phase 4: Design & Features — COMPLETE (10 Must Haves, ~66 files, Next.js + Supabase + Claude + Stripe)
- [x] Phase 5: Development — COMPLETE (TypeScript clean, all Must Have features built)
- [x] Phase 6: Review — COMPLETE (8.6/10, 4 pre-launch fixes identified, see REVIEW.md)

## Problem
Job seekers send the same generic resume everywhere. ATS (Applicant Tracking Systems) auto-reject 75% of applications based on keyword matching. Tailoring each resume manually takes 30-60 minutes per application. People apply to 50-200+ jobs before getting an offer — that's 25-100 hours of resume editing. Existing tools are either expensive ($29-49/mo), overly complex, or produce robotic AI-sounding text.

## Solution
A focused AI resume tailoring tool that does one thing brilliantly:
1. **Upload** your master resume once (PDF, DOCX, or paste text)
2. **Paste** any job description
3. **Get** a tailored resume with matched keywords highlighted, rewritten bullet points, and a visual ATS match score (0-100%)
4. **Download** as PDF or DOCX, ready to submit
5. **Optional:** Generate a matching cover letter

No bloated job tracker, no career coaching, no fluff — just fast, accurate resume tailoring.

## Quick Start

```bash
cd projects/resumeforge/app
cp .env.example .env.local
# Fill in your environment variables (Supabase, Anthropic, Stripe)
npm install
npm run dev
```

### Environment Variables Required
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service role key
- `ANTHROPIC_API_KEY` — Anthropic Claude API key
- `STRIPE_SECRET_KEY` — Stripe secret key
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — Stripe publishable key
- `STRIPE_WEBHOOK_SECRET` — Stripe webhook signing secret
- `STRIPE_PRO_MONTHLY_PRICE_ID` — Stripe monthly price ID
- `STRIPE_PRO_ANNUAL_PRICE_ID` — Stripe annual price ID
- `STRIPE_PRO_LIFETIME_PRICE_ID` — Stripe lifetime price ID

### Database Setup
Run the SQL from `TECH-STACK.md` (Database section) in your Supabase SQL editor to create tables, indexes, and RLS policies.

## Tech Stack
- **Framework:** Next.js 15 (App Router) + TypeScript (strict)
- **Styling:** TailwindCSS + clsx
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth (email + Google OAuth)
- **AI:** Anthropic Claude API (Haiku for keyword extraction, Sonnet for rewriting)
- **Payments:** Stripe (Checkout + Customer Portal + Webhooks)
- **File Processing:** pdf-parse (PDF), mammoth (DOCX), @react-pdf/renderer (PDF gen), docx (DOCX gen)
- **Hosting:** Vercel

## Features Built (Must Have)
- [x] Resume upload & parsing (PDF, DOCX, paste text)
- [x] Job description input with keyword extraction
- [x] AI resume tailoring (Claude Sonnet rewriting)
- [x] Visual ATS match score (0-100%, before/after)
- [x] Keyword breakdown (matched, missing, added)
- [x] Resume download (PDF & DOCX)
- [x] Free tier (3 tailorings/month, no account required)
- [x] User authentication (email + Google OAuth)
- [x] Subscription & payment (Stripe)
- [x] Privacy & GDPR compliance (cookie consent, privacy policy, data export, account deletion)
- [x] Responsive design

## Target Audience
1. **Active job seekers** applying to 10+ jobs
2. **Career changers** pivoting industries
3. **Fresh graduates** maximizing thin resumes
4. **Laid-off tech workers** from AI restructuring
5. **"Quiet applicants"** employed but job hunting

## Key Differentiator
- **Laser-focused:** One thing (tailoring), not a bloated platform
- **Visual ATS match score:** See match before and after
- **Human-readable output:** Natural rewrites, not keyword stuffing
- **Privacy-first:** Auto-deleted after 30 days, never used for AI training
- **Aggressive pricing:** $4.99/mo vs competitors at $29-49/mo
- **Speed:** Tailored resume in under 60 seconds

## Pre-Launch Fixes Required
See `REVIEW.md` for full details. 4 issues must be resolved before public launch:
1. **Create `/api/account/portal` route** — Stripe Customer Portal for subscription management
2. **Create `/api/checkout` route** — Stripe Checkout session initiation for purchases
3. **Wire up UpgradePrompt modal** — Show upgrade dialog on free tier limit (currently dead code)
4. **Validate auth callback redirect** — Prevent open redirect in `/callback` route

## Deployment
Full deployment instructions are in `REVIEW.md` Section 9. Summary:
1. Set up Supabase project (tables, RLS, auth providers)
2. Set up Stripe products and webhook
3. Configure environment variables
4. Deploy to Vercel
