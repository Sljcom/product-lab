# WordForge — Monetization Plan

**Phase 2 completed:** 2026-02-17

---

## 1. Revenue Model

### Primary: Display Advertising (Free Users)
WordForge is free to play with no account required. Revenue comes from tasteful, non-intrusive ads shown at natural game break points:
- **Post-game results screen:** 1 banner ad (728×90 leaderboard or 300×250 medium rectangle)
- **Share results page:** 1 banner ad
- **No mid-game ads** — preserving immersion is critical for retention
- Ad network: Google AdSense (programmatic, easiest to integrate) with option for direct puzzlegame ad networks

### Secondary: WordForge+ Subscription ($2.99/month or $19.99/year)
Premium tier for dedicated players:
- **No ads** — clean, distraction-free gameplay
- **Streak protection** — skip 1 day per week without losing your streak
- **Archive access** — play any past puzzle (1,000+ puzzles after 3 years)
- **Extended stats** — 90-day personal score history, trend graphs
- **Leaderboard badge** — gold "+" badge showing subscriber status

### Tertiary: "Support the Game" Ko-fi / One-Time Tip
- Simple "Buy Me a Coffee" button for players who want to support without subscribing
- Expected: $0.05 per player at scale (a few hundred dollars per month at 100K DAU)

---

## 2. Cost Analysis

### Infrastructure Costs
WordForge is intentionally low-infrastructure:
- **Hosting:** Vercel free tier (static Vite build) — **$0/mo**
- **Database:** Supabase free tier for leaderboard + optional user accounts — **$0-25/mo** (free until 500MB database)
- **Word dictionary:** Static JSON file bundled with app — **$0** (MIT-licensed dictionaries)
- **Domain:** $12/year — **$1/mo**
- **Stripe:** 2.9% + $0.30 per transaction (subscription payments) — variable

### Monthly Burn Rate Estimates
| User Scale | Hosting | Database | CDN/Bandwidth | Total Monthly |
|-----------|---------|----------|---------------|---------------|
| 1-10K DAU | $0 | $0 | $0 | **$1** |
| 50K DAU | $0 | $0 | $0-10 | **$1-11** |
| 100K DAU | $0-20 | $25 | $10-20 | **$35-65** |
| 500K DAU | $20-100 | $25-100 | $50-100 | **$100-300** |

**Key insight:** Near-zero infrastructure cost means the product is profitable almost immediately once any ad revenue flows.

---

## 3. Revenue Projections

### Assumptions
- Ad CPM for word puzzle audience: $3.00 (conservative; quality demographic)
- Plus subscription conversion rate: 2% of DAU (industry benchmark: 1-3%)
- Plus plan: 70% choose monthly ($2.99), 30% choose annual ($19.99/yr = $1.67/mo)
- Blended Plus ARPU: (0.70 × $2.99) + (0.30 × $1.67) = **$2.59/month per subscriber**
- Daily ad impressions per free user: 1.5 (results + share page)

### Revenue at Key User Milestones

| Metric | 1K DAU | 5K DAU | 10K DAU | 50K DAU | 100K DAU |
|--------|--------|--------|---------|---------|---------|
| Free users (98%) | 980 | 4,900 | 9,800 | 49,000 | 98,000 |
| Ad impressions/day | 1,470 | 7,350 | 14,700 | 73,500 | 147,000 |
| Ad revenue/month | $135 | $662 | $1,323 | $6,615 | $13,230 |
| Plus subscribers (2%) | 20 | 100 | 200 | 1,000 | 2,000 |
| Plus revenue/month | $52 | $259 | $518 | $2,590 | $5,180 |
| **Total MRR** | **$187** | **$921** | **$1,841** | **$9,205** | **$18,410** |
| **Total ARR** | **$2.2K** | **$11K** | **$22K** | **$110K** | **$221K** |

---

## 4. Break-Even Analysis

Monthly operating costs: **~$11/month** (domain + minimal Supabase)

**Break-even user count:**
- $11/mo costs ÷ $0.19/DAU blended revenue (ARPU/30) = **~58 DAU**
- WordForge is profitable from its **very first week** if launched on Product Hunt or Hacker News (target: 500+ launch day players)

**This is an exceptionally favorable unit economics profile.**

---

## 5. Growth Strategy

### Viral Acquisition (Primary)
The share mechanic IS the growth strategy:
- After completing a puzzle, players see: "WordForge #42 | Score: 3,840 | Beat 78% of players today 🔥"
- One-click copy → paste to Twitter/X, Discord, iMessage
- Estimated conversion from shares: 2-5% of people who see a share result try the game
- At 100 daily shares: 2-5 new players/day (compounding)
- **Zero paid acquisition required for initial growth**

### SEO Acquisition
- Target keywords: "daily word puzzle", "word building game", "word game like Wordle", "browser word game"
- Long-tail: "WordForge daily", "word forge game", "free daily word game no account"
- React app with server-side metadata (Next.js if SEO becomes priority)
- Estimated organic traffic at month 6: 5K-20K daily visitors (with strong backlinks from launch coverage)

### Community Building
- Subreddit: r/WordForge (self-moderated)
- Daily score tweet bot (@WordForgeBot)
- Daily puzzle thread on Discord / community forum

### Customer Acquisition Cost (CAC)
- Primary channel (viral sharing): **$0 CAC**
- SEO channel: ~$0 (time cost only)
- Paid acquisition (not planned for MVP): $0.50-2.00 CAC for puzzle game audience (if ever needed)

### Lifetime Value (LTV)
- Free user: 18 months average active × $0.19/mo ad revenue = **$3.42 LTV**
- Plus subscriber: 14 months average retention × $2.59/mo = **$36 LTV**
- LTV:CAC ratio (viral channel): **∞** (literally free)

---

## 6. Competitive Pricing Research

| Competitor | Price | What You Get |
|-----------|-------|-------------|
| NYT Games | $17/mo (bundled) | All NYT games incl. Wordle, Spelling Bee, Connections |
| Quordle | Free (ads) | 4 Wordles, no premium option |
| Worldle | Free (ads) | Geography Wordle |
| Contexto | Free (ads) | AI-based word guessing |

**Positioning:** WordForge is free forever for core gameplay. The $2.99/mo Plus tier is priced well below NYT Games' $17/mo subscription, targeting players who want to support the game but don't want to pay for a full NYT bundle.

---

## 7. Risk Factors

1. **NYT acquires/copies WordForge mechanic** — NYT actively innovates (Strands, Crossplay). If they add a time-pressured word builder, our free positioning is still an advantage.

2. **Ad revenue volatility** — Google AdSense CPMs fluctuate. Mitigation: diversify to direct puzzle ad networks (Playwire, Carbon Ads) at 50K+ DAU.

3. **Viral sharing failure** — If share mechanic doesn't catch on, growth depends on SEO. Mitigation: launch with multiple share formats (text, image, emoji grid).

4. **Daily puzzle fatigue** — Players churn after months if puzzles feel repetitive. Mitigation: algorithmic puzzle generation ensures infinite unique puzzles, challenge modes add variety.

5. **Mobile experience** — 60%+ of players will be on mobile. If the word-building mechanic doesn't translate well to touch (small keyboard targets, timing pressure), retention suffers. Mitigation: design mobile-first from day 1.

---

## 8. Revenue Timeline (Month-by-Month Projection)

| Month | Key Events | DAU Target | MRR | Notes |
|-------|-----------|-----------|-----|-------|
| 1 | Launch (Product Hunt, HN, Reddit) | 2K-5K | $100-250 | Viral launch spike |
| 2 | Post-launch trough + SEO building | 1K-3K | $50-150 | Retention crucial |
| 3 | Community building, word-of-mouth | 3K-8K | $200-400 | SEO starts ranking |
| 6 | Stable growth, Reddit community | 10K-25K | $800-2K | First $1K MRR milestone |
| 9 | Plus launch (if not at launch) | 20K-50K | $2K-5K | Subscription revenue kicking in |
| 12 | Content coverage, media mentions | 30K-80K | $3K-8K | Toward $5K MRR |
| 18 | Feature expansions, hard mode | 50K-150K | $5K-15K | $10K MRR milestone |
| 24 | Established daily habit tool | 75K-200K | $8K-20K | Mature product |

**Path to profitability:** Month 1 (costs are $11/month — nearly anything covers this)
**Path to $1K MRR:** Month 4-6
**Path to $5K MRR:** Month 10-12
**Path to $10K MRR:** Month 15-18
