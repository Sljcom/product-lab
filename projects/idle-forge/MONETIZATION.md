# Monetization Plan: IdleForge

## 1. Revenue Model

### Primary Revenue: Cosmetic Premium Pass ("Forge Pass")
- **Monthly subscription:** $2.99/month or $24.99/year ($2.08/month)
- **What it includes:**
  - Exclusive cosmetic themes for the forge (seasonal, fantasy, steampunk, sci-fi)
  - Custom particle effects for crafting animations
  - Unique worker skins and anvil designs
  - Profile badges and leaderboard flair
  - "Forge Pass" icon next to name on daily leaderboards
- **What it does NOT include:** No gameplay advantages. No speed boosts, no extra resources, no exclusive recipes. Pure cosmetics.

### Secondary Revenue: Ad-Supported Free Tier
- **Rewarded video ads:** Players can watch a 15-30s ad for:
  - 2x production speed for 30 minutes (limited to 3/day)
  - Bonus resources (ore cache, rare materials)
  - Extra prestige points on reset
- **Non-intrusive banner:** Small banner below game canvas (not during active gameplay, only on menus/results screens)
- **No interstitial/popup ads.** Ever. This is a hard rule.
- **Ad-free option:** Part of Forge Pass, or one-time $4.99 purchase to remove all ads permanently.

### Tertiary Revenue: One-Time Cosmetic Packs
- **Themed forge packs:** $1.99-3.99 each (e.g., "Dragon Forge," "Crystal Cavern," "Volcanic Foundry")
- **Custom sound packs:** Different anvil sounds, crafting sounds, ambient soundscapes
- **Exclusive daily challenge skins:** Special visual themes for the daily challenge mode

## 2. Cost Analysis

### Infrastructure Costs
| Service | Free Tier | At 10K Users | At 100K Users |
|---------|-----------|-------------|---------------|
| Vercel (hosting) | 100GB bandwidth free | $0 | $20/month |
| Supabase (leaderboards, auth) | 500MB DB, 50K auth users free | $0 | $25/month |
| Cloudflare (CDN) | Unlimited free tier | $0 | $0 |
| Domain | ~$12/year | $1/month | $1/month |
| **Total Infrastructure** | **~$1/month** | **~$1/month** | **~$46/month** |

### Third-Party Costs
| Service | Purpose | Cost |
|---------|---------|------|
| AdSense/AdMob | Ad serving | Free (revenue share: ~68% to us) |
| Stripe | Payment processing | 2.9% + $0.30 per transaction |
| Google Analytics | Usage tracking (after consent) | Free |
| **Total 3rd Party** | | **Transaction fees only** |

### Monthly Burn Rate by Scale
| Users (MAU) | Infrastructure | Ad Costs | Payment Fees | Total Monthly Cost |
|-------------|---------------|----------|-------------|-------------------|
| 100 | $1 | $0 | $0 | ~$1 |
| 1,000 | $1 | $0 | ~$2 | ~$3 |
| 10,000 | $1 | $0 | ~$15 | ~$16 |
| 100,000 | $46 | $0 | ~$150 | ~$196 |

## 3. Revenue Projections

### Assumptions
- **Rewarded ad ARPU:** $0.05/user/month (industry average for casual browser games: $0.03-0.08)
- **Forge Pass conversion:** 3% of MAU (industry benchmark for premium subs in casual games: 2-5%)
- **Ad-free one-time purchase:** 1% of MAU over lifetime
- **Cosmetic pack conversion:** 0.5% of MAU per month
- **Average session:** 15 min/day (idle games average 10-25 min)

### Revenue by User Scale

| MAU | Ad Revenue | Forge Pass ($2.99/mo) | Ad-Free ($4.99) | Cosmetic Packs ($2.99) | Total Monthly Revenue |
|-----|-----------|----------------------|-----------------|----------------------|----------------------|
| 1,000 | $50 | $90 (30 subs) | $50 (10 purchases) | $15 (5 purchases) | ~$205 |
| 5,000 | $250 | $450 (150 subs) | $250 (50 purchases) | $75 (25 purchases) | ~$1,025 |
| 10,000 | $500 | $900 (300 subs) | $500 (100 purchases) | $150 (50 purchases) | ~$2,050 |
| 50,000 | $2,500 | $4,500 (1,500 subs) | $2,500 (500 purchases) | $750 (250 purchases) | ~$10,250 |
| 100,000 | $5,000 | $9,000 (3,000 subs) | $5,000 (1,000 purchases) | $1,500 (500 purchases) | ~$20,500 |

### ARPU Breakdown
- **Free user ARPU:** $0.05/month (ads only)
- **Forge Pass user ARPU:** $2.99/month (sub) + $0.00 (no ads) = $2.99/month
- **Blended ARPU at 3% conversion:** ~$0.14/month per MAU

## 4. Break-Even Analysis

| Metric | Value |
|--------|-------|
| Initial development cost | $0 (self-built) |
| Monthly fixed costs (early) | ~$1-3/month |
| Monthly fixed costs (at scale) | ~$50-200/month |
| Break-even point | ~20 MAU (trivial — costs are near-zero) |
| Meaningful revenue ($1K/mo) | ~5,000 MAU |
| Full-time revenue ($5K/mo) | ~25,000 MAU |
| Strong revenue ($10K/mo) | ~50,000 MAU |

**Key insight:** Because this is a static-site browser game with Supabase for leaderboards, costs are essentially $0 until 50K+ users. Break-even is instant.

## 5. Growth Strategy

### Organic Growth (Primary — $0 cost)
1. **Daily Challenge Sharing:** Wordle-model emoji score cards shared on Twitter, Reddit, Discord. Each share is a free ad with a play link. Estimated viral coefficient: 0.3-0.5 (each sharer brings 0.3-0.5 new players).
2. **Reddit/Gaming Communities:** Post on r/incremental_games (160K members), r/idlegames (25K), r/WebGames (250K), r/gaming (40M). One viral post = 10K-50K visits.
3. **YouTube/Twitch:** Idle games are popular content (automation optimization, speedruns). Send builds to idle game YouTubers (many with 100K-1M subs).
4. **Blueprint Sharing:** Players sharing factory blueprints creates organic content and community engagement.
5. **SEO:** Target "idle game," "browser crafting game," "idle forge game," "free idle game."

### Paid Growth (Secondary — only after revenue covers it)
1. **Reddit Ads:** $5/day on r/incremental_games, r/gaming. Estimated CPA: $0.50-1.00.
2. **Google Ads:** Target "idle game" keywords. CPC: $0.30-0.80.
3. **Estimated CAC:** $0.50-1.50 per acquired user.

### Customer Acquisition Metrics
| Metric | Value |
|--------|-------|
| Estimated CAC (organic) | $0.00-0.10 |
| Estimated CAC (paid) | $0.50-1.50 |
| Blended CAC | ~$0.20 |
| LTV (free user, 3-month avg lifespan) | $0.15 (ads) |
| LTV (Forge Pass, 6-month avg lifespan) | $17.94 (sub) |
| Blended LTV | ~$0.68 |
| LTV:CAC ratio | 3.4:1 (healthy — target is >3:1) |

## 6. Competitive Pricing Research

| Competitor | Free? | IAP Range | Subscription | Ad Model |
|-----------|-------|-----------|-------------|----------|
| Cookie Clicker | Yes | N/A (donations) | N/A | N/A |
| Melvor Idle | Yes (browser) | $10 Steam version | N/A | N/A |
| AdVenture Capitalist | Yes | $0.99-$49.99 IAP | N/A | Rewarded + banner |
| ForgeCraft Idle Tycoon | Yes | $0.99-$99.99 IAP | N/A | Aggressive ads |
| Idle Miner Tycoon | Yes | $0.99-$99.99 IAP | $7.99/week (!) | Aggressive ads |
| Block Blast | Yes | $2.99-$29.99 IAP | $9.99/week (!) | Interstitial + rewarded |

**Our positioning:** Significantly cheaper than mobile idle games ($2.99/month vs $7.99-9.99/week for competitors). Fairer than mobile (no pay-to-win, no aggressive ads). The "ethical monetization" angle is a genuine differentiator that resonates with the browser gaming audience.

## 7. Risk Factors

| Risk | Severity | Mitigation |
|------|----------|-----------|
| Low conversion to Forge Pass | Medium | Keep the game fully playable for free. Premium is cosmetics only — no feature gating. Focus on making cosmetics desirable. |
| Ad blockers reduce ad revenue | Medium | Rewarded ads are opt-in (ad blockers don't block what users choose to watch). Non-ad revenue (subs, cosmetics) is unaffected. |
| Player retention drops after novelty | Medium | Prestige system provides long-term progression. Daily challenges provide daily engagement hook. New crafting tiers and seasonal events add content. |
| Competition from established idle games | Low | Our niche (crafting chains + daily challenge + browser) is unoccupied. Cookie Clicker and Melvor are in different sub-genres. |
| Technical issues (browser performance) | Low | Canvas rendering is well-understood. Idle games are computationally simple. Progressive Web App for offline support. |
| Scaling costs | Very Low | Near-zero infrastructure costs. Supabase free tier handles 50K users. Vercel free tier handles significant traffic. |

## 8. Estimated Positive Return Timeline

| Month | Users (MAU) | Monthly Revenue | Monthly Costs | Net Monthly | Cumulative |
|-------|-------------|----------------|---------------|-------------|-----------|
| 1 (Launch) | 500 | $100 | $1 | +$99 | +$99 |
| 3 | 3,000 | $615 | $3 | +$612 | +$1,600 |
| 6 | 10,000 | $2,050 | $16 | +$2,034 | +$7,700 |
| 12 | 30,000 | $6,150 | $50 | +$6,100 | +$31,000 |
| 18 | 50,000 | $10,250 | $100 | +$10,150 | +$72,000 |
| 24 | 80,000 | $16,400 | $160 | +$16,240 | +$150,000 |

**Key milestones:**
- **Month 1:** Profitable from day one (costs are ~$0)
- **Month 3:** $600+/month — covers domain and any small expenses
- **Month 6:** $2,000+/month — meaningful side income
- **Month 12:** $6,000+/month — significant revenue, approaching full-time income
- **Month 24:** $16,000+/month — strong revenue, funds team expansion or new projects

**Growth assumptions:**
- Months 1-3: Reddit/community launch, word-of-mouth, daily challenge sharing drives early growth
- Months 3-6: YouTube/streamer coverage, SEO kicks in, blueprint sharing creates content
- Months 6-12: Organic viral growth from daily challenges, seasonal events, community maturation
- Months 12-24: Compound growth from established community, paid ads reinvesting revenue

These projections are conservative — a viral daily challenge spike (like Wordle's 2M → 45M growth) could accelerate this dramatically. Conversely, if growth stalls at 5K MAU, revenue is still ~$1K/month with near-zero costs.
