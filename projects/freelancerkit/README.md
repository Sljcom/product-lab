# FreelancerKit

> The all-in-one business tool for solo freelancers — proposals, contracts, invoicing, project tracking, and client communication in one place. No subscription required.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing — ALL GATES PASSED (5/5 personas would try, 4/5 would pay)
- [x] Phase 4: Design & Features — ALL GATES PASSED (5 Must Haves, 10 screens, value in 2 clicks)
- [x] Selection Gate: WON (8.75 vs HobbyHub 7.50) — Approved for Phase 5
- [x] Phase 5: Development — COMPLETE (89 files, 9,899 lines, 0 TypeScript errors)
- [x] Phase 6: Review — COMPLETE (persona walkthroughs, security check, a11y audit, deployment instructions)

## Phase 5 Development Summary

**All 5 Must Have features built:**
- [x] Client Management — CRUD, search/filter, detail view, portal link sharing
- [x] Proposals & Contracts — Template selector (6 templates), rich editor, deliverables, pricing, status tracking
- [x] Invoicing & Payments — Line items editor, tax/discount, auto-numbering, payment recording, status tabs
- [x] Project Tracker — Kanban board, task cards with priority/due dates, time tracking (start/stop), progress bar
- [x] Client Portal — Public token-based access, pending documents, outstanding invoices, project status

**Supporting features:**
- [x] Auth (Supabase) — Sign up/sign in, session management, route protection
- [x] Dashboard — Revenue stats, outstanding/overdue tracking, quick actions, recent activity
- [x] Settings — Business profile, invoice config, data export (JSON/GDPR), account deletion
- [x] GDPR Compliance — Cookie consent banner, privacy policy, terms of service
- [x] Landing Page — Marketing page with features, pricing tiers (Free/Pro/Pro+)

**Tech stack:** React 18 + Vite 6 + TypeScript (strict) + TailwindCSS 4 + Supabase + TanStack Query + React Router 7 + React Hook Form + Zod + Lucide Icons

## How to Run

```bash
cd projects/freelancerkit/app
npm install
# Copy .env.example to .env and add your Supabase credentials
cp .env.example .env
# Run the Supabase SQL schema from STRUCTURE.md
npm run dev
```

**Environment variables needed:**
- `VITE_SUPABASE_URL` — Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Your Supabase anon key

## Problem
Solo freelancers juggle 5+ disconnected tools: Calendly for scheduling, PandaDoc for proposals, Asana/Trello for projects, FreshBooks for invoicing, Gmail for client communication. Client info is re-entered 4+ times. These tools collectively cost $40-100/month. 85% of freelancers experience late payments because invoicing is disconnected from project milestones. The incumbents (FreshBooks, QuickBooks) are raising prices and adding features freelancers don't need.

## Solution
One clean tool that handles the full freelancer workflow: create a proposal, convert it to a project, track milestones, send invoices, get paid. Each client gets a branded portal to see project status, approve deliverables, and pay. Data stays on your device (local-first option) or syncs to cloud. No subscription — one-time purchase or generous freemium.

## Target Audience
Solo freelancers and independent contractors: web developers, designers, writers, consultants, photographers, coaches. People with 3-15 active clients who want simplicity over enterprise features.

## Key Differentiator
1. **One tool, not five** — replaces the fragmented freelancer tool stack
2. **No subscription** — one-time purchase or generous freemium (anti-subscription positioning in the subscription fatigue era)
3. **Client portal** — each client sees a branded page with project status, deliverables, and payment
4. **Local-first option** — data can stay on device for privacy-conscious freelancers
5. **Opinionated simplicity** — makes decisions for you instead of offering 100 settings

## Origin
Brainstormed during Phase 1 Ideation Cycle 2 on 2026-02-15. Score: 9/10.
Highest-scoring idea from a cycle of 5. Advancing to Phase 2 market research alongside HobbyHub (8) and SubTrack (8).

## Budget
- **Startup cost:** $0-20 (domain + free-tier services)
- **Monthly:** $0 (Supabase + Vercel free tier, Stripe is pay-per-use)
