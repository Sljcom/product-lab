# Monetization Plan: QuizCraft

## 1. Revenue Model

### Primary Revenue Stream: Freemium Subscription

| Tier | Price | Features |
|------|-------|----------|
| **Free** | $0 | Host games with up to 20 players, create up to 5 quiz decks, 10 AI-generated questions/day, basic leaderboard, join any game without account |
| **Pro** | $4.99/mo or $39.99/yr | Unlimited players per game, unlimited decks, unlimited AI generation, custom themes/branding, tournament mode, analytics dashboard, priority support |
| **Team** | $14.99/mo or $119.99/yr | Everything in Pro + team workspace (up to 10 hosts), shared deck library, team leaderboards, CSV export of results, custom categories, SSO support |

**Why this pricing:**
- Free tier is generous enough to be genuinely useful (20 players covers most friend groups and small classrooms)
- Pro at $4.99/mo is 1/10th of Kahoot's cheapest paid plan ($10/mo) — massive pricing wedge
- Team at $14.99/mo undercuts Kahoot's school plan ($14.99/mo) while offering more features
- Annual discount (33% off) incentivizes commitment and reduces churn

### Secondary Revenue Streams

1. **Featured Quiz Packs** ($0.99-$2.99 one-time): Curated, themed quiz packs (e.g., "Ultimate Movie Trivia", "Science Bowl Prep", "2026 Pop Culture"). Revenue split with creators if community-submitted.
2. **White-Label/API Licensing** (Phase 2, post-MVP): License the quiz engine to event companies, team-building platforms, and education tools. $99-499/mo.
3. **Sponsored Quizzes** (Phase 2, post-MVP): Brands sponsor themed quiz nights (e.g., a movie studio sponsors a quiz about their new film). Non-intrusive, opt-in only.

---

## 2. Cost Analysis

### Infrastructure Costs (Monthly)

| Service | Free Tier Limit | Est. Cost at Scale | Notes |
|---------|----------------|-------------------|-------|
| **Supabase** (DB + Realtime + Auth) | 500MB DB, 2GB bandwidth, 50K MAU | $25/mo at 10K users, $75/mo at 50K | Realtime for multiplayer is the main driver |
| **Vercel** (Hosting + Edge) | 100GB bandwidth, 1M function invocations | $20/mo at 10K users, $50/mo at 50K | Static site + serverless API routes |
| **OpenAI API** (AI question generation) | N/A | $15/mo at 10K users, $60/mo at 50K | GPT-4o-mini at ~$0.15/1K questions generated |
| **Domain** | N/A | $12/yr ($1/mo) | .com or .io domain |
| **Email** (transactional) | 100/day free (Resend) | $0-20/mo | Only for account verification, receipts |
| **Stripe** | 2.9% + $0.30/txn | Variable | Payment processing only on revenue |

### Monthly Burn Rate by User Level

| Users (MAU) | Infrastructure | AI Costs | Total Monthly Burn |
|-------------|---------------|----------|-------------------|
| 100 | $0 (free tiers) | $0.15 | **$0.15** |
| 1,000 | $0 (free tiers) | $1.50 | **$1.50** |
| 10,000 | $45 | $15 | **$60** |
| 50,000 | $125 | $60 | **$185** |
| 100,000 | $250 | $120 | **$370** |

### Startup Costs (One-Time)

| Item | Cost |
|------|------|
| Domain registration | $12 |
| Design assets (icons, illustrations) | $0 (open source: Heroicons, Lucide) |
| OpenAI API credits (development) | $5 |
| **Total Startup Cost** | **$17** |

---

## 3. Revenue Projections

### Key Assumptions
- **Free-to-Pro conversion rate:** 3% (industry standard for freemium SaaS is 2-5%)
- **Free-to-Team conversion rate:** 0.5% (enterprise/education segment)
- **Average Revenue Per Paying User (ARPU):** $5.75/mo blended (mix of Pro monthly, Pro annual, Team)
- **Monthly churn rate:** 5% for Pro, 3% for Team (industry standard for consumer SaaS)
- **Viral coefficient:** 1.3 (each game exposes 5-20 new users, ~30% try hosting their own game)

### Monthly Revenue Projections

| MAU | Paying Pro | Paying Team | Monthly Revenue | Monthly Cost | Net |
|-----|-----------|-------------|----------------|--------------|-----|
| 1,000 | 30 | 5 | **$220** | $1.50 | **+$218** |
| 5,000 | 150 | 25 | **$1,120** | $30 | **+$1,090** |
| 10,000 | 300 | 50 | **$2,240** | $60 | **+$2,180** |
| 50,000 | 1,500 | 250 | **$11,200** | $185 | **+$11,015** |
| 100,000 | 3,000 | 500 | **$22,400** | $370 | **+$22,030** |

*Note: Revenue figures exclude Stripe processing fees (~3%) and quiz pack revenue (additive).*

---

## 4. Break-Even Analysis

### At What User Count Does Revenue Cover Costs?

| Scenario | Break-Even MAU | Break-Even Paying Users |
|----------|---------------|----------------------|
| **Free tiers only** (no infra cost) | ~50 MAU | 2 Pro users ($10/mo) |
| **Past free tier** ($60/mo cost) | ~550 MAU | ~11 Pro users |
| **With some scale** ($185/mo cost) | ~1,700 MAU | ~33 Pro users |

**QuizCraft breaks even almost immediately** because:
1. Infrastructure costs are negligible under 10K MAU (free tiers cover everything)
2. Only 2-3 paying users cover the startup investment
3. The AI question generation cost scales linearly and is very cheap ($0.15 per 1K questions)

### Months to Break-Even from Launch

With conservative growth (500 new users/month, 3% conversion):
- **Month 1:** 500 MAU, 15 paying → $86/mo revenue → **Already profitable**
- The $17 startup investment is recovered in the first month

---

## 5. Growth Strategy

### User Acquisition Channels

| Channel | Strategy | Est. CAC | Expected Volume |
|---------|----------|----------|----------------|
| **Viral/organic** | Every game = 5-20 new exposures via join links. Post-game "Host your own" CTA | $0 | 60% of growth |
| **Product Hunt** | Launch week campaign, demo games for PH community | $0 | 500-2K users at launch |
| **Reddit** | Organic posts in r/trivia (150K), r/boardgames (4M), r/teachers (400K), r/webdev | $0 | 200-500/mo |
| **Social sharing** | Post-game result cards ("I scored 9/10 on QuizCraft!") with play-again link | $0 | 20% of growth |
| **SEO/Content** | "Free online trivia game", "Kahoot alternative free", "AI quiz maker" | $0 | 100-300/mo after 3 months |
| **Teacher communities** | EdTech forums, Facebook groups for teachers, Twitter/X educator community | $0 | 100-200/mo |
| **Paid (later)** | Google Ads for "free quiz maker", "trivia game online" | $1-3/user | Scale after PMF |

### Customer Acquisition Cost (CAC)
- **Blended CAC:** $0.15 (overwhelmingly organic/viral)
- **Paid-only CAC (future):** $1.50-3.00

### Lifetime Value (LTV)
- **Pro user LTV:** $4.99/mo × 12 months avg. retention = **$59.88**
- **Team user LTV:** $14.99/mo × 18 months avg. retention = **$269.82**
- **Blended LTV (paying users):** ~$85

### LTV:CAC Ratio
- **Organic:** $85 / $0.15 = **567:1** (exceptional)
- **Paid (future):** $85 / $2.50 = **34:1** (excellent — 3:1 is the industry benchmark)

---

## 6. Competitive Pricing Research

| Competitor | Free Tier | Lowest Paid | Mid Tier | Enterprise |
|-----------|-----------|-------------|----------|------------|
| **Kahoot** | 10 players | $10/mo (Starter) | $14.99/mo (Schools) | $6,000/yr (360 Spirit) |
| **Quizizz/Wayground** | Limited features | $19/mo (Standard) | $37/mo (Premier) | Custom |
| **Gimkit** | Nearly non-functional | ~$10/mo | — | — |
| **Blooket** | Generous | $5.99/mo (Plus) | $9.99/mo (Plus Flex) | — |
| **QuizCraft** | **20 players, 5 decks, AI gen** | **$4.99/mo (Pro)** | **$14.99/mo (Team)** | — |

### Pricing Position
- **Most generous free tier** in the market (20 players vs Kahoot's 10, AI generation included)
- **Cheapest paid plan** for full-featured experience ($4.99/mo vs $10-19/mo competitors)
- **Aggressive annual discount** ($39.99/yr = $3.33/mo) creates strong lock-in incentive
- **No per-participant pricing** — flat rate regardless of game size (unlike Kahoot's tiered player limits)

### Why This Pricing Works
1. **Undercuts every competitor** while offering comparable or better features
2. **Low enough to be an impulse purchase** — $4.99/mo is coffee money
3. **Free tier generous enough for word-of-mouth** — most users never need to pay, but they spread the product
4. **Value gradient is clear** — free users hit limits naturally (6th deck, 21st player) and upgrade willingly

---

## 7. Risk Factors

### High Risk
1. **Kahoot adds aggressive free tier**: If Kahoot responds by making their free tier more generous (e.g., 50 players), our pricing wedge narrows. **Mitigation:** Our AI generation + no-signup model are structural advantages beyond just price.
2. **AI question quality issues**: If AI generates wrong or inappropriate questions, it damages trust. **Mitigation:** Implement answer verification, content filtering, and community flagging.

### Medium Risk
3. **Low conversion rate**: If free-to-paid conversion is below 2%, revenue growth stalls. **Mitigation:** Generous free tier means even 1% conversion is profitable given near-zero costs.
4. **Realtime scaling challenges**: Supabase Realtime may have latency issues with many concurrent games. **Mitigation:** Can migrate to custom WebSocket server if needed; architecture should be abstracted.
5. **Content moderation**: User-generated quiz content could include inappropriate material. **Mitigation:** Report system, automated content filtering, host-only quiz creation (no player-submitted content in MVP).

### Low Risk
6. **Market timing**: Browser game trend could cool down. **Mitigation:** Quiz/trivia is an evergreen category — it doesn't depend on the gaming trend.
7. **OpenAI API costs spike**: If AI costs increase significantly. **Mitigation:** Can switch to open-source models (Llama 3, Mistral) for question generation — quiz Q&A is a simple task.

---

## 8. Estimated Positive Return Timeline

### Month-by-Month Projection (Conservative)

| Month | MAU | Paying Users | Revenue | Costs | Net Position | Cumulative |
|-------|-----|-------------|---------|-------|-------------|-----------|
| **0 (Launch)** | — | — | — | -$17 startup | -$17 | -$17 |
| **1** | 500 | 15 | $86 | $1.50 | +$84 | +$67 |
| **2** | 1,200 | 40 | $230 | $1.50 | +$228 | +$295 |
| **3** | 2,500 | 85 | $489 | $5 | +$484 | +$779 |
| **4** | 4,000 | 135 | $776 | $20 | +$756 | +$1,535 |
| **5** | 6,000 | 200 | $1,150 | $30 | +$1,120 | +$2,655 |
| **6** | 9,000 | 300 | $1,725 | $45 | +$1,680 | +$4,335 |
| **7** | 12,000 | 400 | $2,300 | $55 | +$2,245 | +$6,580 |
| **8** | 16,000 | 535 | $3,076 | $65 | +$3,011 | +$9,591 |
| **9** | 20,000 | 670 | $3,853 | $70 | +$3,783 | +$13,374 |
| **10** | 25,000 | 835 | $4,801 | $85 | +$4,716 | +$18,090 |
| **11** | 30,000 | 1,000 | $5,750 | $100 | +$5,650 | +$23,740 |
| **12** | 37,000 | 1,235 | $7,101 | $130 | +$6,971 | +$30,711 |
| **18** | 75,000 | 2,500 | $14,375 | $250 | +$14,125 | +$82,000+ |
| **24** | 130,000 | 4,350 | $25,013 | $400 | +$24,613 | +$175,000+ |

### Key Milestones
- **Month 1:** Profitable (break-even at ~$17 startup cost)
- **Month 3:** $779 cumulative profit, startup investment recovered 45x over
- **Month 6:** $4,335 cumulative, ~9K MAU, approaching 1K milestone target
- **Month 12:** $30,711 cumulative, 37K MAU, 1,235 paying users
- **Month 24:** $175K+ cumulative, potential for $300K/yr run rate

### Growth Assumptions
- **Months 1-3:** Organic growth from Product Hunt launch, Reddit, and initial viral loops. 500-2,500 MAU.
- **Months 4-6:** Word-of-mouth acceleration as quiz decks get shared. Teachers adopt for classrooms. 4K-9K MAU.
- **Months 7-12:** Content flywheel kicks in (growing quiz library attracts search traffic). SEO starts generating traffic. 12K-37K MAU.
- **Months 13-24:** Potential paid acquisition begins. Tournament features drive retention. Community features create lock-in. 37K-130K MAU.

**These projections are conservative.** If the viral coefficient exceeds 1.3 (which is realistic given that each game session exposes 5-20 new users), growth could be significantly faster. For reference, Kahoot reached 1M users within 6 months of launch with a much weaker viral mechanic.
