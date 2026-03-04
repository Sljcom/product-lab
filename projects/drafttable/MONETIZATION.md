# Monetization Plan: DraftTable

## 1. Revenue Model

### Primary Revenue Stream: Subscription (SaaS)
DraftTable operates on a freemium subscription model. The free tier drives adoption; the paid tiers generate revenue from serious DMs who prep regularly.

| Tier | Price | Target User | Key Features |
|------|-------|-------------|--------------|
| **Free** | $0 | Casual DMs, first-time users | 5 AI generations/day, 1 campaign, basic NPC/encounter/loot generators, no campaign memory |
| **Pro** | $4.99/mo or $39.99/yr | Regular DMs (weekly games) | Unlimited generations, unlimited campaigns, campaign memory (persistent world state), session recaps, all generator types, custom AI tone, export to PDF |
| **Team** | $9.99/mo or $79.99/yr | Organized play, multi-DM groups | Everything in Pro + shared campaigns, player-facing NPC gallery, collaborative worldbuilding, priority support |

**Why these prices:**
- **$4.99/mo undercuts MythWeaver** ($8/mo) and is competitive with D&D Beyond ($5.99/mo)
- **$39.99/yr annual plan** provides a 33% discount incentive to lock in yearly subscribers (reduces churn)
- **Team tier** captures organized play groups (Adventurers League, West Marches campaigns) at a premium

### Secondary Revenue Stream: Generation Credits
- Additional generation packs for free-tier users: $1.99 for 50 generations
- One-time purchase, no subscription required — captures users who want occasional help without commitment
- Estimated 5-10% of free users would purchase at least one pack

### Future Revenue (Post-MVP)
- **API access** for VTT integrations (Roll20, Foundry modules) — $14.99/mo developer tier
- **Premium content packs** — curated adventure starters, themed NPC collections ($2.99-4.99 each)
- **Affiliate partnerships** — D&D book links, dice shops, miniature stores (5-10% commission)

## 2. Cost Analysis

### Infrastructure Costs (Monthly)

| Service | Free Tier Coverage | Cost at 1K Users | Cost at 10K Users | Cost at 100K Users |
|---------|-------------------|------------------|-------------------|---------------------|
| **Hosting (Vercel)** | Free tier (100GB bandwidth) | $0 | $20/mo (Pro) | $150/mo (Team) |
| **Database (Supabase)** | Free tier (500MB, 50K rows) | $0 | $25/mo (Pro) | $75/mo (Team) |
| **AI API (OpenAI/Anthropic)** | Pay-per-use | $50-100/mo | $500-1,000/mo | $5,000-10,000/mo |
| **Domain + DNS** | — | $15/yr | $15/yr | $15/yr |
| **Email (Resend)** | Free tier (100/day) | $0 | $20/mo | $80/mo |
| **Error Monitoring (Sentry)** | Free tier | $0 | $0 | $29/mo |
| **Total Monthly** | — | **$50-100** | **$565-1,065** | **$5,334-10,334** |

### AI API Cost Detail
The biggest variable cost. Estimated per generation:
- **NPC generation:** ~500 tokens output = ~$0.008 (GPT-4o mini) or ~$0.015 (Claude Haiku)
- **Encounter generation:** ~800 tokens output = ~$0.012
- **Session recap:** ~1,500 tokens output = ~$0.025
- **Plot hook/loot:** ~300 tokens output = ~$0.005

**Average cost per generation: ~$0.01-0.02**

At scale assumptions:
- Free users: 3 generations/day average (of 5 max) × 30 days = 90/month × $0.015 = $1.35/user/month
- Pro users: 10 generations/day average × 30 days = 300/month × $0.015 = $4.50/user/month

**Critical insight:** Pro users at $4.99/mo have a thin margin ($4.99 - $4.50 = $0.49) if they use 10 generations/day. Mitigations:
1. Use cheaper models (GPT-4o mini at $0.15/1M input, $0.60/1M output) for simpler generations
2. Cache common requests (generic NPCs, standard loot tables)
3. Batch operations where possible (generate 5 NPCs in one API call)
4. Annual subscribers ($39.99/yr = $3.33/mo) must be offset by lower average usage or churn factoring

**Revised estimate with optimization:** $0.005-0.01 per generation average after caching + model selection.
- Pro users: 300 generations × $0.0075 = $2.25/user/month → $2.74 margin on monthly, $1.08 on annual

### Third-Party Service Costs
- **Stripe payment processing:** 2.9% + $0.30 per transaction
- **AI API:** Pay-per-use (see above)
- **No other paid services required for MVP**

### Estimated Monthly Burn Rate

| User Level | Total Users | Paid Users (8%) | Revenue | Infrastructure | AI API | Net |
|------------|-------------|-----------------|---------|----------------|--------|-----|
| **100 users** | 100 | 8 | $40/mo | $5/mo | $175/mo | **-$140/mo** |
| **1K users** | 1,000 | 80 | $400/mo | $50/mo | $1,725/mo | **-$1,375/mo** |
| **5K users** | 5,000 | 400 | $2,000/mo | $150/mo | $8,250/mo | **-$6,400/mo** |
| **10K users** | 10,000 | 800 | $4,000/mo | $300/mo | $15,750/mo | **-$12,050/mo** |
| **50K users** | 50,000 | 4,000 | $20,000/mo | $1,500/mo | $71,250/mo | **-$52,750/mo** |

**Warning: The AI API costs make pure freemium unsustainable at scale.**

### Revised Model — Free Tier Cost Control
To make the economics work, the free tier must be more constrained:
- **Free tier: 3 generations/day** (not 5) → reduces free user API cost to $0.90/user/month
- **Free users with 0 generations that day: $0** — many free users won't use every day
- **Realistic free user activity: 40% DAU** → 0.4 × 3 × 30 × $0.0075 = $0.27/user/month average

Revised burn rate with constrained free tier:

| User Level | Total | Paid (8%) | Revenue | Infra | AI (Free) | AI (Paid) | Net |
|------------|-------|-----------|---------|-------|-----------|-----------|-----|
| **1K** | 1,000 | 80 | $400/mo | $50/mo | $248/mo | $180/mo | **-$78/mo** |
| **5K** | 5,000 | 400 | $2,000/mo | $150/mo | $1,242/mo | $900/mo | **-$292/mo** |
| **10K** | 10,000 | 800 | $4,000/mo | $300/mo | $2,484/mo | $1,800/mo | **-$584/mo** |
| **50K** | 50,000 | 4,000 | $20,000/mo | $1,500/mo | $12,420/mo | $9,000/mo | **-$2,920/mo** |

Still negative. Need higher conversion rate or higher ARPU.

### Path to Profitability — Key Levers

1. **Higher conversion rate (target 12-15% vs industry 5-8%):** TTRPG users are highly engaged hobbyists who already pay for tools. D&D Beyond has ~30% paid conversion. Target 12%.
2. **Annual plan push:** Drive annual subscriptions (higher LTV, more predictable revenue). Offer 2 months free on annual.
3. **Generation credits as upsell:** Free users who hit limits can buy packs ($1.99/50 generations) — captures casual revenue without requiring subscription.
4. **Team tier adoption:** Organized play groups (4-6 DMs sharing) at $9.99/mo have better margin per capita.

Revised with 12% conversion + credit purchases:

| User Level | Total | Paid (12%) | Credit Revenue | Subscription Revenue | Total Revenue | Total Costs | Net |
|------------|-------|------------|----------------|---------------------|---------------|-------------|-----|
| **1K** | 1,000 | 120 | $80/mo | $600/mo | $680/mo | $478/mo | **+$202/mo** |
| **5K** | 5,000 | 600 | $400/mo | $3,000/mo | $3,400/mo | $2,292/mo | **+$1,108/mo** |
| **10K** | 10,000 | 1,200 | $800/mo | $6,000/mo | $6,800/mo | $4,584/mo | **+$2,216/mo** |
| **50K** | 50,000 | 6,000 | $4,000/mo | $30,000/mo | $34,000/mo | $22,920/mo | **+$11,080/mo** |

**Breakeven at ~800 total users with 12% conversion rate.**

## 3. Revenue Projections

### ARPU (Average Revenue Per User)
- **Free users:** $0.15/mo (occasional credit purchases)
- **Pro subscribers (monthly):** $4.99/mo
- **Pro subscribers (annual):** $3.33/mo ($39.99/yr)
- **Team subscribers:** $9.99/mo
- **Blended ARPU (all users):** $0.68/mo (at 12% conversion, 70% annual split)
- **Blended ARPU (paid only):** $4.50/mo

### Monthly Revenue at Scale

| Users | Free | Pro Monthly | Pro Annual | Team | Credit Packs | Total MRR |
|-------|------|------------|------------|------|-------------|----------|
| 1K | 880 | 36 | 72 | 12 | $80 | $680 |
| 5K | 4,400 | 180 | 360 | 60 | $400 | $3,400 |
| 10K | 8,800 | 360 | 720 | 120 | $800 | $6,800 |
| 50K | 44,000 | 1,800 | 3,600 | 600 | $4,000 | $34,000 |

*Assumption: 12% conversion, 30% monthly / 60% annual / 10% team split among paid users*

### Conversion Rate Benchmarks
- **Industry SaaS average:** 5-8% free-to-paid
- **D&D Beyond:** ~30% (hardcore hobbyist audience)
- **Duolingo:** ~7% (consumer app)
- **Our target:** 12% — aggressive but justified by highly engaged hobbyist audience
- **Churn estimate:** 5-8% monthly (hobbyists are sticky; campaigns last 6-18 months)

## 4. Break-Even Analysis

### Fixed Costs
- Domain: $15/yr ($1.25/mo)
- Developer time: $0 (solo/indie project)

### Variable Costs
- AI API: ~$0.27/free user/mo, ~$2.25/paid user/mo (after optimization)
- Hosting: scales from $0 to $150/mo
- Payment processing: 2.9% + $0.30 per transaction

### Break-Even Point
**~800 total users at 12% conversion = ~96 paid users × $5/mo = $480 revenue vs ~$420 costs = break-even.**

With conservative 8% conversion: ~1,200 total users to break even.

### Investment Required
- **Month 1-3:** Operating at $50-150/mo loss during user acquisition phase
- **Total investment to break-even:** ~$300-500 (well within $1,000 budget)
- **Break-even timeline:** Month 3-4 with active Reddit/Discord marketing

## 5. Growth Strategy

### User Acquisition Channels (Ranked by Expected ROI)

1. **Reddit (Free, Highest ROI):**
   - r/DnD (3.5M members), r/DMAcademy (800K+), r/dndnext, r/DnDBehindTheScreen
   - Post genuine "I built this" project showcase (proven to get 500-5K upvotes)
   - Contribute value in DM advice threads, naturally mention the tool
   - Estimated: 500-2,000 signups from a well-timed Reddit launch

2. **TTRPG Discord Communities (Free):**
   - Hundreds of D&D Discord servers with 10K-500K members
   - Offer free Pro trial to server moderators and active DMs
   - Estimated: 200-500 signups from Discord outreach

3. **YouTube & Actual Play Creators (Low Cost):**
   - Partner with small TTRPG YouTubers (10K-100K subs) for reviews/tutorials
   - Offer free Pro accounts + affiliate commission (10% rev share)
   - Estimated CAC: $2-5 via creator partnerships

4. **Product Hunt Launch (Free):**
   - TTRPG tools do well on PH (niche + strong community)
   - Estimated: 300-800 signups from launch day

5. **SEO / Content Marketing (Free, Long-term):**
   - Blog posts: "Best D&D NPC Generators 2026," "How to Prep D&D Sessions Faster"
   - Target long-tail keywords around DM prep, encounter generators, NPC generators
   - Estimated: 100-300 organic signups/month after 3-6 months

6. **Word of Mouth / Viral Loop:**
   - DMs share generated NPCs/encounters with players → players become DMs → new users
   - "Generated with DraftTable" watermark on free-tier exports
   - Estimated viral coefficient: 0.3-0.5 (each user brings 0.3-0.5 new users)

### Customer Acquisition Cost (CAC)
- **Organic channels (Reddit, Discord, PH):** $0-2 CAC
- **Creator partnerships:** $3-5 CAC
- **SEO (long-term):** $1-3 CAC
- **Blended CAC:** ~$2-3

### Lifetime Value (LTV)
- **Average subscription length:** 8-12 months (campaigns last 6-18 months, DMs are loyal)
- **Pro monthly LTV:** $4.99 × 10 months = $49.90
- **Pro annual LTV:** $39.99 × 1.5 renewals = $59.99
- **Team LTV:** $9.99 × 10 months = $99.90
- **Blended paid LTV:** ~$55

### LTV:CAC Ratio
- **LTV:CAC = $55 / $2.50 = 22:1** — extremely healthy (industry benchmark: 3:1 is good)

## 6. Competitive Pricing Research

| Competitor | Pricing | What You Get | Our Advantage |
|-----------|---------|-------------|---------------|
| **MythWeaver** | $0 / $8/mo / $13/mo | AI image generation, 3D minis, battle maps | Cheaper ($4.99 vs $8), focus on prep content not just images |
| **D&D Beyond** | $0 / $5.99/mo / $11.99/mo | Character sheets, digital books, basic VTT | Different value prop entirely (AI prep vs character management) |
| **Roll20** | $0 / $5.99/mo / $9.99/mo | Virtual tabletop, dice, maps | Complementary (we're prep, they're play) — potential integration |
| **World Anvil** | $0 / $5/mo / $8/mo / $13/mo | Worldbuilding wiki, maps, timelines | Different use case (worldbuilding vs session prep); AI-powered vs manual |
| **LegendKeeper** | $9/mo or $90/yr | Wiki, maps, whiteboards | Cheaper, AI-powered, prep-focused vs wiki-focused |
| **Foundry VTT** | $50 one-time | Self-hosted VTT | Different category; potential integration partner |

**Our positioning: $4.99/mo places us as the most affordable AI-powered DM tool, below MythWeaver ($8) and competitive with D&D Beyond's paid tier ($5.99). The value prop is clear: "Save 2 hours of prep every session for $5/month."**

## 7. Risk Factors

### High Risk
1. **AI API cost scaling:** If usage is higher than projected, margins shrink. Mitigation: caching, model selection, generation limits.
2. **TTRPG community AI backlash:** Some players/DMs are strongly anti-AI. Mitigation: position as "assistant" (like spell check), not "replacement." Transparent about AI usage. Optional — DMs choose to use it.

### Medium Risk
3. **D&D Beyond adds AI features:** Hasbro could pivot to AI prep tools. Mitigation: they just laid off 90% of their VTT team — unlikely in near term. We move faster as indie.
4. **Generic AI (ChatGPT, Claude) becomes "good enough":** Free general AI gets better at RPG content. Mitigation: campaign context, system awareness, and UX convenience are our moat — ChatGPT doesn't remember your campaign.
5. **MythWeaver adds prep features:** Closest competitor could expand from images to text generation. Mitigation: first-mover advantage in campaign-aware prep; build user lock-in through campaign data.

### Low Risk
6. **Market contraction:** TTRPG market shrinks. Unlikely — 11.88% CAGR projections, cultural mainstreaming of D&D.
7. **IP/legal issues:** WotC restricts third-party tools. Mitigated by system-agnostic design (support Pathfinder, PbtA, FATE, etc. — not just D&D).

## 8. Estimated Positive Return Timeline

| Timeline | Users | Paid Users (12%) | MRR | Monthly Costs | Net Monthly | Cumulative |
|----------|-------|-----------------|-----|---------------|-------------|-----------|
| **Month 1** (Launch) | 200 | 24 | $120 | $80 | +$40 | -$60 (startup costs) |
| **Month 2** | 500 | 60 | $300 | $160 | +$140 | +$80 |
| **Month 3** (Reddit push) | 1,200 | 144 | $720 | $380 | +$340 | +$420 |
| **Month 6** | 3,000 | 360 | $1,800 | $800 | +$1,000 | +$3,420 |
| **Month 12** | 8,000 | 960 | $4,800 | $2,000 | +$2,800 | +$20,220 |
| **Month 18** | 15,000 | 1,800 | $9,000 | $3,600 | +$5,400 | +$52,620 |
| **Month 24** (Year 2) | 25,000 | 3,000 | $15,000 | $6,000 | +$9,000 | +$106,620 |

**Key milestones:**
- **Month 1:** Break-even (tiny margin, but not burning cash)
- **Month 3:** $340/mo profit after Reddit launch push
- **Month 6:** $1,000/mo profit — sustainable indie project
- **Month 12:** $2,800/mo profit — significant side income ($33,600/yr)
- **Month 24:** $9,000/mo profit — potential full-time income ($108,000/yr)

### Assumptions
- 12% free-to-paid conversion (justified by hobbyist audience willingness to pay)
- 6% monthly churn (campaigns end, but new ones start)
- 70% annual subscriber split (DMs commit to campaigns)
- Growth slows from 50%/mo early to 15%/mo by Month 12 to 8%/mo by Month 24
- AI API costs decrease 20%/year as models get cheaper
- No paid advertising — all organic growth via Reddit, Discord, SEO, creator partnerships

### Total Investment Required
- **Startup costs:** $50-100 (domain, initial AI API credits)
- **Operating losses before break-even:** ~$60 (Month 1 only if undershoot)
- **Total max investment:** **$100-160** — well within the $1,000 budget limit
- **Payback period:** Month 1-2

## Summary

DraftTable has a strong monetization case:
- **Large, growing market** ($2.3B TTRPG market, 11.88% CAGR)
- **Highly engaged, paying audience** (TTRPG hobbyists already spend on tools)
- **Low startup cost** ($50-100)
- **Fast break-even** (Month 1-2)
- **Clear scaling path** (Reddit/Discord communities = free distribution)
- **Strong LTV:CAC ratio** (22:1)
- **Primary risk** is AI API costs at scale, mitigated by caching and model optimization
