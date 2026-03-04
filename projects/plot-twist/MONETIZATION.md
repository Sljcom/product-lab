# Monetization Plan: PlotTwist

## Revenue Model

- **Primary:** Freemium — Free core game with premium upgrades (custom prompt packs, room customization, host perks)
- **Secondary:** Pro subscription for hosts who run frequent game sessions (recurring revenue)

## Pricing Tiers

| Tier | Price | Features | Target Segment |
|------|-------|----------|----------------|
| **Free** | $0 | 3-8 players per room, community prompts, 5 rounds/game, basic room themes, share results | Casual players, first-time users |
| **Plus** (one-time) | $4.99 | Premium prompt packs (themed: horror, romance, sci-fi, office, family-friendly), up to 12 players, 10 rounds, custom room names | Regular players who want more variety |
| **Host Pro** (subscription) | $3.99/mo | All Plus features + unlimited players, custom prompt creation, game history & stats, branded rooms (for streamers/events), priority matchmaking, ad-free experience | Power hosts, streamers, event organizers, team leads |

## Cost Analysis

| Users | Infrastructure (Supabase + Vercel) | APIs/Services | Total Monthly |
|-------|-----------------------------------|---------------|---------------|
| 100 | $0 (free tier) | $0 | $0 |
| 1,000 | $0 (free tier handles this) | $0 | $0 |
| 10,000 | $25 (Supabase Pro) | $0 | $25 |
| 50,000 | $25 (Supabase Pro) + $20 (Vercel Pro) | $0 | $45 |
| 100,000 | $75 (Supabase scaling) + $20 (Vercel Pro) | $0 | $95 |

**Key insight:** PlotTwist has near-zero infrastructure costs because:
- No AI APIs — all content is user-generated
- No image/video processing — text-only game
- No third-party services required
- Supabase Realtime handles multiplayer state efficiently
- Static frontend on Vercel CDN handles traffic easily

## Revenue Projections

| Monthly Active Users | Free→Plus Conversion | Plus Buyers | Host Pro Subs | Monthly Revenue |
|---------------------|---------------------|-------------|---------------|-----------------|
| 1,000 | 5% | 50 × $4.99 = $250 (one-time) | 10 × $3.99 = $40 | $290 (declining as one-time purchases saturate) |
| 5,000 | 4% | 200 × $4.99 = $998 | 50 × $3.99 = $200 | $1,198 |
| 10,000 | 3.5% | 350 × $4.99 = $1,747 | 100 × $3.99 = $399 | $2,146 |
| 50,000 | 3% | 1,500 × $4.99 = $7,485 | 400 × $3.99 = $1,596 | $9,081 |

**ARPU:** ~$0.18/user (blended free + paid)
**Subscription ARPU for paying users:** $3.99/mo (Host Pro) or $4.99 one-time (Plus)

**Note:** One-time Plus purchases create a pulse of revenue per new user cohort. Host Pro subscriptions provide predictable recurring revenue. At scale, subscription revenue dominates.

## Break-Even Analysis

- **Monthly costs at 10K users:** ~$25
- **Monthly revenue at 10K users:** ~$2,146
- **Break-even point:** Achieved almost immediately — costs are near-zero, so even 500 users with 5% conversion covers infrastructure
- **Real break-even (including founder time value at $50/hr):** If we value 20 hrs/mo maintenance, break-even requires ~$1,000/mo revenue → ~5,000 MAU
- **Estimated time to break-even:** 2-3 months post-launch (viral games grow quickly if the core loop is fun)

## Growth Strategy

### Acquisition Channels (ranked by impact)

1. **Viral loop (primary):** Every game session requires 3-8 players → each host invites 2-7 friends via link. If 50% of players host their own game later, each game session creates 1.5-3.5 new hosts. This is the core growth engine.
2. **Social sharing:** "Share your results" card (winner's plot twist + stats) designed for Twitter/Instagram stories — free impressions from every game session.
3. **Reddit:** r/partygames (50K), r/boardgames (6M), r/gaming (37M) — communities actively seek free party game recommendations. Post game updates, engage authentically.
4. **Content creators / streamers:** Free game that's entertaining to stream → Twitch/YouTube organic coverage. "Host Pro" tier gives branded rooms as incentive.
5. **Word of mouth:** Party games spread socially by definition — you can't play alone.
6. **Product Hunt launch:** Proven channel for free web tools/games.

### Estimated Metrics

- **CAC (organic):** ~$0.50 (most acquisition is viral/word-of-mouth)
- **CAC (if running ads):** $2-5 for a free game (low friction)
- **LTV (free user):** $0.90 (18% chance of converting to Plus at $4.99)
- **LTV (Plus user):** $4.99 (one-time)
- **LTV (Host Pro user):** $23.94 (average 6-month subscription at $3.99/mo)
- **LTV:CAC ratio (organic):** 1.8:1 (free users) to 47.8:1 (Host Pro)
- **LTV:CAC ratio (blended):** ~8:1

## Competitive Pricing

| Competitor | Price | What they charge for |
|-----------|-------|---------------------|
| Jackbox Party Pack | $29.99/pack | 5 games per pack, one-time purchase |
| Jackbox Quiplash (standalone) | $9.99 | Single game, one-time |
| CrowdParty Pro | $9-49/event | Premium event hosting |
| Gartic Phone | Free | Ad-supported, no paid tier |
| skribbl.io | Free | Ad-supported, no paid tier |
| Bloob.io | Free | Ad-supported, optional donation |

**Our positioning:** Core game is completely free (like Gartic Phone), but premium features for power hosts create a sustainable revenue stream that ad-free competitors lack. Vastly cheaper than Jackbox for equivalent entertainment value.

## Risk Factors

1. **Jackbox releases a free version** — Mitigation: Unlikely given their business model. They've been paid-only for 10+ years. If they go free, our community/UGC library and nimbleness are advantages.
2. **Player retention / game fatigue** — Mitigation: UGC means infinite variety. Seasonal prompt packs and community curation keep content fresh without developer effort.
3. **Real-time multiplayer reliability** — Mitigation: Supabase Realtime is proven at scale. Game state is simple (text, votes, timers) — not latency-sensitive like FPS games.
4. **Low conversion rate** — Mitigation: Free games typically have 2-5% conversion. Even at 2%, revenue covers costs easily. The subscription tier provides recurring revenue stability.
5. **Content moderation (offensive content)** — Mitigation: Report system, basic profanity filter, host can kick players. Private rooms (default) naturally self-moderate through friend groups.

## Timeline to Profitability

| Month | MAU | Revenue | Costs | Net |
|-------|-----|---------|-------|-----|
| 1 | 200 | $50 | $0 | +$50 |
| 3 | 1,500 | $400 | $0 | +$400 |
| 6 | 5,000 | $1,200 | $25 | +$1,175 |
| 12 | 15,000 | $3,500 | $45 | +$3,455 |
| 24 | 50,000 | $9,000 | $95 | +$8,905 |

**Key insight:** PlotTwist achieves profitability immediately because infrastructure costs are near-zero. The primary cost is founder time. At 15K MAU, it generates meaningful side-project revenue ($3,500/mo). At 50K MAU, it becomes a viable solo business ($9K/mo = $108K/yr).

**Growth assumption:** 3x growth per quarter for first year (aggressive but realistic for viral games — Gartic Phone grew from 0 to millions in months). Growth slows to 1.5x per quarter in year 2.
