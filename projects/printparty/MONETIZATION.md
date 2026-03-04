# PrintParty — Monetization Plan

## 1. Revenue Model

### Primary Revenue Streams

**A. Premium Template Packs (one-time purchase)**
- Curated, hand-crafted themed packs: unicorn, Minecraft, dinosaur, sports, seasonal
- Price: $2.99 per pack (includes bingo card, word search, coloring page, invitation template)
- No account required to purchase — enter email, download, done
- Higher-quality than the auto-generated free versions (hand-illustrated elements, premium typography)

**B. Educator Subscription — "Teacher Pro" ($4.99/month or $39.99/year)**
- Unlimited premium pack downloads
- Classroom license (print up to 30 copies per template without extra fees)
- Custom word lists saved across sessions
- Remove PrintParty watermark from prints
- Priority email support
- Annual billing saves 33% vs monthly → target 60%+ annual conversion

**C. Event Pro Subscription ($9.99/month) — later feature**
- White-label output (remove all PrintParty branding)
- Bulk print optimization (party packs for 20+ kids)
- Custom logo on invitations
- Targeted at professional party planners, bachelorette organizers, corporate event teams

### Secondary Revenue Streams

**D. Affiliate / Sponsor Partnerships**
- Party supply companies (Oriental Trading, Party City) — "Get supplies for this theme" affiliate links
- Commission: 5-8% per order
- Estimated: $500-2,000/month at 50K monthly visitors

**E. Printable Marketplace (Year 2)**
- Allow community contributors to sell their custom packs (80/20 split — creator/PrintParty)
- Self-sustaining content flywheel after launch

---

## 2. What's Free vs. Paid

| Feature | Free | Teacher Pro | Event Pro |
|---------|------|-------------|-----------|
| Auto-generated bingo cards | 5/month | Unlimited | Unlimited |
| Auto-generated word searches | 5/month | Unlimited | Unlimited |
| Custom themes | Yes | Yes | Yes |
| Premium illustrated packs | No | Yes (all packs) | Yes (all packs) |
| Print with watermark | Yes | No watermark | No watermark |
| Save word lists | No | Yes | Yes |
| Classroom license (30 copies) | No | Yes | Yes |
| Custom logo on prints | No | No | Yes |
| White-label output | No | No | Yes |

---

## 3. Cost Analysis

### Infrastructure Costs

| Service | Cost | Notes |
|---------|------|-------|
| Vercel (hosting) | $0/month | Free tier; $20/mo at scale |
| Supabase (database) | $0/month | Free tier: 500MB DB, 50K MAU |
| Stripe | 2.9% + 30c/transaction | No monthly fee |
| Domain | ~$12/year | printparty.app |

**Total infrastructure at launch: ~$1/month (domain amortized)**

### Scaling Costs

| Monthly Users | Supabase | Vercel | Total/month |
|--------------|----------|--------|-------------|
| 1,000 users | $0 | $0 | ~$0 |
| 10,000 users | $0 | $20 | ~$20 |
| 50,000 users | $25 | $20 | ~$45 |
| 100,000 users | $25 | $20 | ~$45 |

---

## 4. Revenue Projections

### Assumptions
- Free-to-paid conversion rate: 3%
- Teacher Pro ARPU: $4.20/month (blended monthly/annual)
- Premium Pack ARPU: $3.50 per buyer
- Monthly churn: 8%

| Users (MAU) | Subscribers | Pack Buyers | Subscription MRR | Pack Revenue | Total MRR |
|-------------|-------------|-------------|-----------------|--------------|-----------|
| 1,000 | 30 | 20 | $126 | $70 | $196 |
| 5,000 | 150 | 75 | $630 | $263 | $893 |
| 10,000 | 300 | 150 | $1,260 | $525 | $1,785 |
| 50,000 | 1,500 | 500 | $6,300 | $1,750 | $8,050 |
| 100,000 | 3,000 | 800 | $12,600 | $2,800 | $15,400 |

---

## 5. Break-Even Analysis

- Monthly costs at 100K users: ~$545 (infra + Stripe fees)
- Break-even: ~250 paying subscribers (~$1,050 MRR)
- Users needed: ~8,300 MAU (250 / 3%)
- Timeline: 3-4 months post-launch given SEO search volume

---

## 6. Growth Strategy

### Primary: SEO (Organic)
- 200,000+ monthly searches in the printable category
- Target long-tail keywords: "unicorn birthday bingo card free," "dinosaur party word search printable"
- Each template type + theme combination = separate landing page (massive SEO surface)
- CAC: ~$0 (SEO), LTV: ~$50 (Teacher Pro x 10 months)
- LTV:CAC: effectively infinite at SEO scale

### Secondary: Pinterest & TikTok
- Party planning is Pinterest's #1 category
- PrintParty outputs are naturally shareable/pinneable
- Cost: creator time only

### Tertiary: Teacher Communities
- r/Teachers, Facebook teacher groups, TpT forums
- Beta teacher program: free Teacher Pro for 3 months in exchange for feedback and word-of-mouth

---

## 7. Competitive Pricing Research

| Competitor | Model | Price |
|-----------|-------|-------|
| BingoBaker | Freemium | $3/month |
| WordMint | Freemium | $4.99/month |
| Teachers Pay Teachers | Per template | $2-15 each |
| Canva Pro | Subscription | $14.99/month |

PrintParty is priced on par with WordMint (proven acceptable), significantly below Canva, and competitive with per-template TpT costs for heavy users.

---

## 8. Risk Factors

- Canva expands aggressively into party templates with AI generation
- BingoBaker/WordMint upgrades UI, reducing design advantage
- Teacher seasonality: peak August-September, slow June-July (20-30% MRR dip in summer)
- Google AI Overviews reducing search traffic to generator tools
- Mitigation: invest in SEO early, build community features for switching costs, diversify to Pinterest/social

---

## 9. Path to Profitability (Month-by-Month)

| Month | MAU | Paying Users | MRR | Net |
|-------|-----|-------------|-----|-----|
| 1 | 500 | 10 | $42 | +$40 |
| 2 | 1,000 | 25 | $105 | +$95 |
| 3 | 2,500 | 65 | $273 | +$263 |
| 4 | 5,000 | 140 | $588 | +$568 |
| 6 | 12,000 | 340 | $1,428 | +$1,408 |
| 12 | 35,000 | 1,000 | $4,200 | +$4,155 |
| 18 | 80,000 | 2,400 | $10,080 | +$10,035 |
| 24 | 150,000 | 4,500 | $18,900 | +$18,835 |

**Break-even: Month 2.** Near-zero infrastructure costs make this one of the fastest break-even products in the pipeline.
