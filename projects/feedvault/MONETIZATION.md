# Monetization Plan: FeedVault

> Privacy-first personal content hub: RSS + bookmarks + read later

**Date:** 2026-02-18

---

## 1. Revenue Model

### Primary Revenue: Freemium SaaS Subscription

| Tier | Price | Features |
|------|-------|----------|
| **Free** | $0/mo | 50 RSS feeds, 500 bookmarks, read-later queue, 3 collections, basic search, OPML import/export, Pocket import |
| **Plus** | $3/mo ($30/yr) | Unlimited feeds & bookmarks, unlimited collections, full-text search, tags, highlights & annotations, offline reading, newsletter-to-feed, API access |
| **Pro** | $5/mo ($48/yr) | Everything in Plus + custom domains, priority support, advanced filters & rules, reading stats, data export (JSON/CSV), team sharing (up to 3) |

### Secondary Revenue: None planned

No ads, no data selling, no sponsored content. **Privacy is the product.** The business model is simple: users pay for the service. This is the differentiator.

---

## 2. Cost Analysis

### Infrastructure Costs (Monthly)

| Service | Free Tier Limit | Cost at Scale |
|---------|----------------|--------------|
| **Supabase** (database + auth) | 500MB DB, 50K MAU | $25/mo at 10K users, $75/mo at 50K |
| **Vercel** (hosting + edge functions) | 100GB bandwidth | $20/mo Pro, ~$50/mo at 50K users |
| **RSS Feed Fetching** (background jobs) | N/A | $5-15/mo (Vercel cron or Railway worker) |
| **Full-text Storage** | Included in Supabase | ~$10/mo per 10GB additional |
| **Domain** | N/A | $12/year |
| **Email** (transactional) | Resend free tier (100/day) | $20/mo at 10K users |

### Estimated Monthly Burn Rate

| Users | Infrastructure | Total Monthly Cost |
|-------|---------------|-------------------|
| 100 | Free tiers | ~$1/mo (domain only) |
| 1,000 | Supabase Starter + Vercel Pro | ~$45/mo |
| 10,000 | Supabase Pro + Vercel Pro + worker | ~$120/mo |
| 50,000 | Supabase Pro + additional storage + scaled workers | ~$350/mo |
| 100,000 | Dedicated infrastructure scaling | ~$800/mo |

Text-heavy applications are extremely cheap to host. Article content is small (average article: 5-15KB stripped HTML). RSS feeds are cached and shared across users following the same feeds.

---

## 3. Revenue Projections

### Assumptions
- **Free-to-paid conversion rate:** 5-8% (industry benchmark for freemium SaaS with developer/tech audience)
- **Average Revenue Per Paying User (ARPU):** $3.50/mo (weighted: 70% Plus at $3, 30% Pro at $5)
- **Monthly churn:** 3-5% (read-later tools have high stickiness once content is saved)
- **Annual plan discount:** ~17% → higher LTV for annual subscribers

### Revenue by User Count

| Total Users | Paying Users (6%) | MRR | ARR |
|-------------|-------------------|-----|-----|
| 1,000 | 60 | $210 | $2,520 |
| 5,000 | 300 | $1,050 | $12,600 |
| 10,000 | 600 | $2,100 | $25,200 |
| 25,000 | 1,500 | $5,250 | $63,000 |
| 50,000 | 3,000 | $10,500 | $126,000 |
| 100,000 | 6,000 | $21,000 | $252,000 |

---

## 4. Break-Even Analysis

| Metric | Value |
|--------|-------|
| **Fixed costs at launch** | ~$1/mo (free tiers) |
| **Break-even point** | Essentially instant — costs are near-zero until meaningful scale |
| **Cost-positive at** | ~1,000 total users (60 paying × $3.50 = $210 vs ~$45 infra) |
| **Meaningful profit at** | 10,000 total users ($2,100 MRR vs ~$120 infra = ~$2,000/mo profit) |
| **Sustainable indie business at** | 25,000 total users ($5,250 MRR = $63K ARR) |

The economics are excellent because:
1. Text content storage is cheap (KB per article, not MB)
2. RSS feed fetching is cacheable (same feed serves multiple users)
3. No AI/ML costs (no LLM API calls in core product)
4. No content licensing costs (users bring their own feeds)
5. Free-tier costs are minimal (Supabase + Vercel free tiers are generous)

---

## 5. Growth Strategy

### Phase 1: Launch (Months 1-3) — Organic + Community

| Channel | Strategy | Expected Impact |
|---------|----------|----------------|
| **Hacker News** | "Show HN: I built a privacy-first alternative to Pocket + Feedly" | 500-2,000 signups |
| **Product Hunt** | Launch with privacy angle, target "Golden Kitty" | 1,000-5,000 signups |
| **Reddit** | r/selfhosted (2M+), r/rss (50K+), r/privacytoolsIO (1.1M+), r/degoogle | 500-2,000 signups |
| **Pocket migration guides** | SEO-optimized "How to migrate from Pocket" content | Ongoing organic traffic |
| **Twitter/X** | Indie dev build-in-public, privacy tech community | 200-500 signups |

### Phase 2: Growth (Months 3-12) — SEO + Referrals

| Channel | Strategy | Expected Impact |
|---------|----------|----------------|
| **SEO content** | "Best Pocket alternatives 2026," "Privacy-first RSS readers," "Feedly alternatives without tracking" | Ongoing organic growth |
| **Referral program** | "Give 1 month free, get 1 month free" for Plus/Pro users | 10-20% growth boost |
| **Newsletter partnerships** | Cross-promote with privacy/tech newsletters | 100-500 signups per partnership |
| **Open source community** | Open-source the import tools, browser extension, API client | Developer goodwill + contributions |

### Phase 3: Scale (Months 12-24) — Partnerships + Expansion

| Channel | Strategy | Expected Impact |
|---------|----------|----------------|
| **Browser extension** | Chrome/Firefox extension for one-click save | Viral loop |
| **Mobile app** | React Native or Flutter app for reading on the go | Retention + mobile-first users |
| **Privacy-focused bundling** | Partner with VPN providers, privacy email services | Cross-selling opportunities |

### Customer Acquisition Metrics

| Metric | Estimate |
|--------|----------|
| **CAC (organic)** | ~$0-2 (community-driven, content marketing) |
| **CAC (paid, later)** | $5-15 (privacy-focused ad placements) |
| **LTV (Plus, 12mo avg retention)** | $36 |
| **LTV (Pro, 12mo avg retention)** | $60 |
| **LTV:CAC ratio** | 18:1 (organic) to 4:1 (paid) — excellent |

---

## 6. Competitive Pricing Research

| Competitor | Free Tier | Paid Tier | What You Get |
|-----------|-----------|-----------|-------------|
| **Feedly** | 100 feeds | $8-18/mo | RSS + AI curation + team features |
| **Inoreader** | 150 feeds | $7.50-10/mo | RSS + rules + newsletters |
| **Readwise Reader** | None (30-day trial) | $5.59-9.99/mo | RSS + read-later + highlights + PDFs |
| **Raindrop.io** | Basic features | $3.54/mo | Bookmarks + full-text search |
| **Instapaper** | Basic | $3/mo | Read-later + highlights |
| **Wallabag (hosted)** | None | €18/yr (~$1.50/mo) | Self-hosted read-later |
| **Linkwarden (hosted)** | None | $4/mo | Bookmarks + archiving |
| **FeedVault** | 50 feeds + 500 bookmarks | $3-5/mo | RSS + bookmarks + read-later + privacy |

### Pricing Rationale

FeedVault at $3/mo for Plus is positioned:
- **Below** Readwise ($10), Feedly ($8), Inoreader ($7.50)
- **At parity** with Raindrop ($3.54), Instapaper ($3)
- **Above** Wallabag hosted ($1.50/mo) — but with more features and better UX
- **Below** the psychological $5/mo threshold for most consumers

The $3/mo price point is aggressive but sustainable because infrastructure costs per user are extremely low (< $0.02/user/month at scale). This pricing makes FeedVault the obvious choice for anyone comparing all-in-one content hubs.

---

## 7. Risk Factors

| Risk | Severity | Mitigation |
|------|----------|-----------|
| **Readwise Reader drops price** | Medium | Our privacy-first positioning differentiates even at same price point |
| **Feedly adds privacy mode** | Low | Their business model depends on data — hard to genuinely pivot |
| **New VC-backed competitor** | Medium | Being profitable and lean means we don't need to outspend; we need to out-focus |
| **Self-hosting gets easier** | Low | Will always have a market for "I don't want to maintain a server" |
| **RSS adoption stalls** | Low | Even if growth slows, the 34% YoY increase created a larger permanent base |
| **User acquisition slower than projected** | Medium | Near-zero costs mean we can grow slowly without burning cash |
| **Technical: RSS feed fetching at scale** | Medium | Well-solved problem — use feed polling with smart scheduling, caching shared feeds |

---

## 8. Estimated Positive Return Timeline

| Month | Users (Total) | Paying Users | MRR | Infra Costs | Net Monthly |
|-------|--------------|-------------|-----|------------|-------------|
| **1** | 500 | 30 | $105 | $1 | +$104 |
| **3** | 2,000 | 120 | $420 | $25 | +$395 |
| **6** | 5,000 | 300 | $1,050 | $45 | +$1,005 |
| **9** | 10,000 | 600 | $2,100 | $80 | +$2,020 |
| **12** | 20,000 | 1,200 | $4,200 | $120 | +$4,080 |
| **18** | 40,000 | 2,400 | $8,400 | $250 | +$8,150 |
| **24** | 75,000 | 4,500 | $15,750 | $500 | +$15,250 |

### Cumulative Position

| Milestone | Timeline |
|-----------|----------|
| **Profitable** | Month 1 (near-zero startup costs) |
| **$1K MRR** | Month 6 |
| **$5K MRR** | Month 12 |
| **$50K ARR** | Month 12 |
| **$100K ARR** | Month 18 |
| **$150K ARR** | Month 24 |

### Startup Costs

| Item | Cost |
|------|------|
| Domain name | $12 |
| Design assets (if needed) | $0 (built in-house) |
| Infrastructure (Month 1) | $0 (free tiers) |
| **Total to launch** | **$12** |
