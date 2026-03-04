# ShipSafe

> One-click security audit for vibe-coded apps — plain-English vulnerability reports for non-developers.

**Status:** ALL PHASES COMPLETE — Phase 6 Review done, ready for deployment

## Idea Overview
- **Problem:** The vibe coding explosion means millions of non-developers are shipping AI-generated apps with zero security knowledge. 45% of AI-generated code contains security vulnerabilities, and 40% has exploitable bugs. These builders have no idea if their app is safe to deploy — existing security tools speak in developer jargon (CVE scores, OWASP categories) that means nothing to a non-technical founder.
- **Solution:** ShipSafe lets you paste your project files or connect a GitHub repo and instantly get a plain-English security report card. Instead of 'SQL injection vulnerability in line 247,' you see 'Your login form can be tricked into giving away user data — here's a one-click fix.' Color-coded severity (red/yellow/green), fix suggestions written for non-developers, and a 'Safe to Ship' badge you can display publicly.
- **Target Audience:** Non-technical founders and makers using vibe coding tools like Cursor, Lovable, Bolt, and Replit to build apps. Estimated 3.2M+ active vibe coders in 2026, growing rapidly. Also targets indie hackers and solopreneurs shipping side projects.
- **Startup Cost:** $0 — can run static analysis open-source tools (Semgrep, ESLint security plugins) on the backend, hosted on Vercel/Cloudflare free tier
- **Score:** 9/10

## Quick Start

```bash
# Clone and install
cd projects/shipsafe/app
npm install

# Start local Supabase (requires Docker Desktop)
npx supabase start

# Copy environment file (already generated with local Supabase keys)
# .env.local should already exist — verify Supabase keys match `npx supabase status`

# Start dev server
npm run dev
```

Open http://localhost:3000 — the app runs fully locally with DEMO_MODE=true.

### What you need to supply manually
- **Stripe keys** (optional): Get test keys from https://dashboard.stripe.com/test/apikeys
- Everything else works out of the box with local Supabase and demo mode

## Tech Stack
- **Framework:** Next.js 15 (App Router) + TypeScript (strict mode)
- **Styling:** TailwindCSS 4 + clsx
- **Icons:** Lucide React (no emojis)
- **Fonts:** Inter (headings + body) + JetBrains Mono (code) via next/font
- **Animations:** Framer Motion
- **Validation:** Zod
- **Database:** Supabase (PostgreSQL) with CLI for local dev
- **Auth:** Supabase Auth (email/password + magic link)
- **Payments:** Stripe (test mode)
- **Hosting:** Vercel

## Features Built (MVP)

### Core
- [x] Code paste scanning (multi-file with tabs)
- [x] Security scanning engine (16+ rules across 5 categories)
- [x] Plain-English report card with A-F grades
- [x] Animated GradeRing component
- [x] Expandable finding cards with fix instructions
- [x] Copy-to-clipboard for fix code

### Scanning Rules
- [x] Exposed API keys (Stripe, OpenAI, Supabase service role, hardcoded secrets)
- [x] SQL injection via string concatenation
- [x] XSS via dangerouslySetInnerHTML and eval()
- [x] Missing auth on API routes
- [x] Missing input validation (Zod check)
- [x] CORS wildcard detection
- [x] Sensitive data in console.log
- [x] Sensitive data in localStorage
- [x] Stack traces exposed to users
- [x] Missing rate limiting
- [x] HTTP instead of HTTPS
- [x] Passed checks (positive feedback for safe patterns)

### Pages
- [x] Landing page with hero, how-it-works, example report, trust signals
- [x] Scan page with multi-file code input, demo code loader
- [x] Report page with grade ring, severity filters, finding cards
- [x] Pricing page with 3 tiers, FAQ section
- [x] Dashboard with stats, recent scans, plan status
- [x] Scan history page
- [x] Settings page with profile, subscription, privacy/data management
- [x] Privacy policy page (GDPR compliant)
- [x] Terms of service page
- [x] Custom 404 and error pages with SVG illustrations

### Infrastructure
- [x] Supabase CLI config + 4 database migrations (profiles, scans, findings, subscriptions)
- [x] Row Level Security on all tables
- [x] Supabase auth helpers (browser + server + middleware)
- [x] Stripe webhook endpoint (DEMO_MODE ready)
- [x] Security headers (X-Content-Type-Options, X-Frame-Options, etc.)
- [x] Cookie consent banner (GDPR — Accept/Reject equally visible)
- [x] DevToolsPanel (dev-only floating toolbar)
- [x] .env.example + .env.local with local defaults

## Why Better Than Competitors
ShipSafe is built specifically for the non-developer who just vibe-coded their first app and needs to know 'is this safe?' before going live. No IDE required, no developer knowledge assumed. Reports are in plain English with one-click fix suggestions.

## Competitors
- Snyk — powerful but designed for experienced developers, overwhelming UI and jargon-heavy reports
- VibeSecurity — real-time IDE scanning but requires VS Code/IntelliJ setup, not accessible for Lovable/Bolt users
- PinusX VibeScans — free browser-based scanner but limited to pasting code, no repo connection, no fix guidance

## Status Checklist
- [x] Phase 1: Ideation (sourced from researcher worker)
- [x] Phase 2: Market Research & Validation
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Feature Planning
- [x] Phase 5: Development
- [x] Phase 6: Review
