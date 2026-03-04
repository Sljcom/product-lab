# PolyBeat — Monetization Plan

## Revenue Model

### Primary Revenue: Freemium Subscription

| Tier | Price | What's Included |
|------|-------|-----------------|
| **Free** | $0 | Unlimited play, daily challenge, 3 themes, basic stats, leaderboards |
| **Pro Monthly** | $2.99/mo | Custom themes, advanced stats, custom playlists, extra game modes, ad-free |
| **Pro Annual** | $24.99/yr (~$2.08/mo) | Same as Pro Monthly, 30% savings |

### Secondary Revenue: Cosmetic Microtransactions

| Item | Price | Description |
|------|-------|-------------|
| Trail effect packs | $0.99–1.99 | Visual effects on note hits (neon burst, pixel shatter, liquid splash) |
| Score card skins | $0.99 | Custom shareable score card designs (themed, minimalist, retro) |
| Premium themes | $1.99–2.99 | Exclusive visual themes (cyberpunk, ocean, forest, space) |
| Lane skins | $0.99 | Custom lane/track visual styles |

### Tertiary Revenue: Unobtrusive Ads (Free Tier Only)

- Interstitial ad between every 3rd round (skippable after 5 seconds)
- No ads during gameplay — never interrupt the rhythm experience
- Banner on results screen (below score card)
- Estimated eCPM: $2-5 (gaming display ads)
- Removed entirely for Pro subscribers

---

## Cost Analysis

### Infrastructure Costs

| Service | Free Tier Limits | Estimated Monthly Cost at Scale |
|---------|-----------------|-------------------------------|
| **Vercel (Hosting)** | 100GB bandwidth, 150K function calls | Free → $20/mo (Pro) at 10K+ MAU |
| **Supabase (Database + Auth)** | 500MB storage, 50K MAUs, 2GB egress | Free → $25/mo (Pro) at 50K+ MAU |
| **Cloudflare (CDN + DNS)** | Unlimited bandwidth on free plan | $0 (free tier sufficient for years) |
| **Domain** | N/A | $12/yr (~$1/mo) |
| **Music licensing** | N/A — procedural generation | $0 forever |
| **Content creation** | N/A — procedural generation | $0 forever |

### Monthly Burn Rate by User Level

| MAU | Vercel | Supabase | Ads Platform | Domain | **Total Monthly** |
|-----|--------|----------|--------------|--------|-------------------|
| 100 | $0 | $0 | $0 | $1 | **$1** |
| 1,000 | $0 | $0 | $0 | $1 | **$1** |
| 10,000 | $20 | $0 | $0 | $1 | **$21** |
| 50,000 | $20 | $25 | $0 | $1 | **$46** |
| 100,000 | $20 | $50 | $0 | $1 | **$71** |

**Key advantage:** PolyBeat is almost entirely client-side. The game engine, audio generation, and rendering all happen in the browser. The server only handles leaderboard scores, daily challenge seeds, and auth — minimal compute and bandwidth. This makes the cost structure exceptionally lean.

---

## Revenue Projections

### Assumptions

- **Free-to-paid conversion rate:** 5% (industry benchmark for engaged gaming: 2-5%)
- **Monthly churn rate:** 8% (subscription gaming average)
- **Average cosmetic purchase:** $1.50, 10% of free users buy one cosmetic per quarter
- **Ad revenue (free tier):** $0.50 per free MAU per month (conservative for gaming interstitials)
- **Annual plan adoption:** 40% of subscribers choose annual (reduces effective ARPU but increases LTV)

### Monthly Revenue at Various User Levels

| MAU | Paid Subscribers (5%) | Subscription Revenue | Ad Revenue (Free Users) | Cosmetic Revenue | **Total Monthly Revenue** |
|-----|----------------------|---------------------|------------------------|-----------------|--------------------------|
| 1,000 | 50 | $150 | $475 | $38 | **$663** |
| 5,000 | 250 | $748 | $2,375 | $188 | **$3,311** |
| 10,000 | 500 | $1,495 | $4,750 | $375 | **$6,620** |
| 50,000 | 2,500 | $7,475 | $23,750 | $1,875 | **$33,100** |
| 100,000 | 5,000 | $14,950 | $47,500 | $3,750 | **$66,200** |

*Subscription revenue calculated as blended ARPU: 60% at $2.99/mo + 40% at $2.08/mo = $2.63 avg × subscriber count*

### Average Revenue Per User (ARPU)

| Segment | Monthly ARPU |
|---------|-------------|
| Free user (ads only) | $0.50 |
| Free user (ads + cosmetics) | $0.63 |
| Pro subscriber | $2.63 |
| **Blended (all users)** | **$0.66** |

---

## Break-Even Analysis

### Fixed Costs (Monthly)

| Item | Cost |
|------|------|
| Domain | $1 |
| Vercel Pro (if needed) | $0–20 |
| Supabase Pro (if needed) | $0–25 |
| **Total fixed costs** | **$1–46** |

### Break-Even Points

- **At $1/mo costs (under 10K MAU):** Break even at **~2 MAU** (essentially immediate)
- **At $46/mo costs (50K MAU):** Break even at **~70 MAU** from subscription alone
- **True break-even (covering development time):** If we value development at $5,000 total investment of time:
  - At 5,000 MAU ($3,311/mo revenue): **Recovered in 1.5 months**
  - At 1,000 MAU ($663/mo revenue): **Recovered in 7.5 months**

**The near-zero infrastructure cost is PolyBeat's financial superpower.** Because the game is client-side with procedural generation, there are almost no server costs. Revenue almost entirely flows to profit.

---

## Growth Strategy

### User Acquisition Channels

| Channel | Strategy | Estimated CAC | Expected Impact |
|---------|----------|---------------|-----------------|
| **Organic social (viral loop)** | Wordle-style shareable score cards on Twitter/X, Discord, Reddit | $0 | **Primary driver** — Wordle went 90→2M users this way |
| **Reddit launch** | Posts to r/WebGames, r/rhythmgames, r/IndieGaming, r/InternetIsBeautiful | $0 | 1K-10K users from front page |
| **Hacker News** | Show HN post highlighting procedural generation tech | $0 | 1K-5K users, high-quality tech audience |
| **Product Hunt** | Launch with polished screenshots and GIFs | $0 | 500-2K users, press pickup potential |
| **Gaming press/YouTubers** | Reach out to indie game reviewers and rhythm game content creators | $0 (time only) | 1K-50K users depending on creator size |
| **SEO** | Target "browser rhythm game", "free online rhythm game", "daily rhythm challenge" | $0 | Long-tail traffic, compounds over time |
| **Cross-promotion** | Partner with other browser game creators for link swaps | $0 | 100-1K users per partnership |

### Customer Acquisition Cost (CAC)

- **Organic channels (primary):** $0 direct cost
- **If paid ads needed later:** Estimated $0.50-1.50 per install via social ads (gaming benchmarks)
- **Blended CAC target:** Under $0.50

### Lifetime Value (LTV)

| Segment | Monthly ARPU | Avg Lifespan | LTV |
|---------|-------------|-------------|-----|
| Free user (ads) | $0.50 | 3 months | $1.50 |
| Free user (ads + cosmetic) | $0.63 | 4 months | $2.52 |
| Pro subscriber | $2.63 | 8 months (1/8% churn) | $21.04 |
| **Blended** | **$0.66** | **4 months** | **$2.64** |

### LTV:CAC Ratio

- **Organic acquisition:** LTV:CAC = $2.64:$0 = Infinite (pure profit)
- **If paid ads:** LTV:CAC = $2.64:$1.00 = 2.64:1 (above the 3:1 target for games)
- **For Pro subscribers:** LTV:CAC = $21.04:$1.00 = 21:1 (excellent)

---

## Competitive Pricing Research

| Competitor | Pricing Model | Monthly Cost |
|-----------|---------------|-------------|
| osu! (Supporter) | One-time tags ($4 for 1 month) | $4/mo for cosmetics + features |
| Beat Saber | One-time purchase | $30 + DLC packs ($2-12 each) |
| Rhythm Doctor | One-time purchase | $15 one-time |
| Beatstar (mobile) | Freemium + IAP | Free, $4.99-14.99 for song packs |
| Wordle | Free (NYT subscription for extras) | $0 (NYT Games: $5/mo for suite) |
| Apple Arcade (includes rhythm games) | Subscription | $6.99/mo |

**PolyBeat's $2.99/mo positioning:**
- **Cheaper than osu! Supporter** ($4/mo) — and includes more value
- **Far cheaper than Beat Saber** ($30 + $300 headset)
- **Cheaper than Apple Arcade** ($6.99/mo) — and focused on one great experience
- **Same ballpark as Wordle/NYT Games** ($5/mo) — but PolyBeat's free tier is more generous
- **Below the $5 psychological threshold** for monthly subscriptions

---

## Risk Factors

### What Could Prevent Monetization

| Risk | Severity | Mitigation |
|------|----------|------------|
| **Low conversion to paid** | Medium | Ensure free tier is fun but Pro offers genuine value. Test pricing early. |
| **Procedural beats feel repetitive** | Medium | Invest in beat generation quality. Use community feedback to improve algorithms. Add variety in patterns. |
| **No network effect kicks in** | Medium | Focus on daily challenge as anchor. Make sharing frictionless. Seed social proof early with friends/community. |
| **Big player enters the space** | Low | First-mover advantage + community loyalty. Spotify/Apple could build this but likely won't invest in niche browser gaming. |
| **Ad blocker usage** | Low | Most revenue comes from subscriptions and cosmetics, not ads. Ads are supplementary. |
| **Browser performance issues** | Low | Web Audio API and Canvas are mature. Test on low-end devices. Progressive enhancement. |
| **Churn too high** | Medium | Daily challenge creates daily habit loop. Leaderboard streaks incentivize retention. Monthly content updates. |

### Market Risks
- Rhythm game fatigue if the market saturates (mitigated: browser niche is unsaturated)
- Web Audio API deprecation or breaking changes (extremely unlikely — it's a W3C standard)
- Shift away from browser gaming to native apps (trend is actually moving toward browser)

---

## Estimated Positive Return Timeline

### Month-by-Month Projection (From Launch)

| Month | MAU | Paid Subs | Monthly Revenue | Monthly Costs | Net Position | Cumulative Net |
|-------|-----|-----------|----------------|---------------|-------------|----------------|
| **1** | 500 | 10 | $280 | $1 | +$279 | +$279 |
| **2** | 1,500 | 40 | $835 | $1 | +$834 | +$1,113 |
| **3** | 3,000 | 100 | $1,750 | $1 | +$1,749 | +$2,862 |
| **4** | 5,000 | 200 | $3,050 | $1 | +$3,049 | +$5,911 |
| **5** | 7,000 | 300 | $4,200 | $1 | +$4,199 | +$10,110 |
| **6** | 10,000 | 500 | $6,620 | $21 | +$6,599 | +$16,709 |
| **9** | 25,000 | 1,250 | $16,550 | $21 | +$16,529 | +$56,000 |
| **12** | 50,000 | 2,500 | $33,100 | $46 | +$33,054 | +$115,000 |
| **18** | 75,000 | 3,750 | $49,650 | $46 | +$49,604 | +$400,000 |
| **24** | 100,000 | 5,000 | $66,200 | $71 | +$66,129 | +$800,000 |

### Key Milestones

- **Month 1:** Launch on Reddit, HN, Product Hunt. Target 500 MAU
- **Month 3:** Hit 3,000 MAU through organic viral sharing. First $1K+ revenue month
- **Month 6:** 10,000 MAU. Infrastructure costs still under $25/mo. Revenue: $6,600/mo
- **Month 12:** 50,000 MAU. Introduce cosmetic shop. Revenue: $33,000/mo
- **Month 24:** 100,000 MAU. PolyBeat is the definitive browser rhythm game. Revenue: $66,000/mo

### Startup Costs

| Item | Cost |
|------|------|
| Domain registration | $12 |
| Development time (opportunity cost) | ~$0 (self-built) |
| Design assets | $0 (self-created SVGs) |
| Music licensing | $0 (procedural generation) |
| Infrastructure (first 6 months) | ~$6 |
| **Total to launch** | **~$18** |

**PolyBeat is profitable from Day 1.** With near-zero infrastructure costs and no content licensing, even a handful of paying users generates positive cash flow. The $100 budget constraint is easily met — startup cost is under $20.

---

## Summary

PolyBeat has an exceptionally strong financial case:

1. **Near-zero costs** — client-side game engine, procedural audio, free-tier infrastructure
2. **Multiple revenue streams** — subscriptions, cosmetics, ads (defense in depth)
3. **Viral growth mechanic** — Wordle-proven daily challenge + shareable scores = organic user acquisition at $0 CAC
4. **Below-market pricing** — $2.99/mo undercuts all competitors while offering more value
5. **Immediate profitability** — positive cash flow from first paying user
6. **Massive upside** — $66K/mo at 100K MAU with room to grow into the $2.5B+ rhythm game market
