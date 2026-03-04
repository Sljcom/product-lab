# Monetization Plan: SkillSprint

## 1. Revenue Model

### Primary Revenue Stream: Freemium Subscription

| Tier | Price | Features |
|------|-------|----------|
| **Free** | $0 | 3 active skill sprints, basic gamification (streaks, XP), ads between lessons |
| **Pro** | $3.99/mo or $29.99/yr | Unlimited sprints, all categories, detailed analytics, offline access, community content creation, ad-free |

### Secondary Revenue Streams
1. **Ad-supported free tier** — in-app banner ads between cards (estimated $1-3 CPM)
2. **Branded skill sprints** (future) — companies create branded content (e.g., a bank sponsors a "credit score" sprint)

## 2. Cost Analysis

### Infrastructure Costs (Monthly)

| Service | Cost at 1K Users | Cost at 10K Users | Cost at 100K Users |
|---------|------------------|-------------------|---------------------|
| Hosting (Vercel) | $0 | $20/mo | $150/mo |
| Database (Supabase) | $0 | $25/mo | $75/mo |
| Content creation* | $200/mo | $500/mo | $1,000/mo |
| **Total** | **$200** | **$545** | **$1,225** |

*Content creation is the biggest ongoing cost — requires expert-curated educational content for each skill sprint. Unlike DraftTable (AI-generated), this cannot be fully automated.

### Key Concern: Content Costs
- Each skill sprint (1-4 weeks of daily cards) requires ~30-60 cards of curated content
- Cost to create: ~$50-100 per sprint (research, writing, review)
- Need 20+ sprints at launch to be compelling = $1,000-2,000 initial content investment
- Ongoing: 2-4 new sprints/month = $100-400/mo
- User-generated content can offset this, but needs quality curation

## 3. Revenue Projections

| Users | Paid (7%) | Ad Revenue | Sub Revenue | Total MRR | Costs | Net |
|-------|-----------|------------|-------------|-----------|-------|-----|
| 1K | 70 | $15 | $280 | $295 | $200 | **+$95** |
| 5K | 350 | $75 | $1,400 | $1,475 | $400 | **+$1,075** |
| 10K | 700 | $150 | $2,800 | $2,950 | $545 | **+$2,405** |
| 50K | 3,500 | $750 | $14,000 | $14,750 | $1,100 | **+$13,650** |

## 4. Break-Even Analysis

- Break-even at ~500 total users (35 paid × $4/mo = $140 + $8 ads - $140 costs = +$8)
- Low break-even point but also low ARPU ($0.30/user blended)
- Content creation is the biggest drain on margins

## 5. Growth Strategy

- **Reddit:** r/adulting (500K), r/personalfinance (17M), r/lifehacks, r/cooking
- **TikTok:** "5-minute adulting tips" content (viral potential)
- **SEO:** "How to change a tire," "How to budget" — long-tail keywords
- **Blended CAC:** $1-3 (organic-heavy)

### LTV
- Pro monthly: $3.99 × 6 months avg = $24
- Pro annual: $29.99 × 1.2 renewals = $36
- Blended paid LTV: ~$28
- **LTV:CAC ratio: ~14:1** (healthy)

## 6. Competitive Pricing

| Competitor | Price | Our Position |
|-----------|-------|-------------|
| Duolingo Super | $7.99/mo | Under Duolingo |
| Brilliant | $12.49/mo | Well below |
| Headway | $5.99/mo | Below |
| Blinkist | $7.99/mo | Below |

## 7. Risk Factors

1. **Content creation is ongoing cost** — biggest risk. AI can't generate educational content at sufficient quality. Requires human curation.
2. **Duolingo expansion** — if they add life skills, game over. They have 500M users.
3. **Lower willingness to pay** — "adulting skills" feel less urgent than language learning or professional development.
4. **Engagement plateau** — gamification drives initial engagement but long-term retention in non-language learning is unproven.
5. **Quality control for user-generated content** — community content needs moderation/review pipeline.

## 8. Comparison to DraftTable

| Metric | SkillSprint | DraftTable |
|--------|------------|------------|
| **ARPU** | $0.30/user | $0.68/user |
| **Paid user LTV** | $28 | $55 |
| **Content cost** | Ongoing human curation | AI-generated (near-zero marginal) |
| **Moat** | First-mover in category | Campaign memory technology |
| **Existential risk** | Duolingo enters market | Low (indie tools space) |
| **Break-even** | ~500 users | ~800 users |
| **Revenue at 10K users** | $2,950/mo | $6,800/mo |

**Conclusion:** SkillSprint is viable but has weaker unit economics, higher content costs, and a significant existential risk (Duolingo). DraftTable is the stronger business.
