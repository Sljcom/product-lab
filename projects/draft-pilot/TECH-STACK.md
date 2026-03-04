# Tech Stack: DraftPilot

## Platform
- **Type:** Web (no SSR) — SPA. The editor and all analysis run client-side. Zero server dependency for core functionality.
- **Skills File:** `skills/react.md`

## Frontend
- **Framework:** React 19 + Vite 6
- **Editor:** TipTap (ProseMirror-based rich text editor) — extensible, React-native, supports custom marks/decorations for sentence highlighting
- **Styling:** TailwindCSS 4 + clsx
- **State Management:** useState for local, Zustand for global (theme, active document, sidebar state)
- **TypeScript:** strict: true, no `any`, no `unknown`
- **Icons:** lucide-react
- **Animations:** framer-motion (sidebar transitions, metric number animations, landing page)
- **Fonts:** @fontsource-variable/literata, @fontsource-variable/inter, @fontsource/jetbrains-mono
- **NLP Libraries:**
  - Custom readability scoring (Flesch-Kincaid, Coleman-Liau, Automated Readability Index)
  - compromise.js — NLP library for sentence parsing, POS tagging (passive voice, adverb detection)
  - syllable — syllable counting for readability formulas
- **Storage:** localStorage for documents and settings (no server)
- **Payments:** Stripe (for Pro tier only, loaded lazily)

## Backend
- **None for MVP core features.** All analysis runs client-side.
- **Stripe webhooks:** Serverless function on Vercel for payment processing (if implementing Pro tier at launch)
- **Optional future:** Supabase for user accounts + cloud sync (Could Have, not MVP)

## Infrastructure
- **Hosting:** Vercel (free tier — static SPA deployment)
- **CDN:** Vercel Edge Network
- **Domain:** ~$12/year

## Estimated Cost
- **Startup:** ~$12 (domain only)
- **Monthly (any scale):** $0 (static SPA + client-side processing = no server costs)
- **Max Investment:** $50 (domain + Stripe account setup)

## Key Technical Decisions

### Why TipTap?
- ProseMirror-based: the gold standard for rich text editors in React
- Supports custom Decorations: we can add colored backgrounds to sentences based on complexity without modifying the document content
- Extensible: can add custom nodes/marks for metric annotations
- Markdown support: can import/export Markdown natively
- Active open-source project with strong community

### Why client-side NLP instead of cloud AI?
- **Privacy is the moat.** Zero cloud processing is the #1 differentiator. If we use cloud AI, we become "another ProWritingAid."
- **Zero infrastructure cost.** No API calls = no per-user cost = profitable from day 1.
- **Speed.** Client-side analysis is instant (no network latency). Real-time updates as you type.
- **Trade-off:** Less sophisticated analysis than cloud AI. Acceptable because our focus metrics (readability, passive voice, sentence length, word repetition) are algorithmic, not semantic.

### Why Flesch-Kincaid for readability?
- Industry standard, well-understood grade level output
- Simple formula based on sentence length and syllable count — perfectly suited for client-side computation
- Coleman-Liau and ARI as secondary scores for cross-validation

### Why compromise.js?
- Lightweight (200KB gzipped) client-side NLP
- POS (Part of Speech) tagging enables passive voice detection (be/been/was + past participle)
- Sentence boundary detection more reliable than regex
- No external API dependency

## Rationale
DraftPilot's core value is real-time, local-first style analysis. The entire architecture is designed to process text in the browser with zero server dependency. TipTap provides the professional editor foundation, compromise.js provides the NLP layer, and custom algorithms handle readability scoring. Following `skills/react.md` for component conventions and `skills/security.md` for security patterns. The only server-side component is optional Stripe payment processing for the Pro tier.
