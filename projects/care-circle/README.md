# CareCircle

> A shared family dashboard for coordinating caregiving — medication tracking, activity feed, shared calendar, task delegation, and daily care notes — so everyone stays informed and nothing falls through the cracks.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development — MVP scaffold (core pages, auth, layout, demo data, 0 TS errors)
- [x] Phase 5: Development — TanStack Query hooks, onboarding flow, live Supabase data
- [x] Phase 5: Development — Form modals (AddMedModal, AddTaskModal, AddAppointmentModal) + Modal component
- [x] Phase 5: Development — Settings page (circle settings, member management, data export, delete account)
- [x] Phase 6: Review — Persona walkthroughs, edge cases, responsive, accessibility, security

## Problem
Family caregiving is a coordination nightmare. 63M+ Americans are caregivers, and most coordinate via group texts and scattered notes. Medications get double-administered. Appointments get missed. Siblings argue about who's doing more.

## Solution
CareCircle provides a shared family dashboard for one care recipient. Features include: medication tracker with dosage logging (who gave what, when), shared appointment calendar, task delegation with "claim" system, daily care notes, and a family activity feed.

## Target Audience
- Adult children coordinating care for aging parents
- Siblings splitting caregiving duties across distance
- Sandwich generation families
- Families dealing with chronic illness or post-surgery recovery

## Key Differentiator
Modern, family-first UX for informal caregivers — not a clinical tool for agencies. Privacy-first, affordable ($5.99/mo vs $15-25/mo competitors), built-in viral loop (family invites).

## Quick Start

### Prerequisites
- Node.js 18+ and npm 9+
- Supabase CLI (optional, for auth): `npm install -g supabase`
- Docker (required by Supabase CLI)

### Setup

```bash
cd projects/care-circle/app
npm install
cp .env.example .env

# Option A: With Supabase (full features)
supabase start
supabase status    # Copy API URL + anon key to .env
supabase db reset  # Apply migrations
npm run dev

# Option B: Without Supabase (UI demo only)
npm run dev        # Landing page + demo data on all pages
```

The app runs at `http://localhost:5173`.

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SUPABASE_URL` | Yes | Local: `http://127.0.0.1:54321` |
| `VITE_SUPABASE_ANON_KEY` | Yes | From `supabase status` |
| `VITE_DEV_TOOLS` | No | Show dev toolbar (`true`) |

### Local Email Testing
- Inbucket (confirmation emails): `http://127.0.0.1:54324`
- Supabase Studio: `http://127.0.0.1:54323`

## Tech Stack
- **Frontend:** React 19 + Vite 6 + TypeScript (strict)
- **Styling:** TailwindCSS 4 + clsx
- **State:** Zustand + TanStack Query v5
- **Database:** Supabase (PostgreSQL + Auth + Realtime)
- **Icons:** Lucide React
- **Fonts:** Plus Jakarta Sans + Inter
- **Forms:** React Hook Form + Zod
