# Market Analysis: PlotTwist

## Competitor Landscape

| Competitor | Strengths | Weaknesses | Pricing | Est. Users |
|-----------|-----------|------------|---------|-------|
| **Jackbox Games** (Quiplash, Fibbage) | Polished, well-known brand, great UX, proven mechanics | Costs $30/pack, requires Steam/console, one person needs to own and screen-share | $30/pack ($9.99-$39.99) | 50M+ packs sold |
| **Gartic Phone** | Free, no install, viral drawing+telephone mechanic, massive player base | Drawing-focused only, no voting/winner mechanic, limited to drawing games | Free (ad-supported) | 10M+ monthly |
| **skribbl.io** | Free, simple drawing game, browser-based, large community | Drawing-only, basic UI, old feeling, limited game modes | Free (ad-supported) | 5M+ monthly |
| **Vote's Out** | Free Quiplash-like, 12 prompts per round, voting mechanic | Small community, limited prompt library, less polished than Jackbox | Free base, paid prompts | <100K |
| **Quiplibre** | Open-source, free Quiplash clone, self-hostable | Requires technical setup, tiny community, no mobile optimization | Free (open source) | <10K |
| **Bloob.io** | Multiple game types, clean UI, no signup | Limited creativity, games feel generic, no story mechanic | Free | ~500K monthly |
| **CrowdParty** | Enterprise/event focus, professional, AI features | Not consumer-focused, limited fun/social feel, paid tiers | Free-$49/event | <50K |
| **Qwiqwit** | Quiplash-style, competitive prompts | Very small community, underdeveloped, inconsistent quality | Free | <5K |

## Market Size

- **TAM (Total Addressable Market):** $17-20B — Global board/card/party games market in 2026, growing at 8-12% CAGR
- **SAM (Serviceable Addressable Market):** $2.5B — Online/browser-based casual party game segment (estimated 12-15% of total party game market)
- **SOM (Serviceable Obtainable Market):** $500K-$2M — Realistic first 2-year revenue from free-to-play browser party game with premium features. Based on capturing 0.02-0.08% of SAM through organic + viral growth.

### Supporting Data
- Party games specifically are the fastest-growing segment within board games
- Jackbox has sold 50M+ game packs at $10-40 each — proving massive demand for digital party games
- QuizUp had 100M+ downloads before shutting down (2023) — audience is still seeking alternatives
- Browser games market projected to reach $9.07B by 2030 (3.1% CAGR)
- "Games" is the #1 app category by revenue (~$82B annually, 60% of app store revenue)

## Trends

**Growing:**
- Party games are experiencing a renaissance driven by remote/hybrid social gatherings
- Browser-based games are thriving thanks to WebGL, improved web technologies, and zero-friction access
- User-generated content games have the highest replay value and engagement metrics
- "No install required" is a key consumer preference — friction-free access beats app stores
- Social games that work across in-person and remote settings (hybrid socializing is permanent post-pandemic)

**Macro Tailwinds:**
- Post-pandemic hybrid socializing is normalized — people regularly play games over video calls
- Short-session gaming (5-10 min) aligns with attention habits
- Viral mechanics (share results, invite friends via link) drive organic growth
- Free-to-play with premium cosmetics is a proven, ethical monetization model in gaming

## Our Differentiation

1. **Free core experience** — Unlike Jackbox ($30/pack), the complete game is free. No paywalls on gameplay.
2. **Story-narrative framing** — Not just "answer a prompt." The story setup creates a narrative arc that makes submissions funnier and more memorable than Quiplash-style one-liners.
3. **No install, no account** — Join via room code in browser. Players on phones can play in 5 seconds.
4. **Infinite replay via UGC** — Players write the prompts AND the answers. Community-curated prompt library means fresh content without developer effort.
5. **Built for hybrid gatherings** — Works whether friends are in the same room or across the world.
6. **Modern, polished UI** — Many free alternatives (skribbl, Quiplibre) feel dated. PlotTwist is designed to feel premium.

## Gate Checklist

- [x] No dominant monopoly making this exact thing — Jackbox is dominant but PAID; no free browser-based story party game exists
- [x] Clear differentiation from existing solutions — Story-narrative mechanic + free + no install + modern UI
- [x] Path to 1,000+ users in 6 months — Viral mechanics (invite via link, share results), free = no acquisition friction, Reddit/Twitter game night culture
- [x] Viable monetization — Freemium with premium prompt packs, custom rooms, cosmetics (detailed in MONETIZATION.md)
- [x] Buildable with web technologies — React + Supabase Realtime for multiplayer state, standard web stack
