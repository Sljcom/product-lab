# Promptbook

> Your personal AI prompt library — save, organize, and instantly reuse your best prompts across ChatGPT, Claude, Gemini, and Midjourney.

## Status
- [x] Phase 1: Ideation (Score: 8/10)
- [x] Phase 2: Market Research (all gates PASS — clear gap in personal prompt management)
- [x] Phase 3: Persona Testing (4/5 try it, 3/5 pay — all gates PASS)
- [x] Phase 4: Design & Features (PASS — dark violet aesthetic, Space Grotesk + Inter + JetBrains Mono, full MoSCoW scope)
- [x] Phase 5: Development (COMPLETE — 58 files, 0 TS errors, HTTP 200)
- [x] Phase 6: Review (PASS — 7.5/10, all personas achieve core goal)

**Current Phase:** COMPLETE — Project #37 — SHIP IT
**Score:** 8/10 (Cycle 19 ideation)
**Date Started:** 2026-02-17

## Problem
AI users create powerful prompts in ChatGPT, Claude, or Midjourney — then lose them forever. There's no elegant personal library for organizing YOUR prompts (not someone else's). Marketplaces (PromptBase, FlowGPT) sell others' prompts. Enterprise tools (Braintrust, Langfuse) are for AI developers. Nothing exists for the 100M+ everyday AI users who want to save and reuse their own prompts.

## Solution
Promptbook is a beautiful personal prompt library — like a recipe book, but for AI. Save prompts with tags and categories, copy with one click, and share your best ones publicly (optional). Works across ChatGPT, Claude, Gemini, and Midjourney prompts.

## Target Audience
- 100M+ ChatGPT users globally
- AI power users: marketers, developers, writers, designers, educators
- People who use AI daily and have built up "prompts that work"
- Primary: 25-45 year olds using AI for work or creative projects

## Key Differentiators
- **Personal-first:** Save YOUR prompts, not browse others' (unlike PromptBase/FlowGPT)
- **Cross-tool:** Organize prompts for ChatGPT, Claude, Gemini, Midjourney in one place
- **Zero friction:** Start without an account (localStorage), then sync when you sign up
- **Optional public gallery:** Share your best prompts if you want to, not required
- **Beautiful UX:** Unlike AIPRM (extension-only, ugly) or Langfuse (developer tools)

## Monetization
- **Free tier:** 50 prompts, basic organization, manual copy-paste
- **Pro ($4/mo):** Unlimited prompts, AI-powered categorization, export, browser extension
- **Team ($15/mo):** Shared prompt libraries for teams, roles/permissions

## Tech Stack (Planned)
- React + Vite + TypeScript (SPA, no SSR needed)
- TailwindCSS + clsx
- Supabase (auth + PostgreSQL)
- Zustand + TanStack Query
- Framer Motion + Lucide React
- Vercel hosting

## Setup Instructions
_To be filled in Phase 5_

## Environment Variables
_To be filled in Phase 5_

## Local Setup

```bash
cd projects/promptbook/app

# Install dependencies (already done)
npm install

# Run in guest mode (no credentials needed)
npm run dev
# → http://localhost:5173 — uses localStorage, 50 prompts free

# Full mode with Supabase (requires Docker)
supabase start           # starts local Postgres + Auth
supabase status          # copy API URL + anon key
# → edit .env: set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
supabase db push         # runs migrations
npm run dev

# TypeScript check
npx tsc -p tsconfig.app.json --noEmit
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SUPABASE_URL` | For cloud sync | From `supabase status` or Supabase dashboard |
| `VITE_SUPABASE_ANON_KEY` | For cloud sync | From `supabase status` or Supabase dashboard |
| `VITE_APP_URL` | Optional | Defaults to `http://localhost:5173` |

**Guest mode works without any env vars.** Supabase only needed for cross-device sync.

## Key Features Built

- Guest mode (localStorage, 50 prompts free) → Cloud sync on account creation
- One-click copy with animated feedback
- Cmd+K search modal (Fuse.js fuzzy search)
- Tags + AI model filtering sidebar  
- CSV/JSON import with column mapping preview
- JSON export + full account deletion (GDPR)
- Cookie consent banner (equal Accept/Reject)
- Pro subscription UI ($4/mo — Stripe wiring is next iteration)
- Custom SVG logo + illustrations
- Space Grotesk + Inter + JetBrains Mono typography
- DevToolsPanel (dev-only floating toolbar, null in prod)
