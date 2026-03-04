# Monetization Plan: BoardBuddy

## 1. Revenue Model

### Primary Revenue: Freemium Subscription
| Tier | Price | Features |
|------|-------|----------|
| **Free** | $0 | Up to 4 players per game, 3 active games (history kept), basic scoring (points, rounds), turn tracking, room sharing via link/QR |
| **Premium** | $2.99/mo or $19.99/yr | Unlimited players (up to 12), unlimited active games, tournament brackets, detailed stats & analytics, custom game templates, team/partner scoring, achievement badges, export history (CSV/PDF), custom themes |
| **Group Pass** | $4.99/mo or $39.99/yr | For board game cafes/clubs: branded experience (custom logo/colors), unlimited simultaneous game rooms, customer analytics dashboard, table management (assign games to physical tables), QR code signage generator |

### Secondary Revenue: One-Time Purchases (Future)
- **Theme packs:** $1.99 each — seasonal themes (holiday, Halloween, retro arcade, neon)
- **Sound packs:** $0.99 each — custom sound effects for score events
- **Tournament toolkit:** $4.99 one-time — bracket generator, seeding, round-robin, Swiss format

### Why No Ads
- Game night is a premium social moment — ads would ruin the experience
- Board game enthusiasts are quality-conscious and ad-averse
- Freemium with generous free tier builds goodwill and word-of-mouth
- The viral mechanic (every guest sees the tool) is more valuable than ad impressions

---

## 2. Cost Analysis

### Infrastructure Costs

| Service | Free Tier Limits | Estimated Monthly Cost |
|---------|-----------------|----------------------|
| **Vercel** (hosting) | 100GB bandwidth, unlimited deploys | $0 (free tier sufficient until ~50K users) |
| **Supabase** (database + realtime) | 500MB database, 2GB bandwidth, 50K monthly active users, 200 concurrent Realtime connections | $0 (free tier) → $25/mo (Pro) at ~10K+ concurrent users |
| **Domain** | N/A | $12/year (~$1/mo) |
| **Cloudflare** (CDN, optional) | Unlimited bandwidth | $0 (free tier) |

### Estimated Monthly Burn Rate by User Level

| Users (MAU) | Supabase | Vercel | Other | Total/mo |
|-------------|----------|--------|-------|----------|
| 100 | $0 | $0 | $1 | **$1** |
| 1,000 | $0 | $0 | $1 | **$1** |
| 10,000 | $25 | $0 | $1 | **$26** |
| 50,000 | $25 | $20 | $1 | **$46** |
| 100,000 | $75 | $20 | $5 | **$100** |

**Key insight:** BoardBuddy has near-zero infrastructure costs because it's a pure frontend + realtime database app. No AI APIs, no video processing, no heavy compute. This is one of the cheapest apps possible to run.

---

## 3. Revenue Projections

### Assumptions
- **Free-to-Premium conversion rate:** 5% (industry average for freemium apps is 2-5%; board gamers are passionate and engaged, justifying the higher end)
- **Average Revenue Per Paying User (ARPU):** $22/year (blend of monthly and annual plans)
- **Group Pass conversion:** 2% of game cafes in major metros
- **Monthly churn (Premium):** 5% (low — game night is a recurring habit)
- **Group Pass churn:** 3% (B2B sticky — cafes integrate into operations)

### Revenue by User Level

| MAU | Premium Users (5%) | Group Passes | Monthly Revenue | Annual Revenue |
|-----|--------------------|-------------|----------------|----------------|
| 1,000 | 50 | 2 | $122 | **$1,464** |
| 5,000 | 250 | 10 | $608 | **$7,296** |
| 10,000 | 500 | 25 | $1,223 | **$14,676** |
| 50,000 | 2,500 | 100 | $5,948 | **$71,376** |
| 100,000 | 5,000 | 200 | $11,896 | **$142,752** |

### Revenue Math
- Premium: 5% × MAU × $22/yr ÷ 12 = monthly Premium revenue
- Group Pass: count × $39.99/yr ÷ 12 = monthly Group Pass revenue
- Example at 10K MAU: (500 × $1.83) + (25 × $3.33) = $915 + $83 = ~$1,000/mo

---

## 4. Break-Even Analysis

### Fixed Costs
- Domain: $12/year
- Supabase Pro (once needed): $300/year ($25/mo)
- Vercel Pro (once needed): $240/year ($20/mo)
- **Total fixed costs when scaling:** ~$552/year = $46/month

### Break-Even Point
- At $46/mo fixed costs and $22/yr ARPU:
- Need: $552 ÷ $22 = **~25 paying users** to break even on infrastructure
- At 5% conversion: **500 MAU** to break even
- **BoardBuddy reaches profitability almost immediately** due to near-zero infrastructure costs

### Timeline to Break-Even
- **Month 1:** Launch with free tier only. $0 revenue, $1 cost. Net: -$1
- **Month 3:** 500+ MAU via Reddit/BGG launch. ~25 premium users (if premium launched). Net: ~$0 (break-even)
- **Month 6:** 2,000+ MAU. ~100 premium users. Revenue: ~$180/mo. Costs: ~$26/mo. Net: +$154/mo

---

## 5. Growth Strategy

### User Acquisition Channels

#### Organic (Free, Primary Focus)
1. **Reddit launch:** r/boardgames (5.3M members), r/tabletopgaming (200K+), r/boardgamecirclejerk (60K+). Board game communities are extremely receptive to new tools. Post format: "I built a free shared scoreboard for game nights — no download needed."
2. **BoardGameGeek (BGG):** The central hub for board gamers (3.5M registered users). Post in forums, create a "BoardBuddy" game page, engage in relevant threads.
3. **TikTok/Instagram Reels:** "Game night hacks" and "board game tips" content performs extremely well. Demo videos showing QR scan → instant score tracking.
4. **Board game cafe partnerships:** Offer free Group Pass to 20-30 cafes for launch. Their customers become our users.
5. **Word-of-mouth viral loop:** Every game night session exposes 3-8 new people to BoardBuddy. The product IS the marketing.

#### Paid (Future, When Revenue Supports It)
- Reddit ads targeting r/boardgames — highly targeted, low CPM ($2-5)
- Google Ads for "score tracker app" and "board game scoreboard" keywords
- Sponsorship of board game YouTube/TikTok creators

### Customer Acquisition Cost (CAC)
- **Organic:** ~$0 (viral loop + community posting)
- **Paid (future):** Estimated $2-5 per install, $40-100 per paying user
- **Target blended CAC:** <$5 per paying user (primarily organic)

### Lifetime Value (LTV)
- Premium: $22/yr ÷ 5% monthly churn = ~20 months average lifetime
- LTV: $22 × (20/12) = **~$36.67**
- Group Pass LTV: $39.99 × (33/12) = **~$110**

### LTV:CAC Ratio
- At $5 blended CAC: $36.67 ÷ $5 = **7.3x** (excellent — above the 3x minimum benchmark)
- At $0 organic CAC: Infinite (every organic user is pure profit)

---

## 6. Competitive Pricing Research

| Competitor | Pricing | What You Get | Our Position |
|-----------|---------|-------------|-------------|
| **BG Stats** | Free + $2.99/yr cloud sync | Collection management, play logging, BGG integration, cloud sync | We're slightly more ($19.99/yr) but offer live multiplayer, which BG Stats doesn't do at all |
| **Scored** | Free + $3.99/mo | Social features, ELO, activity feed | We're cheaper ($2.99/mo) and web-based (no download) |
| **Scory** | Free + Premium (varies) | Game-specific scoring templates | We're comparable price but universal (any game) |
| **Score Anything** | Free + $2.99 one-time IAP | Basic scorekeeper | We're more expensive but offer multiplayer sync + web access |
| **Kahoot** (as game night tool) | Free (10 players) → $19/mo | Quiz/trivia, not scoring | Different product, but some game night overlap |
| **CrowdParty** | Free (10 players) → $5.99/mo | Party games (trivia, drawing) | Complementary — they do games, we do scoring |

### Our Pricing Strategy
- **Undercut Scored** (the most direct premium competitor) at $2.99/mo vs $3.99/mo
- **Free tier must be genuinely useful** — 4 players covers most game nights
- **Annual discount is steep** ($19.99 vs $35.88 if monthly) to encourage commitment
- **Group Pass creates B2B revenue** that no competitor offers

---

## 7. Risk Factors

### Market Risks
| Risk | Likelihood | Mitigation |
|------|-----------|------------|
| Board game trend cools off | Low — 10yr growth trend, accelerating | Board games are resilient to economic cycles (cheap entertainment) |
| Native app competitors add web versions | Medium — possible in 12-18 months | First-mover advantage + community building locks in users before competitors react |
| Free alternatives emerge | Medium | Our free tier IS generous — competition on free validates the market. Differentiate on UX and features |

### Product Risks
| Risk | Likelihood | Mitigation |
|------|-----------|------------|
| Users prefer single-device tracking | Low — multiplayer is clearly better once experienced | Demo videos showing the "aha moment" of shared scoring |
| Supabase Realtime limitations at scale | Medium — 200 concurrent connections on free tier | Upgrade to Pro ($25/mo) covers up to 10K concurrent. Room-based architecture limits connections per game to 12 max |
| Low premium conversion | Medium | Ensure free tier is valuable enough to build habit, then gate genuinely premium features. A/B test pricing |

### Competition Risks
| Risk | Likelihood | Mitigation |
|------|-----------|------------|
| BG Stats adds multiplayer | Low — they're focused on collection management | Different core product — we're live scoring, they're logging |
| New well-funded startup enters | Low — niche market, not attractive to VCs | Community-first approach + low burn rate = sustainable without VC funding |
| Scored adds web access | Medium | Scored is social/stats focused, not live scoring. Even if they add web, our UX and features would be differentiated |

---

## 8. Estimated Positive Return Timeline

### Month-by-Month Projection

| Month | Users (MAU) | Premium Users | Group Passes | Revenue/mo | Costs/mo | Net/mo | Cumulative |
|-------|------------|---------------|-------------|-----------|---------|--------|------------|
| 0 (Launch) | — | — | — | $0 | $12 (domain) | -$12 | **-$12** |
| 1 | 200 | 0 (free only) | 0 | $0 | $1 | -$1 | **-$13** |
| 2 | 500 | 0 | 0 | $0 | $1 | -$1 | **-$14** |
| 3 | 1,000 | 50 | 2 | $122 | $1 | +$121 | **+$107** |
| 4 | 1,800 | 90 | 5 | $182 | $1 | +$181 | **+$288** |
| 5 | 2,800 | 140 | 8 | $293 | $1 | +$292 | **+$580** |
| 6 | 4,000 | 200 | 12 | $407 | $26 | +$381 | **+$961** |
| 9 | 8,000 | 400 | 25 | $818 | $26 | +$792 | **+$3,337** |
| 12 | 15,000 | 750 | 40 | $1,508 | $26 | +$1,482 | **+$7,783** |
| 18 | 30,000 | 1,500 | 80 | $3,083 | $46 | +$3,037 | **+$25,999** |
| 24 | 50,000 | 2,500 | 150 | $5,083 | $46 | +$5,037 | **+$56,443** |

### Key Milestones
- **Month 3:** Launch premium. Break-even on infrastructure.
- **Month 6:** $400+/mo revenue. Supabase Pro upgrade needed.
- **Month 12:** $1,500+/mo revenue. Sustainable solo project.
- **Month 24:** $5,000+/mo revenue. Potential for full-time focus.

### Growth Assumptions
- Month 1-3: Organic growth via Reddit + BGG launch (200 → 1,000 MAU)
- Month 4-6: Viral loop kicks in (each user exposes 3-5 new people). Growth accelerates to 50-80% MoM.
- Month 7-12: Steady 30-40% MoM growth as word-of-mouth compounds.
- Month 13-24: Growth normalizes to 15-20% MoM as market penetration increases.

---

## Summary

BoardBuddy is a **high-margin, low-cost, viral-by-design** product in a **$17B+ growing market** with **near-zero infrastructure costs**. The competitive landscape is fragmented with no web-based solution, giving us a genuine first-mover advantage. The freemium model with a generous free tier drives adoption, while premium and Group Pass tiers create sustainable revenue. Break-even is achievable within 3 months of premium launch, and $5K+/mo revenue is realistic within 2 years.

**Total startup cost: $0-15**
**Monthly break-even: 500 MAU (25 paying users)**
**Estimated year 1 revenue: $7,000-15,000**
**Estimated year 2 revenue: $35,000-60,000**
