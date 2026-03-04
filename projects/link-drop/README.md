# LinkDrop

> Save, organize, and share curated collections of links — "Spotify playlists for the web" — with beautiful visual cards, tagging, and public/private collections that anyone can follow.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development
- [x] Phase 6: Review

## Local Setup

### Quick Start (Demo Mode)
```bash
cd app
npm install
npm run dev
```
Runs in **demo mode** by default (`VITE_DEMO_MODE=true`). All features work with realistic mock data, no external services needed.

### With Supabase (Full Auth & Database)
1. Install [Supabase CLI](https://supabase.com/docs/guides/cli)
2. `cd app && supabase start && supabase status` (copy API URL + anon key)
3. Update `.env`: set `VITE_DEMO_MODE=false`, paste Supabase keys
4. `supabase db push` to apply migrations
5. `npm run dev`

## Features Built (MVP)
- [x] Landing page (hero, features, social proof, CTA)
- [x] Auth (login/signup with Supabase + demo mode)
- [x] Dashboard (Drop grid, QuickSave URL bar)
- [x] Drops (create, view, public/private toggle)
- [x] Links (save with OG metadata, tags, visual cards)
- [x] Explore (trending public Drops, category filter, search)
- [x] Follow/unfollow public Drops
- [x] Profile page, Settings (export data JSON, delete account)
- [x] Privacy Policy (GDPR), Cookie consent banner
- [x] Custom SVG illustrations, responsive design, 404 page
- [x] DevToolsPanel (dev-only test user auto-fill)
- [x] Supabase migration with RLS policies

## Tech Stack
React 18 + Vite 7 + TypeScript (strict), TailwindCSS v4, TanStack Query, Zustand, Framer Motion, Lucide React, Plus Jakarta Sans + Inter, Supabase (PostgreSQL + Auth)

## Problem
People save links across 8+ places (browser bookmarks, Notion, Google Docs, Slack DMs, Twitter threads, Pinterest boards, email drafts, sticky notes) and can never find them when needed. Browser bookmarks are invisible and unsearchable. Pocket is for reading later, not organizing or sharing. No tool combines beautiful visual curation + social discovery + followable collections.

## Solution
LinkDrop is a visual bookmark manager with a social layer. Save any link with one click (browser extension or paste), organize into named "Drops" (collections), and optionally share them publicly. Other users can follow your Drops, discover curated link collections by topic, and build their own. Think "Spotify playlists" but for web links.

## Target Audience
- Knowledge workers saving 50+ links/week
- Researchers and students organizing reference material
- Newsletter writers curating content weekly
- Developers maintaining "awesome list" style resources
- Content creators sharing recommended tools/resources with their audience

## Key Differentiator
- **Social + visual** — Beautiful cards with OG images, not a boring text list
- **Follow collections** — Subscribe to curated Drops from experts/creators
- **Browser extension + web app** — Quick save from any page, organize on the web
- **Community discovery** — Explore trending Drops by topic (unlike private-only tools like Pocket)
- **Free core** — Unlimited bookmarks, pay for premium organization features
