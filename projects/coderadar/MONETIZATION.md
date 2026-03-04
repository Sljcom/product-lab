# CodeRadar — Monetization Plan

## Revenue Model

### Primary Revenue: SaaS Subscription (Per-Repository Pricing)

CodeRadar uses per-repository pricing — simple, predictable, and aligned with how non-technical founders think about their projects.

| Plan | Price | Includes |
|------|-------|----------|
| **Free** | $0/month | 1 public repo, basic scan (security + dependency check), monthly report, community support |
| **Starter** | $29/month | 1 private repo, full analysis (security, dependencies, duplication, architecture), weekly email reports, trend history (90 days), plain-English explanations |
| **Pro** | $59/month | Up to 3 repos, full analysis, weekly email reports, trend history (1 year), AI-generated action items, Slack notifications, priority support |
| **Team** | $99/month | Up to 10 repos, everything in Pro, team dashboard, shareable reports (for investors/stakeholders), custom alert thresholds, CSV/PDF export |

### Secondary Revenue: One-Time "Deep Audit" Reports

For founders who want a thorough point-in-time assessment (e.g., before a funding round or before hiring a new dev team):

| Product | Price | Includes |
|---------|-------|----------|
| **Code Audit Report** | $149 one-time | Comprehensive analysis with AI-written executive summary, prioritized fix list, estimated cost-to-fix, shareable PDF |
| **Investor-Ready Report** | $249 one-time | Everything in Code Audit + competitive code benchmarking, risk assessment letter, suitable for including in data rooms |

### Why This Pricing Works

1. **Per-repo, not per-seat**: A solo founder managing 1 app pays $29/month. They don't need to count "seats" or "authors."
2. **Free tier creates funnel**: Public repo scanning is free — useful for open-source and vibe coding projects. Converts to paid when founders want private repo scanning and deeper analysis.
3. **$29 entry point is impulse-affordable**: Less than most SaaS tools. For a founder spending $5K+/month on developers, $29 for code quality visibility is a no-brainer.
4. **One-time reports capture high-intent moments**: Fundraising rounds, team transitions, post-incident reviews — these are moments founders gladly pay for premium analysis.

---

## Cost Analysis

### Infrastructure Costs (Monthly)

| Service | Free Tier | At 1K Users | At 10K Users | At 100K Users |
|---------|-----------|-------------|--------------|---------------|
| **Vercel** (hosting) | $0 | $0 (Pro: $20) | $20 | $150 |
| **Supabase** (database + auth) | $0 | $25 | $75 | $300 |
| **GitHub API** | $0 (5K req/hr) | $0 | $0 | $0 (generous limits) |
| **Claude API** (plain-English translations) | ~$5 | $50 | $300 | $2,000 |
| **Resend** (email reports) | $0 (100/day) | $20 | $50 | $200 |
| **Background Jobs** (analysis workers) | $0 (Vercel cron) | $0 | $50 (dedicated) | $500 |
| **Redis** (caching/queues) | $0 (Upstash free) | $0 | $30 | $200 |
| **Total** | **$5** | **$95** | **$525** | **$3,350** |

### Claude API Cost Breakdown

The biggest variable cost. Per-repo analysis:
- Average repo scan: ~10K tokens input (code snippets, tool output) + ~2K tokens output (plain-English translations)
- Cost per scan at Claude Haiku rates: ~$0.003-$0.005
- Weekly scans per repo: 1 scan/week = ~$0.02/repo/month
- At 1K users (avg 1.5 repos each): 1,500 repos × $0.02 = **$30/month**
- At 10K users (avg 2 repos each): 20,000 repos × $0.02 = **$400/month**
- At 100K users (avg 2.5 repos each): 250,000 repos × $0.02 = **$5,000/month**

Note: Using Claude Haiku for translations keeps costs extremely low. Can batch analysis and cache results for repos that haven't changed.

### Open-Source Analysis Tools (Zero Cost)

The actual code analysis uses free, open-source tools — no paid API dependencies:
- **npm audit / pnpm audit**: Dependency vulnerability scanning
- **Semgrep** (open source): Security pattern matching, 2,000+ rules
- **ESLint**: Code quality rules
- **jscpd**: Code duplication detection
- **madge**: Circular dependency detection
- **Custom scripts**: Test coverage analysis, dependency freshness checks

### Third-Party Service Costs

| Service | Purpose | Cost |
|---------|---------|------|
| Domain name | coderadar.dev or similar | $12/year |
| Transactional email (Resend) | Weekly reports, alerts | $0-$50/month |
| Error tracking (Sentry) | Production monitoring | $0 (free tier) |
| Analytics (Plausible/Fathom) | Privacy-friendly analytics | $0-9/month |

---

## Revenue Projections

### Assumptions
- Free-to-paid conversion rate: **8%** (industry benchmark for dev tools: 5-15%)
- Monthly churn: **5%** (developer tools average: 4-7%)
- Average Revenue Per User (ARPU): **$45/month** (blended across Starter/Pro/Team)
- One-time report attach rate: **5%** of paid users per month, average $175/report

### Monthly Revenue by User Level

| Metric | 1K Users | 5K Users | 10K Users | 50K Users |
|--------|----------|----------|-----------|-----------|
| Free users | 920 | 4,600 | 9,200 | 46,000 |
| Paid users | 80 | 400 | 800 | 4,000 |
| Subscription MRR | $3,600 | $18,000 | $36,000 | $180,000 |
| One-time reports | $700 | $3,500 | $7,000 | $35,000 |
| **Total MRR** | **$4,300** | **$21,500** | **$43,000** | **$215,000** |
| Infrastructure costs | $95 | $300 | $525 | $3,350 |
| **Net MRR** | **$4,205** | **$21,200** | **$42,475** | **$211,650** |
| **Gross margin** | **97.8%** | **98.6%** | **98.8%** | **98.4%** |

### Annual Revenue Projections

| Year | Total Users | Paid Users | ARR (Subscriptions) | One-Time Reports | Total ARR |
|------|------------|------------|---------------------|------------------|-----------|
| Year 1 | 2,500 | 200 | $108,000 | $21,000 | **$129,000** |
| Year 2 | 12,000 | 960 | $518,400 | $100,800 | **$619,200** |
| Year 3 | 40,000 | 3,200 | $1,728,000 | $336,000 | **$2,064,000** |

---

## Break-Even Analysis

### Startup Costs (One-Time)

| Item | Cost |
|------|------|
| Domain registration | $12 |
| Design assets (if purchasing) | $0 (self-designed) |
| Initial development | $0 (self-built) |
| **Total startup cost** | **$12** |

### Monthly Fixed Costs (Early Stage)

| Item | Cost |
|------|------|
| Infrastructure (at <100 users) | $5-10/month |
| Domain renewal (amortized) | $1/month |
| Email service | $0 (free tier) |
| **Total monthly burn** | **$6-11/month** |

### Break-Even Point

- **Cost to operate**: ~$10/month at zero/low usage
- **Break-even**: **1 paid Starter user** ($29/month) covers infrastructure costs
- At 3 paid users (~$130/month MRR), the product is self-sustaining
- **Realistic break-even timeline**: Month 2-3 after launch (need just 3 paying users)

This is an extremely capital-efficient business. Near-zero startup costs, near-zero marginal costs per user (open-source analysis tools + cheap AI API), and high margins (97%+).

---

## Growth Strategy

### Phase 1: Community-Led Growth (Months 1-6)

**Channels:**
1. **Vibe coding communities**: Share CodeRadar in Cursor, Bolt, Lovable, and Replit communities. Position as "the safety net for vibe coders."
2. **Indie Hackers / Twitter/X**: Launch thread showing real repo scans with before/after scores. Developer Twitter loves this content.
3. **Product Hunt launch**: Target top 5 on launch day. "Credit score for your codebase" is a highly shareable tagline.
4. **Reddit**: r/startups, r/SideProject, r/webdev, r/learnprogramming — share free public repo scanning tool.
5. **Content marketing**: Blog posts like "I scanned 100 vibe-coded apps — here's what I found" (use anonymized data from free tier users with consent).

**Estimated CAC**: $0-5 (organic/content-driven)

### Phase 2: Strategic Partnerships (Months 6-12)

1. **Integrate with vibe coding platforms**: Partner with Lovable, Bolt, Cursor to offer CodeRadar scanning as a recommended post-build step.
2. **Startup accelerators**: Offer free Pro plans to YC, Techstars, and other accelerator batches. These founders are the exact target audience.
3. **Dev agencies**: White-label or partner with agencies who build for non-technical clients. CodeRadar becomes their "proof of quality."

**Estimated CAC**: $10-20

### Phase 3: Paid Acquisition (Months 12+)

1. **Google Ads**: Target "code quality check," "is my code secure," "check developer work quality"
2. **LinkedIn Ads**: Target non-technical founders, startup CEOs
3. **Retargeting**: Free tier users who scan but don't convert

**Estimated CAC**: $30-60

### Unit Economics

| Metric | Value |
|--------|-------|
| ARPU | $45/month ($540/year) |
| Monthly churn | 5% |
| Average customer lifetime | 20 months |
| LTV | $900 |
| CAC (blended) | $15-30 |
| **LTV:CAC ratio** | **30:1 to 60:1** |

The extremely low infrastructure costs and high LTV:CAC ratio make this a very attractive business model. Even with conservative estimates (higher churn, lower conversion), the unit economics remain strong.

---

## Competitive Pricing Research

| Competitor | Pricing | Our Position |
|-----------|---------|-------------|
| **SonarCloud** | Free (community) → $16/month (developer, 100K LOC) | We're comparable at entry-level but simpler — per-repo instead of per-LOC |
| **CodeClimate** | $16/user/month | We're cheaper for solo founders ($29/repo vs $16/user × team), more expensive for large teams |
| **CodeScene** | €18/active author/month (~$20) | We're cheaper for outsourced dev (they'd charge per contractor author), and simpler UX |
| **Snyk** | Free → Team ($25/user/month) → Enterprise | We're broader (not security-only) and friendlier for non-technical users |
| **Codacy** | Free (open source) → $15/user/month | We're similarly priced but different audience — they serve devs, we serve founders |

**Pricing Strategy**: Position slightly above the cheapest developer tools but deliver dramatically more accessibility. Non-technical founders will pay a premium for *understanding what they're looking at* — they can't use SonarQube even if it's cheaper.

---

## Risk Factors

### Monetization Risks

1. **Free tier cannibalization**: If the free scan is "good enough," paid conversion may be lower than 8%. Mitigation: Free tier is public repos only with basic scanning. The real value (private repos, weekly reports, trend tracking, AI explanations) is paid.

2. **Low willingness to pay**: Non-technical founders may not perceive code quality as worth $29/month until something breaks. Mitigation: Content marketing focused on horror stories of code debt, and the one-time audit report captures users at high-intent moments (fundraising, post-incident).

3. **Churn after initial curiosity**: Users might scan once, see their score, and not return. Mitigation: Weekly email reports create ongoing engagement. Score trends and alerts keep the product sticky.

4. **Competition from free tools**: GitHub's built-in security features are improving. Mitigation: GitHub will always be developer-facing. Our moat is the translation layer, not the analysis.

### Market Risks

1. **Vibe coding tools could improve quality**: If Cursor/Lovable start producing better code, the urgency decreases. Mitigation: Even high-quality AI code needs verification. The "trust but verify" use case persists.

2. **Market education needed**: Non-technical founders may not know they need this. Mitigation: Content marketing and partnerships with accelerators/agencies create awareness.

3. **Enterprise competitors enter the space**: SonarQube or Snyk could add a "business dashboard." Mitigation: First-mover advantage in non-technical positioning; enterprise companies rarely pivot to serve indie founders well.

---

## Estimated Positive Return Timeline

| Month | Users (Total) | Paid Users | MRR | Costs | Net | Cumulative |
|-------|--------------|------------|-----|-------|-----|------------|
| 1 | 50 | 2 | $58 | $12 | $46 | -$12 (startup) + $46 = **$34** |
| 2 | 150 | 8 | $360 | $15 | $345 | **$379** |
| 3 | 400 | 25 | $1,125 | $20 | $1,105 | **$1,484** |
| 6 | 1,200 | 80 | $3,600 | $75 | $3,525 | **$13,659** |
| 9 | 2,500 | 175 | $7,875 | $120 | $7,755 | **$37,539** |
| 12 | 5,000 | 350 | $15,750 | $250 | $15,500 | **$82,914** |
| 18 | 12,000 | 840 | $37,800 | $450 | $37,350 | **$266,514** |
| 24 | 25,000 | 1,750 | $78,750 | $800 | $77,950 | **$601,614** |

**Key milestones:**
- **Month 1**: Profitable from day 1 (just need 1 paid user to cover infrastructure)
- **Month 3**: $1K+ MRR
- **Month 6**: $3.5K MRR — covers a part-time salary
- **Month 12**: $15K+ MRR — sustainable solo founder income
- **Month 24**: $78K MRR ($936K ARR) — approaching $1M ARR milestone

---

## Summary

CodeRadar has exceptional unit economics:
- **Near-zero startup cost** ($12 for a domain)
- **97%+ gross margins** (open-source analysis tools + cheap AI API)
- **Profitable from Month 1** (just 1 paying user covers infrastructure)
- **30:1+ LTV:CAC ratio** with organic growth channels
- **Clear path to $1M ARR** within 24 months

The biggest risk is market education — convincing non-technical founders they need code quality visibility. But the vibe coding trend is doing that education for us, as high-profile security incidents and "45% of AI code has vulnerabilities" headlines create organic demand.
