# Monetization Plan: GigLedger

## 1. Revenue Model

### Primary Revenue: Subscription (Pro Plan)
- **Free Tier** — Permanently free, limited features
  - Manual income entry (up to 3 income sources)
  - Basic monthly summary
  - Mileage log (manual entry only, up to 100 trips/month)
  - No tax estimates, no expense categorization

- **Pro — $5/mo or $45/yr ($3.75/mo billed annually)**
  - Unlimited income sources
  - Real-time quarterly tax estimates with owe-o-meter
  - Full expense categorization (unlimited entries)
  - Auto-mileage tracking (background GPS)
  - Schedule C export (PDF + CSV)
  - Quarterly payment reminders (push + email)
  - Income trends & charts
  - Prior year comparison

- **Possible future tier — Teams/Household $8/mo (post-MVP)**
  - 2 users sharing an account (couples with multiple gig income sources)
  - Household expense splitting for shared deductions (home office, utilities)

### Secondary Revenue (Future, Post-MVP)
- **Partner referrals:** Refer to TaxAct/TurboTax/H&R Block for tax filing — earn ~$10-15 per referred conversion (typical affiliate commission for tax software)
- **Tax professional directory:** Partner with CPAs who specialize in gig worker taxes — featured listings ($50-200/mo for the CPA)
- **Financial products:** Refer gig workers to gig-worker-friendly banking (like Lili, Found, or Lance) — referral commissions

---

## 2. Cost Analysis

### Infrastructure Costs (Monthly)
| Service | Free Tier | At 1K MAU | At 10K MAU | At 100K MAU |
|---------|-----------|-----------|------------|-------------|
| Supabase (DB + Auth) | Free (500MB, 50K MAU) | Free | ~$25/mo (Pro) | ~$100/mo |
| Vercel (Hosting) | Free | Free | Free | ~$20/mo |
| Resend (Email) | Free (100/day) | Free | ~$20/mo | ~$90/mo |
| Background jobs (cron) | Vercel cron free | Free | Free | Free |
| **Total Infrastructure** | **$0** | **$0** | **~$45/mo** | **~$210/mo** |

### Third-Party API Costs (Optional - for future platform integrations)
- Bank account linking via Plaid: ~$0.30/connection/mo (optional, not required for MVP)
- Push notifications: Free via Vercel/Supabase (web push)

### No paid acquisition costs at launch — organic only

### Monthly Burn Rate Estimates
| Stage | Users | Infrastructure | Total Monthly Cost |
|-------|-------|---------------|-------------------|
| MVP Launch | 0-500 | $0 | $0 |
| Early traction | 500-2K | $0-25 | ~$25/mo |
| Growth | 2K-10K | $25-45 | ~$45/mo |
| Scale | 10K-100K | $45-210 | ~$210/mo |

---

## 3. Revenue Projections

### Assumptions
- Free-to-paid conversion rate: 15% (gig workers are value-conscious; Hurdlr reports ~10-20% conversion)
- Annual plan uptake: 40% of paid users choose annual ($45/yr = $3.75/mo effective)
- Monthly plan: 60% of paid users @ $5/mo
- Churn: 5%/mo monthly plans, 15%/yr annual plans
- ARPU (blended): ~$4.50/mo average across plan mix

### User Growth Projections
| Month | MAU | Paid Users | MRR | Costs | Net |
|-------|-----|-----------|-----|-------|-----|
| M1 | 200 | 30 | $135 | $0 | +$135 |
| M3 | 600 | 90 | $405 | $0 | +$405 |
| M6 | 1,500 | 225 | $1,013 | $0 | +$1,013 |
| M9 | 3,500 | 525 | $2,363 | $25 | +$2,338 |
| M12 | 7,000 | 1,050 | $4,725 | $45 | +$4,680 |
| M18 | 15,000 | 2,250 | $10,125 | $45 | +$10,080 |
| M24 | 25,000 | 3,750 | $16,875 | $210 | +$16,665 |

### Revenue at Key User Milestones
| Total MAU | Paid Users (15%) | MRR | ARR |
|-----------|-----------------|-----|-----|
| 1,000 | 150 | $675 | $8,100 |
| 5,000 | 750 | $3,375 | $40,500 |
| 10,000 | 1,500 | $6,750 | $81,000 |
| 50,000 | 7,500 | $33,750 | $405,000 |

---

## 4. Break-Even Analysis

**Break-even is from Month 1** — infrastructure is free under 2,000 users on Supabase free tier.

With Supabase Pro ($25/mo) kicking in around 2K MAU:
- Need 6 paid users ($30 MRR) to cover Supabase Pro
- Expected to have 300+ paid users when hitting 2K MAU — break-even on infrastructure is trivial

**Effectively profitable from Day 1 of first paid user.** The business model is inherently profitable at any scale because infrastructure costs scale very slowly vs. revenue.

---

## 5. Growth Strategy

### Primary Channels

**1. SEO / Content Marketing**
- Target: "how to track gig income taxes", "gig worker quarterly taxes", "doordash income tracker"
- Strategy: 10-15 blog posts covering specific gig worker tax scenarios + the app as solution
- Timeline: 3-6 months to rank; ongoing
- Cost: $0 (writing in-house)

**2. Reddit Organic**
- Target communities: r/UberDrivers (750K), r/doordash_drivers (400K), r/freelance (200K), r/gig_economy (50K), r/tax (160K)
- Strategy: Genuine helpful posts answering tax questions, soft mention of GigLedger as tool used
- Cost: $0; requires authenticity and no spam

**3. YouTube / TikTok (gig worker finance content)**
- "How I track my DoorDash taxes" videos target 10K-100K views per video
- Cost: ~$0 (self-produced); if outsourcing: $200-500/video

**4. Gig Worker Community Partnerships**
- Partner with gig worker Discord servers, Facebook groups
- Offer 30-day free trials for community members
- Cost: $0

### CAC Estimate
- Organic: ~$0-2 per user (time-only cost amortized)
- Target: Keep blended CAC under $5 for year 1

### LTV Calculation
- Average paid subscriber lifetime: 18 months (5%/mo churn → ~20 months; 15%/yr on annual → ~7 years)
- Blended average: ~18 months
- LTV: 18 months × $4.50/mo ARPU = **$81**
- LTV:CAC ratio at $5 CAC: **16:1** (excellent; target is >3:1)

---

## 6. Competitive Pricing Research

| Tool | Price | Value for Gig Worker |
|------|-------|---------------------|
| Stride | Free | Mileage only; no income tracking or tax estimates |
| Hurdlr | $8.33/mo ($100/yr) | Income + mileage + taxes; poor UX, poor support |
| QuickBooks Self-Employed | $15/mo | Full features; massive overkill for gig workers |
| Everlance | $10/mo (auto-track) | Mileage-focused; limited income tracking |
| Lunafi | $8/mo | Freelancer-focused; small user base, less known |
| **GigLedger Pro** | **$5/mo ($45/yr)** | **Gig-specific; multi-source income + taxes + mileage** |

**Price positioning:** GigLedger is 33-67% cheaper than direct competitors while offering the gig-specific features they lack. The $5 price point is psychologically below the "think twice" threshold ($10+) that causes hesitation.

---

## 7. Risk Factors

### Market Risks
- **Hurdlr or QuickBooks could pivot** to better UX targeting gig workers specifically — mitigation: ship fast, build brand loyalty before they notice the niche
- **Platform changes** — if Uber/DoorDash builds their own income trackers, reduces TAM — mitigation: serve multi-platform workers who will always need an external aggregator
- **Tax law changes** — simplification of self-employment taxes could reduce demand — mitigation: low risk in near term; SE tax complexity has been growing, not shrinking

### Pricing Risks
- **Free tier cannibalization** — users satisfied with free may not convert — mitigation: quarterly tax estimates (highest value feature) are Pro-only; visible in free but require upgrade
- **Price sensitivity** — gig workers are cost-conscious — mitigation: $5/mo is significantly cheaper than alternatives; annual $45/yr further reduces friction

### Competition Risks
- **New entrants** — the space could attract better-funded competitors — mitigation: build community and SEO moat early; gig worker loyalty to tools is strong once habits form

### Technical Risks
- **Platform API changes** — if using Plaid for bank linking, Plaid could change pricing — mitigation: MVP doesn't require bank linking; all data entry is manual or user-CSV-import

---

## 8. Month-by-Month Projection (Launch to Profitability)

| Month | MAU | Paid | MRR | Costs | Net Position | Notes |
|-------|-----|------|-----|-------|-------------|-------|
| M1 | 200 | 30 | $135 | $0 | +$135 | Soft launch, Reddit posts |
| M2 | 350 | 53 | $239 | $0 | +$374 | First YouTube mention |
| M3 | 600 | 90 | $405 | $0 | +$779 | SEO begins ranking |
| M4 | 900 | 135 | $608 | $0 | +$1,387 | Q1 tax deadline surge |
| M6 | 1,500 | 225 | $1,013 | $0 | +$2,400 | Organic traction |
| M9 | 3,500 | 525 | $2,363 | $25 | +$4,738 | First paid newsletter mention |
| M12 | 7,000 | 1,050 | $4,725 | $45 | +$9,418 cumulative | Established SEO presence |
| M18 | 15,000 | 2,250 | $10,125 | $45 | **$10K+ MRR** | Tax season growth spike |
| M24 | 25,000 | 3,750 | $16,875 | $210 | Strong profitability | Expand to affiliate revenue |

**Positive cash flow from Month 1.**
**$10K MRR milestone: Month 18.**
**$100K ARR milestone: ~Month 15-16.**

The business is inherently lean — one developer can maintain it with near-zero infrastructure costs at MVP scale.
