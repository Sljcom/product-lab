# NestCircle

> A simple, beautiful platform for running small hobby and interest communities — think "Discord meets Notion for non-tech people."

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features — **PASS** (all gate criteria met)
- [x] Phase 5: Development — **COMPLETE** (TypeScript compiles with zero errors)
- [x] Phase 6: Review — **COMPLETE** (Score: 94/100, all personas validated, ready for MVP launch)

## Problem
Micro-communities are the #1 trend of 2026 but the tools are wrong. Discord is confusing for non-gamers. Facebook Groups are cluttered with ads and algorithm-buried posts. Slack is expensive and corporate-feeling. The only purpose-built community platforms (Circle, Mighty Networks) cost $49-219/mo — absurd for a 30-person book club, running group, or craft community. There's no simple, affordable tool for small groups.

## Solution
A lightweight, beautifully designed community platform where anyone can create a "circle" for their group in minutes:
- **Discussions** — structured posts (not chaotic real-time chat) with topics and replies
- **Events** — plan meetups with RSVPs and a shared calendar
- **Resources** — shared files, links, and pinned content
- **Member Directory** — see who's in the group, their interests, roles
- **No signup required for guests** — join a circle via link, browse and RSVP
- Works beautifully on mobile browser — no app download needed

## Target Audience
1. **Hobby group organizers** — book clubs, running groups, craft circles, board game nights (100M+ niche group members worldwide)
2. **Local interest groups** — neighborhood associations, parent groups, volunteer orgs
3. **Small creator communities** — artists, writers, podcasters with 10-200 dedicated fans
4. **Study groups & cohorts** — students, online course learners, professional development groups
5. **Corporate teams** — small company culture groups, ERGs, interest groups

## Key Differentiator
- **Radically simple** — no channels/threads/bots/roles complexity. Create a circle in 2 minutes.
- **Free for small groups** — up to 50 members, no credit card. Circle costs $89/mo for ANY group.
- **Beautiful by default** — warm, inviting design (not Discord's dark gamer aesthetic or Facebook's cluttered UI)
- **Structured, not chaotic** — discussions + events + resources, not unending real-time chat
- **Mobile-first PWA** — works great in any browser, no app download
- **Privacy-first** — no data harvesting, no ads, no algorithm manipulating what you see

## Quick Start

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) project (free tier works)

### Setup

1. **Clone and install:**
   ```bash
   cd projects/nestcircle/app
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   Edit `.env.local` with your Supabase credentials:
   - `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your Supabase anon/public key
   - `SUPABASE_SERVICE_ROLE_KEY` — your Supabase service role key (for server actions)

3. **Run the database migration:**
   Execute the SQL in `supabase/migrations/001_initial_schema.sql` in your Supabase SQL editor. This creates all 10 tables, RLS policies, indexes, and triggers.

4. **Enable Supabase Auth:**
   In your Supabase dashboard, enable Email/Password authentication. Optionally enable Google/GitHub OAuth providers.

5. **Run the dev server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role key |
| `NEXT_PUBLIC_APP_URL` | Yes | App URL (http://localhost:3000 for dev) |
| `RESEND_API_KEY` | No | Resend API key for email notifications |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | No | Plausible analytics domain (only loaded after consent) |

## Features Built

- **Landing page** with hero, features, how-it-works, and CTA sections
- **Auth flow** — signup, login, forgot password, email verification, OAuth callback, password reset
- **Onboarding wizard** — 4-step circle creation with category templates
- **Circles** — browse, create, join via invite link
- **Discussions** — topics, posts with markdown support, threaded comments, pinning
- **Events** — create events, RSVP (going/maybe/can't make it), guest RSVPs
- **Resources** — shared link/file library with categories, pinning
- **Member directory** — roles (owner/admin/member), member list
- **User settings** — profile editing, notification preferences per circle, privacy/data export/delete account
- **Circle settings** — edit name/description/category, invite link sharing, delete circle
- **GDPR compliance** — cookie consent banner, privacy policy page, terms of service page, data export, account deletion
- **Responsive design** — mobile-first with TailwindCSS

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript (strict mode)
- **Styling:** TailwindCSS 4 + clsx
- **Database:** Supabase (PostgreSQL) with RLS policies
- **Auth:** Supabase Auth (email/password + OAuth)
- **State:** React Server Components + Zustand for client state
- **Validation:** Zod schemas for all inputs
- **Icons:** Lucide React
- **Markdown:** react-markdown + remark-gfm
