# QuitBuddy — Monetization Plan

## Revenue Model

### Primary: Freemium Subscription

**Free tier (forever free):**
- Track 1 habit
- Join 1 public accountability group (up to 10 people)
- Daily check-ins + streak tracking
- Crisis button (alerts your group)
- Milestone badges (1 day through 1 year)
- Basic progress dashboard (streak, days free, estimated money saved)

**QuitBuddy Pro — $4.99/month or $39.99/year:**
- Track unlimited habits simultaneously
- Join or create unlimited groups (including private invite-only groups)
- Advanced stats: mood trends, relapse patterns, weekly insights
- Priority group matching (matched with others quitting the same habit)
- Export your progress data (PDF/CSV)
- Ad-free experience

**Why this pricing:**
- $4.99/month = below $5 psychological threshold
- Annual at $39.99 = $3.33/month effective; targets users who are committed
- Industry benchmark: Smoke Free charges $4.99/month, I Am Sober charges $7.99 — we undercut both
- Free tier must be genuinely useful to build trust; paywall comes when users are invested (after week 2-3)

---

## Cost Analysis

### Infrastructure Costs

| Service | Free Tier | At Scale (50K MAU) |
|---------|-----------|-------------------|
| Vercel (Next.js hosting) | $0 | $20/month |
| Supabase (DB + Auth + Realtime) | $0 (50K MAU free tier) | $25/month (Pro — 100K MAU) |
| Stripe | 2.9% + $0.30/txn | 2.9% + $0.30/txn |
| Total fixed | $0 | ~$45/month |

**Supabase Realtime:** Used for crisis messaging and live check-in feeds. Free tier handles up to 500 concurrent connections, 200 messages/second — more than sufficient for MVP.

**No AI/ML costs:** Habit tracking, streaks, milestones are all deterministic. No expensive API calls in the core product.

### Monthly Burn Rate by User Scale

| MAU | Monthly Costs | Notes |
|-----|--------------|-------|
| 1,000 | $0 | Free tiers cover everything |
| 10,000 | $0 | Still on free tiers (Supabase free = 50K MAU) |
| 50,000 | $45 | Upgrade to Supabase Pro |
| 100,000 | $45-70 | May need Supabase Pro+ |

---

## Revenue Projections

### Assumptions
- Free-to-paid conversion: 5% (community apps with high engagement convert better than utility tools)
- Monthly churn: 12% (higher than typical SaaS due to users succeeding and not needing the app)
- Annual subscription uptake: 40% of paid users choose annual
- Avg monthly ARPU: $3.80 (blended monthly $4.99 + annual $3.33)

### Revenue by User Milestone

| MAU | Paying Users (5%) | MRR | Monthly Costs | Net MRR |
|-----|------------------|-----|---------------|---------|
| 1,000 | 50 | $190 | $0 | $190 |
| 5,000 | 250 | $950 | $0 | $950 |
| 10,000 | 500 | $1,900 | $0 | $1,900 |
| 50,000 | 2,500 | $9,500 | $45 | $9,455 |
| 100,000 | 5,000 | $19,000 | $70 | $18,930 |

---

## Break-Even Analysis

**Monthly costs at scale:** $45/month

**Break-even:** 12 paying users at $3.80 ARPU = $46/month covers costs. With 5% conversion, that's only 240 MAU needed to break even on infrastructure. **Essentially break-even from week 1** given zero infrastructure costs at launch.

**Meaningful revenue threshold ($5K MRR):** ~27,000 MAU → realistic within 12-18 months via organic growth.

---

## Growth Strategy

### Primary: Community-Led Growth (Organic)

**Viral loops:**
1. Crisis button sends group alerts → group members open app → engagement loop
2. Milestone badges create shareable moments ("I've been sugar-free for 30 days!")
3. Group invites: users invite friends to join their accountability group
4. "My friend just quit _____ — check out QuitBuddy" word-of-mouth

**Content strategy:**
- SEO: "how to quit [habit]" articles with QuitBuddy as the tool
- Target keywords: "quit social media app," "how to stop smoking app," "habit quitting community"
- Estimated search volume: 50K+ monthly searches across all habit quit keywords

### Secondary: Community Seeding

**Platform communities:**
- r/stopsmoking (450K members), r/nosugar (200K), r/stopdrinking (400K), r/digitaldetox
- Post authentic "we built this because we needed it" posts; not spam
- Facebook groups: "Dry January support," "sugar free communities"
- TikTok: "Day 30 of quitting social media" format content (emotional resonance)

**Dry January Partnership:**
- Launch campaign in December for Dry January (10M+ US adults participate)
- Free Pro for the month of January (converts to paid in February)
- Estimated 10K+ sign-ups in one campaign

### CAC and LTV

- **CAC:** Near zero (community seeding + SEO = time cost only)
- **LTV — Monthly subscriber:** $4.99/mo × 9-month average retention = $44.91
- **LTV — Annual subscriber:** $39.99 × 1.5 renewals average = $59.99
- **Blended LTV:** ~$50
- **LTV:CAC:** Effectively infinite at organic scale; >20:1 even with paid acquisition

---

## Competitive Pricing Research

| Competitor | Pricing | Our Position |
|-----------|---------|-------------|
| Smoke Free | $4.99/month | Parity (same price, broader features) |
| I Am Sober | $7.99/month | 37% cheaper |
| Kwit | $4.99/month | Parity (better community features) |
| Nomo | $4.99/month | Parity |
| Habitica | $4.99/month | Parity (different category) |

We're priced at market rate for habit apps, with significantly more community features at that price point.

---

## Risk Factors

1. **User success rate:** Users who successfully quit no longer need the app — high natural churn. Mitigation: add "maintenance mode" (users who've quit stick around to help newbies — builds community LTV).

2. **Crisis liability:** If someone in a crisis doesn't get help from their group, we could face backlash. Mitigation: always include mental health resources (SAMHSA hotline: 1-800-662-4357) in crisis feature; clear disclaimers that QuitBuddy is peer support, not clinical care.

3. **Acquisition difficulty:** Habit-quitting apps depend on reaching people at the moment of decision (wanting to quit). Mitigation: dry January campaign, "tomorrow I start" targeting in ad copy, subreddit posts.

4. **Competitor retaliation:** Smoke Free could add universal habit support and a crisis button. Mitigation: build community loyalty and switching costs before this happens.

5. **Content moderation:** Anonymous peer groups can attract harmful content. Mitigation: user reporting, AI spam detection, moderator tools from day one.

---

## Estimated Return Timeline

| Month | MAU | Paying Users | MRR | Net |
|-------|-----|-------------|-----|-----|
| 1 | 300 | 15 | $57 | +$57 |
| 2 | 800 | 40 | $152 | +$152 |
| 3 | 2,000 | 100 | $380 | +$380 |
| 6 | 8,000 | 400 | $1,520 | +$1,520 |
| 12 | 25,000 | 1,250 | $4,750 | +$4,705 |
| 18 | 55,000 | 2,750 | $10,450 | +$10,405 |
| 24 | 100,000 | 5,000 | $19,000 | +$18,930 |

**Key assumption:** Dry January campaign (Month 1 or Month 2) accounts for a 3-5x spike in sign-ups.

**Path to profitability:** Immediate (zero infrastructure costs at launch).
**Path to meaningful revenue ($5K MRR):** 12 months with consistent community seeding + SEO.
