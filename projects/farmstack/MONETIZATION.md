# FarmStack — Monetization Plan

> Phase 2 research completed: 2026-02-17

---

## 1. Revenue Model

### Core Philosophy: Ethical Monetization
FarmStack's brand identity IS its monetization model — "never pay to progress faster." This means:
- **No energy timers** — timers that force waiting are the #1 complaint in farming games
- **No pay-to-skip** — all crops grow and harvest at normal speed regardless of payment
- **Cosmetics only** — money buys beauty, not advantage

This ethical stance is a marketing differentiator AND a values-driven product decision.

### Revenue Streams

**1. Cosmetic Shop (Primary)**
One-time purchases of visual upgrades:
- Seed packs (special visual crop variants): $1.99-$3.99
- Decoration bundles (paths, fences, structures): $2.99-$4.99
- Farm theme reskins (Snow Farm, Haunted Farm, Space Farm): $4.99-$7.99
- Starter bundle (most popular cosmetics): $9.99

**2. FarmStack+ Subscription (Secondary)**
Monthly/annual subscription for power users:
- $2.99/month or $19.99/year
- Benefits: no ads, 5 save slots, exclusive seasonal decorations, custom farm URL

**3. Display Ads (Tertiary — Free Users)**
- 1 non-intrusive banner in the side panel
- Optional rewarded video: "Watch 30s for 1 bonus harvest" — player-initiated
- CPM: ~$2-4 for casual gaming audience

---

## 2. Cost Analysis

### Infrastructure

| Component | Solution | Monthly Cost |
|-----------|---------|-------------|
| Hosting | Vercel free tier | $0 |
| Game assets (sprites) | Self-created pixel art SVGs | $0 |
| Database (save state) | Supabase free tier | $0 |
| Domain | Cloudflare | $1/mo |
| **At 0-100K MAU** | | **$1/mo** |
| **At 100K-500K MAU** | Supabase Pro + Vercel Pro | **$50/mo** |

FarmStack has near-zero infrastructure cost — all game logic is client-side React/Canvas. Save state is just JSON stored in Supabase (tiny database footprint).

### Monthly Burn at Scale

| MAU | Infrastructure | Total Burn |
|-----|---------------|-----------|
| 1-50K | $1 | $1/mo |
| 50K-200K | $25-50 | $25-50/mo |
| 200K+ | $50-100 | $50-100/mo |

---

## 3. Revenue Projections

### Assumptions
- Cosmetic IAP conversion: 3% of MAU (higher than subscription apps because impulse purchases)
- Average cosmetic purchase: $4.99
- FarmStack+ conversion: 1.5% of MAU
- Ad revenue CPM: $2.50 (casual gaming audience)
- Ad impressions per free session: 1.0

### Revenue at Key Milestones

| MAU | Cosmetic IAP | Subscription | Ad Revenue | Total MRR | ARR |
|-----|-------------|-------------|-----------|---------|-----|
| 1K | $150 | $45 | $83 | $278 | $3.3K |
| 5K | $749 | $224 | $417 | $1,390 | $16.7K |
| 10K | $1,497 | $448 | $833 | $2,778 | $33.3K |
| 50K | $7,485 | $2,243 | $4,167 | $13,895 | $166.7K |
| 100K | $14,970 | $4,485 | $8,333 | $27,788 | $333.4K |
| 500K | $74,850 | $22,425 | $41,667 | $138,942 | $1.67M |

---

## 4. Break-Even Analysis

Monthly costs: ~$1/mo (early stage)

Break-even: **~4 MAU** (at blended $0.28/MAU/month ARPU)

FarmStack is profitable from **day 1** at any real user scale. Infrastructure costs are essentially zero until 100K+ MAU.

---

## 5. Growth Strategy

### Viral Mechanic: Farm Codes
Players can export a "Farm Code" — a text string representing their farm layout. Friends import it to see (not copy) the exact farm. This creates:
- Social sharing on Twitter/X, Discord, Reddit
- Farm design communities on Reddit (r/FarmStack)
- "Rate my farm" content on TikTok/YouTube

### Launch Strategy
- **Show HN:** "I built a cozy farming game that runs in your browser, no install needed"
- **Reddit:** r/WebGames (1.2M), r/CozyGames (200K), r/indiegames (500K)
- **Product Hunt:** Launch as "Product of the Day" candidate
- **TikTok:** Record satisfying harvest loops — "cozy gaming" content gets billions of views

### SEO
- Keywords: "browser farming game", "free farming game no download", "cozy farming game browser"
- Create "play now" landing page optimized for these keywords

### CAC
- Primary: $0 (viral farm codes + organic launch coverage)
- Paid: Not needed for MVP

### LTV
- Free user (with cosmetic purchase): 12 months × $0.20 ad ARPU + $4.99 cosmetic once = **$7.39 LTV**
- Plus subscriber: 18 months × $1.67/mo = **$30 LTV**
- LTV:CAC: Essentially infinite (organic growth)

---

## 6. Competitive Pricing Benchmarks

| Game | Monetization | Cost to Players |
|------|-------------|----------------|
| Hay Day | IAP energy + gems | $0-$100+/mo (whale exploitation) |
| Stardew Valley | One-time purchase | $7.99 forever |
| Cookie Clicker | Free + grandma upgrades | ~$10 one-time DLC |
| **FarmStack** | **Cosmetics + ads + subscription** | **$0 (free forever) or $2.99/mo** |

Positioning: The only farming game where you can play forever for free and never feel cheated.

---

## 7. Risk Factors

1. **Retention without time-gates:** Without energy timers forcing returns, daily quests must be compelling enough to bring players back. Mitigation: rotating daily quests + seasonal events.

2. **Cosmetic revenue depends on art quality:** If the pixel art looks amateurish, players won't pay for cosmetics. Mitigation: invest time in polished pixel art sprites.

3. **Browser gaming stigma:** Some gamers associate browser games with low quality. Mitigation: high-quality design language + "no download needed" framing.

4. **Competition from mobile ports:** If Hay Day launched a "no monetization" mode, it would crush FarmStack. Mitigation: brand identity (ethical monetization) + community loyalty.

5. **Saving game state complexity:** Players expect their farm to persist across devices. Supabase + optional account solves this but adds complexity. Mitigation: localStorage for anonymous, Supabase for logged-in.

---

## 8. Month-by-Month Revenue Projection

| Month | Key Events | MAU | MRR | Notes |
|-------|-----------|-----|-----|-------|
| 1 | Launch (PH, HN, Reddit) | 5K | $1.4K | Viral launch spike |
| 2 | Word-of-mouth | 8K | $2.2K | Retention crucial |
| 3 | First seasonal event (Spring) | 12K | $3.3K | Seasonal events drive IAP |
| 6 | Stable growth + cosmetic shop | 25K | $6.9K | Toward $7K MRR |
| 9 | Harvest Festival event | 40K | $11K | Holiday events monetize well |
| 12 | Established game | 60K | $16.7K | $200K ARR milestone |
| 18 | Feature expansions | 100K | $27.8K | $333K ARR |
| 24 | Mature product, community-driven | 150K | $41.7K | $500K ARR |

**Break-even:** Day 1
**Path to $1K MRR:** Month 1 (launch)
**Path to $10K MRR:** Month 6-8
**Path to $100K ARR:** Month 9-12
