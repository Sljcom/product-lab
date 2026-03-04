# HobbyHub

> A modern, free community platform for hobby groups to organize recurring meetups, manage members, share resources, and communicate — replacing the declining Meetup with a purpose-built tool for recurring hobby communities.

## Status
- [x] Phase 2: Market Research — PASSED (2026-02-15)
- [x] Phase 3: Persona Testing — PASSED (2026-02-15)
- [x] Phase 4: Design & Features — PASSED (2026-02-15)
- [x] Phase 5: Development — COMPLETE (2026-02-15)
- [x] Phase 6: Review — COMPLETE (2026-02-15)

### Phase 5 Feature Checklist
- [x] Project initialization (Next.js 15, TypeScript, Tailwind, Supabase)
- [x] Authentication (Supabase Auth — email/password + Google OAuth)
- [x] UI primitives (Button, Input, Textarea, Select, Card, Badge, Avatar, Modal, Spinner)
- [x] Layout (Header with auth state + mobile menu, Footer)
- [x] Cookie consent banner (GDPR)
- [x] Landing page with hero, features, CTA
- [x] Group creation wizard (3-step with optional first event)
- [x] Group detail page (SSR, SEO metadata, join button, events, members)
- [x] Group edit page (name, category, location, visibility, delete)
- [x] Members page (list with roles, promote/remove actions)
- [x] Browse/search groups (category filter, text search, pagination)
- [x] Event creation page (title, date/time, location, capacity, recurrence)
- [x] Event detail page (SSR, RSVP buttons, attendee list, capacity/waitlist)
- [x] Event edit page (update + delete)
- [x] Dashboard (my groups, upcoming events, RSVP status)
- [x] Profile settings (edit name/bio/location)
- [x] Data export (JSON download — GDPR)
- [x] Account deletion (GDPR — cascading deletes)
- [x] Privacy policy page
- [x] Terms of service page
- [x] TypeScript compiles with zero errors

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** TailwindCSS + clsx
- **Auth & Database:** Supabase (Auth + PostgreSQL)
- **Validation:** Zod
- **Hosting:** Vercel (recommended)

## Getting Started

### Prerequisites
- Node.js 18+
- A Supabase project (free tier: [supabase.com](https://supabase.com))

### Setup
1. Install dependencies:
   ```bash
   cd projects/hobbyhub/app
   npm install
   ```
2. Create `.env.local` from the template:
   ```bash
   cp .env.example .env.local
   ```
3. Fill in your Supabase credentials in `.env.local`
4. Set up the database — run the SQL from `STRUCTURE.md` in your Supabase SQL editor
5. Run `npm run dev` and open [http://localhost:3000](http://localhost:3000)

## Problem
Meetup has declined — organizers are paywalled ($23-50/mo+), the UX is bloated, and it feels corporate. Facebook Groups are buried by algorithms and ads. Discord is too complex for non-tech users. WhatsApp/GroupMe groups lack structure (no events, no RSVPs, no history). Hobby groups resort to texting + spreadsheets. The people who organize pickleball leagues, book clubs, running groups, and board game nights need a simple, free tool built specifically for recurring group activities.

## Solution
A free community platform designed for recurring hobby groups. Each group gets a shareable join link, recurring event scheduling, RSVP tracking, member directory, group chat, and photo albums. Simple enough for a 60-year-old book club organizer. Free for organizers (vs Meetup's $23/mo+). Premium features for power users who want custom branding, analytics, and dues collection.

## Target Audience
Hobby group organizers and members: pickleball leagues, book clubs, running groups, board game nights, gardening clubs, photography walks, cycling groups, maker spaces. Estimated 50M+ Americans participate in organized hobby groups.

## Key Differentiator
1. **Free for organizers** — Meetup charges $23-50/mo+, we charge $0
2. **Built for recurring groups** — not one-off events (Eventbrite) or general chat (Discord)
3. **Simple enough for anyone** — no tech skills needed, works for 60-year-old book club organizers
4. **Mobile-first** — because that's where group coordination happens
5. **Shareable join links** — no app install required for members (web-first)

## Origin
Brainstormed during Phase 1 Ideation Cycle 2 on 2026-02-15. Score: 8/10.
Second-highest scoring idea from cycle 2. Advancing to Phase 2 alongside FreelancerKit (9) and SubTrack (8).

## Budget
- **Startup cost:** $0-15 (domain + free-tier services)
- **Monthly:** $0 (Supabase + Vercel free tier)
