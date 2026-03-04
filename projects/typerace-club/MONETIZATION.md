# TypeRace.club — Monetization Plan

> Phase 2 Output | Date: 2026-02-17

---

## 1. Revenue Model

### Primary Revenue Streams

| Stream | Type | Launch Timing |
|--------|------|--------------|
| Display Ads (anonymous + free users) | Recurring | Day 1 |
| Pro Subscription ($4/mo or $36/yr) | Recurring | Day 1 |
| Club Pro ($9/mo per team of 10) | Recurring | Month 2 |
| Tournament Sponsorships | Occasional | Month 6+ |

### What's Free vs. Paid

**Free Tier (always free, no credit card):**
- Unlimited daily races (the daily themed text)
- Unlimited open matchmaking races (random opponents)
- 1 club membership
- Basic race history (last 30 races)
- Global leaderboard access
- Standard text categories (General, Movie Quotes, Literature)

**Pro Tier ($4/month, $36/year):**
- Everything in Free
- Detailed analytics: WPM trend chart (6-month history), accuracy over time, text category performance breakdown
- 5 custom keyboard/racer themes
- Unlimited club memberships
- Priority matchmaking (< 30 second wait guarantee)
- Ad-free experience
- "Dev Mode" text category: programming terms, code snippets, tech docs
- Profile badge and custom profile header color
- Race with friends private lobby (invite link, up to 8 players)

**Club Pro ($9/month for up to 10 members):**
- Everything in Pro for all members in the club
- Custom club subdomain: clubname.typerace.club
- Upload custom race texts (internal docs, style guides, etc.)
- Tournament bracket system (host club-internal tournaments)
- Weekly email digest: club standings, top performers
- Priority support

---

## 2. Cost Analysis

### Infrastructure Costs

| Service | Free Tier | Cost at Scale |
|---------|-----------|--------------|
| Supabase (DB + Auth + Realtime) | 500MB DB, 50K MAU | $25/mo (Pro) at 100K MAU |
| Vercel (hosting) | 100GB bandwidth | $20/mo (Pro) at scale |
| Supabase Storage (content assets) | 1GB | ~$0.021/GB above |
| Email (Resend) | 100 emails/day | $20/mo at scale |
| Domain (typerace.club) | — | ~$20/year |

**Estimated Monthly Burn:**
- 0-1K MAU: **$0/month** (all free tiers)
- 1K-10K MAU: **$0-25/month** (Supabase Pro if needed)
- 10K-50K MAU: **$45-70/month** (Supabase Pro + Vercel Pro)
- 50K-100K MAU: **$100-200/month** (may need dedicated Socket.io server for Realtime)
- 100K+ MAU: **$300-500/month** (dedicated infra, Supabase DB scaling)

**Realtime WebSocket Note:** Supabase Realtime handles up to 200 concurrent connections on free tier. At 50K MAU, concurrent connections during peak (daily challenge release, 9-11am ET) could spike to 2K-5K. Will need Supabase Pro ($25/mo) by 5K MAU. At 100K MAU, may need a dedicated Socket.io server on Fly.io (~$50-100/mo). Factor this in at scale.

---

## 3. Revenue Projections

### Key Assumptions
- **Ad RPM:** $4.50 average (gaming audience, desktop-heavy)
- **Avg page views per session:** 4 (lobby → race → results → next lobby)
- **Pro conversion rate:** 3% of MAU (industry average for typing tools: 1-5%)
- **Club Pro conversion:** 0.5% of MAU
- **Average club size:** 5 members paying for Club Pro together = $9/month per team

### Monthly Revenue by User Count

| MAU | Ad Revenue | Pro Subs | Club Pro | **Total MRR** | **Costs** | **Net** |
|-----|-----------|----------|---------|-------------|---------|------|
| 1,000 | $18 | $120 | $18 | **$156** | $0 | +$156 |
| 5,000 | $90 | $600 | $90 | **$780** | $25 | +$755 |
| 10,000 | $180 | $1,200 | $180 | **$1,560** | $45 | +$1,515 |
| 50,000 | $900 | $6,000 | $900 | **$7,800** | $200 | +$7,600 |
| 100,000 | $1,800 | $12,000 | $1,800 | **$15,600** | $500 | +$15,100 |

**Note on Ad Revenue Calculation:**
- Sessions per month = MAU × avg 5 sessions/mo
- Page views = sessions × 4 pages/session
- Ad revenue = page views × $4.50 RPM / 1000

At 50K MAU: 50K × 5 × 4 = 1M page views → 1M × $4.50/1000 = $4,500/mo ads (more conservative than table above)
Revised at 50K MAU: **$4,500 ads + $6,000 Pro + $900 Club = ~$11,400 MRR**

---

## 4. Break-Even Analysis

At $0 startup cost (all free tiers), break-even is **Day 1** — the product is profitable from the first paying user.

With more conservative assumptions (Supabase Pro at $25/mo from month 3):
- **Break-even:** 100 Pro users (100 × $4 = $400/mo, comfortably covers all infra)
- **Target:** 500 Pro users within 3 months of launch → $2,000 MRR

---

## 5. Competitive Pricing Research

| Product | Price | What You Get |
|---------|-------|-------------|
| TypeRacer Core | $12/year ($1/mo) | Ad-free + stats. Very cheap but feature-poor. |
| TypeRacer Pro | ~$25-50/year | More stats. Unclear value prop. |
| Monkeytype | Free (donations) | Solo only, no subscriptions |
| Nitro Type Gold | ~$3-5/mo | In-game currency bonuses — gamified |
| 10FastFingers | Free | No paid tier |

**Our positioning:** $4/month is slightly above TypeRacer ($1/mo) but far below SaaS tools ($10-25/mo). This is the right price for a gaming product where value is entertainment + community. The Pro tier is comparable to a Spotify individual plan — something people subscribe to without thinking hard.

The $36/year option ($3/mo effective) is designed to capture the "I'll think about it later" group with an upfront commit.

---

## 6. Growth Strategy

### User Acquisition (Month 1-3)
1. **Product Hunt launch:** Target top 5 of the day — typing game with a twist (daily theme + clubs) is highly Product-Hunt-able
2. **Reddit organic posts:** r/mechanicalkeyboards (3.2M), r/typing (180K), r/webdev (2M), r/programming (7M). Post "I built a typing game with daily themed challenges" — developer-built indie projects get great reception
3. **TypeRacer/Monkeytype communities:** Post in their subreddits ("I built what TypeRacer should be") — these communities actively want a better product
4. **Mechanical keyboard Discord servers:** Direct outreach to moderators of large MK Discord servers (group > 10K members). Offer their server a custom Club Pro setup
5. **Twitter/X:** Build in public — share WPM score cards, they're designed to be viral

### Metrics
- **Customer Acquisition Cost (CAC):** ~$0 (organic-first)
- **Lifetime Value (LTV):** $36-$48 (average 1-year Pro sub before churn)
- **LTV:CAC ratio:** ∞ (organic) → excellent

### Retention Strategy
- **Daily challenge habit loop:** Users return every day for the new themed text — this is the core retention mechanic
- **Club leaderboard email:** Weekly digest keeps clubs engaged
- **Streak feature:** Display consecutive daily challenge days (like Duolingo streaks) — powerful retention mechanic
- **Seasonal tournaments:** Give power users something to train toward

---

## 7. Risk Factors

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|-----------|
| TypeRacer copies daily challenge | Low (historically slow to update) | Medium | Build club system + community moat first; quality of experience is differentiator |
| WebSocket infra costs exceed projections | Medium | Medium | Budget $100-300/mo for dedicated Realtime at scale; Fly.io + Socket.io is cheap |
| Content curation is bottleneck | Medium | Medium | Pre-populate 365 days of themed texts at launch; community submission queue for year 2 |
| Ad revenue lower than projected | Medium | Low | Ads are a bonus stream; Pro subs are primary. Even at $2 RPM, ads are positive |
| Slow community adoption | Medium | High | Product Hunt + keyboard Discord outreach; seed with founder personal network |
| TypeRacer's brand loyalty too strong | Low | Medium | Target users who don't currently use TypeRacer (Monkeytype fans, new users) |

---

## 8. Month-by-Month Projection (Launch to Profitability)

| Month | MAU | MRR | Costs | Net | Notes |
|-------|-----|-----|-------|-----|-------|
| 0 (Pre-launch) | 0 | $0 | $0 | $0 | Build phase |
| 1 | 2,000 | $380 | $0 | **+$380** | Product Hunt launch, Reddit posts |
| 2 | 5,000 | $900 | $25 | **+$875** | Club Pro launches; community growth |
| 3 | 8,000 | $1,440 | $45 | **+$1,395** | Streak feature + first seasonal tournament announced |
| 6 | 20,000 | $3,600 | $100 | **+$3,500** | Keyboard community partnerships; sponsor for tournament |
| 9 | 35,000 | $6,300 | $150 | **+$6,150** | Word-of-mouth growth plateau |
| 12 | 50,000 | $11,400 | $200 | **+$11,200** | Established product; strong retention |
| 18 | 80,000 | $18,000 | $400 | **+$17,600** | Second major feature cycle |
| 24 | 120,000 | $27,000 | $600 | **+$26,400** | Possible raised $0 — fully bootstrapped, profitable |

**Break-even: Month 1** (first paying users cover near-zero costs)
**$10K MRR: Month 9-12** — highly achievable organic trajectory
**$25K MRR: Month 18-24** — strong long-term sustainable business

---

## 9. Financial Summary

- **Startup cost:** $0 (all free tiers at launch)
- **Break-even:** Immediate (sub-$25/mo infrastructure, $1 in Pro subs covers it)
- **12-month MRR target:** $11,000/month
- **24-month MRR target:** $27,000/month
- **Primary driver:** Pro subscription conversion + word-of-mouth viral sharing
- **Risk profile:** Very low — zero inventory, zero COGS beyond infrastructure
