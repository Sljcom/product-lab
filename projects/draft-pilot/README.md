# DraftPilot

> A distraction-free writing environment with real-time style coaching — readability score, sentence complexity, passive voice detection, adverb counting, and more — all running 100% locally in your browser. Your text never leaves your device.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development (MVP Complete)
- [x] Phase 6: Review (All gates passed)

## Quick Start

```bash
# Clone and install
cd projects/draft-pilot/app
npm install

# Start the dev server
npm run dev
```

Open http://localhost:5173 in your browser. That's it — no database, no API keys, no accounts needed.

## Features (MVP)

- **Distraction-Free Editor** — TipTap-based rich text editor with markdown shortcuts. Dark/light mode.
- **Real-Time Readability Score** — Flesch-Kincaid grade level and reading ease, updated as you type.
- **Sentence Complexity Highlighting** — Sentences colored by difficulty: green (easy), yellow (moderate), red (hard), deep red (very hard).
- **Passive Voice Detection** — Highlights passive constructions with percentage tracking. Target: under 15%.
- **Adverb Counter** — Counts and highlights adverbs for stronger, more precise writing.
- **Word Stats** — Word count, sentence count, paragraph count, avg sentence length, reading time.
- **Metrics Sidebar** — All writing metrics visible at a glance with real-time updates.
- **Multiple Documents** — Create, switch between, and delete documents. All saved in localStorage.
- **Export** — Export to plain text (.txt), Markdown (.md), or copy to clipboard.
- **Landing Page** — Public landing page explaining the product with a visual demo.
- **Privacy Policy** — Complete privacy page. No data collection, no cookies, no tracking.
- **Cookie Consent** — GDPR-compliant banner (informing users no cookies are used).
- **Dark Mode** — Full dark mode support with theme toggle and system preference detection.

## Architecture

Pure client-side SPA. All text analysis runs in the browser with zero server dependency.

```
React 19 + Vite 7 + TailwindCSS 4
├── TipTap Editor (rich text + real-time decorations)
├── Custom NLP Engine (readability, passive voice, adverbs)
├── Zustand (state management)
└── localStorage (document persistence)
```

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 + Vite 7 | Framework & build |
| TailwindCSS 4 | Styling |
| TipTap (ProseMirror) | Rich text editor |
| Zustand | State management |
| Lucide React | Icons |
| Framer Motion | Animations |
| Literata / Inter / JetBrains Mono | Typography |

## Problem

Writers want to improve their STYLE, not just their grammar. Grammarly catches typos but doesn't coach you to write better. ProWritingAid offers deep analysis but costs $20/mo and sends your text to the cloud. Hemingway Editor is excellent but hasn't significantly evolved since launch and now charges $100/year for AI features. No tool combines real-time style feedback with a beautiful writing environment and complete privacy.

## Solution

DraftPilot is a minimalist writing environment with a built-in style coach. As you type, it analyzes your writing in real-time: readability grade level, sentence length distribution, passive voice percentage, adverb overuse, and more. All analysis runs locally via client-side NLP — your text never leaves your browser.

## Key Differentiator

Style coaching (not grammar checking) + distraction-free editor + 100% local processing. Competitors are either grammar-focused (Grammarly), cloud-dependent (ProWritingAid), or stale (Hemingway). DraftPilot is the privacy-first style coach for writers who want to improve, not just correct.
