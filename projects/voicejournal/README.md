# VoiceJournal

> AI voice-to-journal that turns 60-second voice notes into beautifully formatted journal entries with mood tracking and weekly insights.

## Status
- [x] Phase 2: Market Research — COMPLETE
- [x] Phase 3: Persona Testing — COMPLETE
- [x] Phase 4: Design & Features — COMPLETE
- [x] Phase 5: Development — COMPLETE
- [x] Phase 6: Review — COMPLETE

## Problem
70% of would-be journalers give up within a month because writing feels like homework. Existing voice note apps just record audio with no structure or insights. There's no tool that bridges "effortless voice input" with "structured, searchable, insightful journal." Mood tracking apps require manual 1-5 ratings which are arbitrary and tedious.

## Solution
A mobile-first PWA that:
- Turns voice notes into beautifully formatted journal entries via AI transcription
- Automatically detects mood and emotions from speech patterns (no manual rating needed)
- Builds a personal mood dashboard with weekly/monthly insights
- Makes journal entries searchable, taggable, and exportable
- Privacy-first: local processing where possible, encrypted cloud sync

## Target Audience
1. **Would-be journalers** who find writing tedious (huge drop-off market)
2. **Therapy-adjacent users** tracking mood patterns (40M+ Americans use therapy)
3. **Busy professionals** who can voice-note during commute but won't sit down to write
4. **Gen Z and millennials** who already voice-note everything

## Key Differentiator
- **Voice-first, not voice-added:** Built around speaking, not typing with voice as an afterthought
- **AI mood detection from speech:** No manual mood ratings — AI analyzes tone, word choice, and patterns
- **Beautiful journal output:** Voice notes become formatted, searchable entries — not just audio files
- **Privacy-first positioning:** Local-first processing, encrypted sync, no data selling
- **Cheaper than competitors:** $3.99/mo vs Rosebud's $12.99/mo

## Quick Start
See `app/README.md` for detailed setup instructions.

```bash
cd projects/voicejournal/app
npm install
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
npm run dev
```

## Tech Stack
- React 19 + Vite 7 + TypeScript 5.9 + TailwindCSS 4
- Supabase (PostgreSQL, Auth, Edge Functions)
- OpenAI Whisper + GPT-4o-mini (transcription + mood analysis)
- Stripe (payments)
- Zustand + TanStack Query (state management)
