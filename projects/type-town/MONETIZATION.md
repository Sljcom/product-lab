# Monetization Plan: TypeTown

## 1. Revenue Model

### Primary Revenue Stream: Pro Subscriptions
**Free tier** (permanent, no time limit):
- Unlimited public race rooms (up to 8 players per room)
- Daily challenge with global leaderboard
- Basic stats: WPM, accuracy, last 30 days
- Standard text libraries: Project Gutenberg books, curated code/quotes
- Shareable speed card (TypeTown branded)

**Pro tier — $4.99/month or $39/year ($3.25/mo equivalent — 35% discount):**
- Private rooms with shareable invite links (great for friend groups, online meetups, office competitions)
- Custom text upload — paste anything to race (your coding interview prep, blog posts, foreign language text)
- Full lifetime stats with trend graphs and personal records
- Custom speed card themes (5 color palettes, dark/light variants)
- Remove "Powered by TypeTown" watermark from shared cards
- Priority matchmaking badge (visible in race rooms — slight status signal)

### Secondary Revenue Stream: One-Time "League Pass" for Tournaments
- Seasonal tournaments (quarterly) with bracket racing — $4.99 entry fee
- Winner-takes-all prize pool (80% of entries → prize pool, 20% platform fee)
- Creates recurring revenue spikes at tournament periods
- Self-funding: prize pool funded by entrants, no platform risk

### What's Free Forever (Non-Negotiable)
The viral growth engine depends on free tier being genuinely great. The following must always be free:
- All public race rooms
- Daily challenge
- Speed card sharing
- At least 30 days of stats

---

## 2. Cost Analysis

### Infrastructure Costs (Monthly, at Various User Scales)

| Service | Free Tier | 1K MAU | 10K MAU | 100K MAU |
|---------|-----------|--------|---------|---------|
| **Supabase** (DB + Auth + Realtime) | Free (500MB, 50K realtime msg/mo) | Free | $25/mo (Pro) | $200/mo |
| **Vercel** (hosting) | Free (100GB bandwidth) | Free | Free | $20/mo (Pro) |
| **Supabase Storage** (text library hosting) | Free (1GB) | Free | Free | $5/mo |
| **Stripe** (payment processing) | 2.9% + 30¢/transaction | ~$5 | ~$50 | ~$500 |
| **Domain + SSL** | $12/year | $1/mo | $1/mo | $1/mo |
| **Total Monthly Burn** | ~$0 | ~$6/mo | ~$76/mo | ~$726/mo |

### Key Cost Observations
- Supabase Realtime handles multiplayer race state — this is the critical scaling point
- At 100K MAU, Supabase Realtime may need upgrade: Supabase Pro plan ($200/mo) handles ~2M messages/day — sufficient for 100K MAU with average 3 races/day
- No AI APIs, no content licensing fees (Project Gutenberg is public domain/free)
- No CDN costs at small scale (Vercel free tier is generous)
- **Burn rate is extremely low** — can reach profitability with very few paying users

---

## 3. Revenue Projections

### Assumptions (Industry Benchmarks)
- **Free-to-Pro conversion rate:** 2-3% (Monkeytype's community data suggests typing game power users convert well; chess.com is 3.5%)
- **Annual plan uptake:** 40% of Pro subscribers choose annual ($39/year)
- **Monthly churn:** 5% (casual games tend to have higher churn than productivity tools)
- **ARPU (blended monthly):** ~$3.80 (mix of monthly $4.99 and annual $3.25)

### Revenue at Key User Milestones

| Metric | 1K MAU | 5K MAU | 10K MAU | 50K MAU |
|--------|--------|--------|---------|---------|
| Pro subscribers (2.5%) | 25 | 125 | 250 | 1,250 |
| Monthly revenue (ARPU $3.80) | $95/mo | $475/mo | $950/mo | $4,750/mo |
| Annual run rate | $1,140/yr | $5,700/yr | $11,400/yr | $57,000/yr |
| Infrastructure costs | ~$6/mo | ~$30/mo | ~$76/mo | ~$380/mo |
| **Net monthly profit** | **$89/mo** | **$445/mo** | **$874/mo** | **$4,370/mo** |

### Tournament Revenue (Quarterly)
- 100 tournament entrants × $4.99 = $499 → $100 platform fee (20%), $399 prize pool
- At 5K MAU: 2 tournaments/year × $500 = $1,000 additional annual revenue
- At 50K MAU: 4 tournaments/year × $2,000 = $8,000 additional annual revenue

---

## 4. Break-Even Analysis

**Monthly fixed costs:** ~$13/mo (Supabase Pro + domain, minimum viable scale)
**Variable costs:** Stripe fees (~$0.17 per Pro subscription transaction)

**Break-even user count:**
- At $4.99/mo Pro price with 2.5% conversion:
  - Need 104 Pro subscribers to cover $500/mo burn (at 10K MAU scale)
  - That requires ~4,200 MAU to generate 104 Pro subscribers
- **Break-even at ~4,000–5,000 MAU** — very achievable within 3 months of launch

**Key insight:** Because infrastructure costs are near-zero at small scale, TypeTown is profitable from the first 100 subscribers. There's no "J-curve" cost problem.

---

## 5. Growth Strategy

### Acquisition Channels

**Organic (Primary):**
- **Shareable speed card** — the #1 growth driver. Every race generates a card users share on Twitter/X, Discord, and Reddit. Each share = free TypeTown ad to the sharer's followers.
- **Daily challenge** — creates daily active users and daily sharing moments ("I got 102 WPM today!")
- **Mechanical keyboard community (Reddit, Discord)** — sponsor a post, do AMAs, create a keyboard-specific text library ("type this keyboard review"). This community actively seeks WPM tools.
- **Developer community** — code-snippet racing appeals to devs. Post on Hacker News, Dev.to. Ship a "coding interview" text set.
- **Product Hunt launch** — target #1 Product of the Day in Games or Productivity

**Content/SEO:**
- "Typing speed test" and "WPM test" are high-volume, low-competition keywords
- Blog: "How I improved my WPM from 60 to 120" (attract organic searches)
- Leaderboard pages are naturally SEO-friendly (public player profiles)

**Partnerships:**
- r/MechanicalKeyboards promotion (WPM is central to their community)
- YouTube keyboard reviewers (Ali Abdaal, Linus Tech Tips adjacent creators)
- Coding bootcamps (offer TypeTown as a fun way to build typing speed)

### Unit Economics

| Metric | Value |
|--------|-------|
| **Customer Acquisition Cost (CAC)** | ~$0 (organic/viral; no paid ads at MVP) |
| **Lifetime Value (LTV)** | $4.99/mo × 1/5% churn = ~$100 lifetime |
| **LTV:CAC Ratio** | ~100:0 at organic (essentially infinite) |
| **Payback Period** | Month 1 (first payment) |

With zero CAC (organic viral), every Pro subscriber is pure profit from day 1.

---

## 6. Competitive Pricing Research

| Product | Price | What You Get |
|---------|-------|-------------|
| TypeRacer (ads-free premium) | Free (no premium) | Nothing to buy — just tolerate ads |
| Nitro Type Gold | $5.99/mo | Cosmetic upgrades, faster cars — kids product |
| Typing.com Pro | $8/mo | Structured lessons for classrooms |
| keybr Premium | €3.99/mo (~$4.50) | Advanced stats and customization |
| chess.com Diamond | $15.99/mo | Full feature set for competitive chess |
| Monkeytype | Free (open source) | No paid tier |

**TypeTown's pricing position:** $4.99/mo sits at the sweet spot:
- Cheaper than chess.com (but delivers similar competitive value)
- More than keybr (but far more social and game-like)
- Undercuts Nitro Type while delivering 10x more adult value
- Annual plan ($39/yr) is a strong retention mechanism

The $4.99 price point tests well with keyboard hobbyists who already spend $150+ on keyboards and $10+/mo on keyboard supply subscriptions.

---

## 7. Risk Factors

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| Monkeytype adds multiplayer | Medium | High | Ship fast, establish brand first; differentiate on social features |
| Realtime infrastructure costs spike at scale | Low | Medium | Supabase scales predictably; can optimize room management |
| Low viral coefficient from speed card sharing | Medium | High | A/B test card designs; make them beautiful and identity-expressive |
| Users satisfied with free tier, no Pro conversion | Medium | High | Design Pro features that power users genuinely want (custom rooms, full stats) |
| Tournament prize pool risk | Low | Low | Prize pools are 100% funded by entrants; zero platform risk |
| Text library copyright issues | Low | Medium | Use only Project Gutenberg (public domain) + user-submitted text |

---

## 8. Month-by-Month Projection to Profitability

| Month | Users (MAU) | Pro Subs | Monthly Revenue | Monthly Costs | Net |
|-------|-------------|---------|-----------------|---------------|-----|
| Month 1 (launch) | 500 | 12 | $60 | $6 | **+$54** |
| Month 2 | 1,500 | 37 | $185 | $6 | **+$179** |
| Month 3 | 3,000 | 75 | $375 | $6 | **+$369** |
| Month 4 | 5,000 | 125 | $625 | $30 | **+$595** |
| Month 6 | 8,000 | 200 | $1,000 | $50 | **+$950** |
| Month 9 | 15,000 | 375 | $1,875 | $75 | **+$1,800** |
| Month 12 | 25,000 | 625 | $3,125 | $125 | **+$3,000** |
| Month 18 | 50,000 | 1,250 | $6,250 | $380 | **+$5,870** |
| Month 24 | 80,000 | 2,000 | $10,000 | $600 | **+$9,400** |

**Key milestones:**
- **Profitable from Month 1** — zero infrastructure cost at launch, first Pro subscribers cover costs immediately
- **$1K/mo revenue by Month 6** — achievable with 200 Pro subscribers (~8K MAU)
- **$10K/mo by Month 24** — at 80K MAU, this is a sustainable indie product ($120K ARR)
- **$100K ARR** — at ~200K MAU with 2.5% conversion (250K MAU × 2% × $4.99 × 12 = $150K ARR)

**Positive return timeline:** Month 1 (TypeTown can be profitable immediately with low infrastructure costs — no debt, no J-curve, pure organic growth).
