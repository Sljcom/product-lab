# Monetization Plan: CollectKit

## 1. Revenue Model

### Primary Revenue Stream: Pro Subscription
- **Free tier** — up to 200 items, public profile, community browsing, trade matching
- **Pro tier** — $5.99/month or $49.99/year ($4.17/mo billed annually)

### Pro Features That Drive Conversion:
- Unlimited item tracking (200 item cap on free creates upgrade pressure without frustrating casual users)
- Collection value history graphs (showing your collection's total value trend over time)
- CSV/PDF export (collector needs: insurance, estate planning, selling)
- Bulk import from CSV or Discogs wantlist sync
- Priority trade listing (shown first to potential trade partners)
- Advanced filters (by condition, era, acquisition date, value range)

### Secondary Revenue Stream (Post-Launch, Year 2):
- **Featured Collections** — collectors pay to feature their collection in homepage/explore feed ($9.99/mo)
- **Affiliate commissions** — when users discover an item is worth more and sell on eBay/Discogs, earn 2-3% affiliate commission on linked sales
- **Collector Guides** — one-time purchase guides for specific categories (grading guides, investment guides, category-specific pricing history at $4.99-9.99 each)

### What's Free vs. Paid:
| Feature | Free | Pro |
|---------|------|-----|
| Item limit | 200 | Unlimited |
| Collection profile (public) | Yes | Yes |
| Community browsing | Yes | Yes |
| Trade matching | Yes | Yes (priority shown first) |
| Basic stats (total items, categories) | Yes | Yes |
| Value history charts | No | Yes |
| CSV/PDF export | No | Yes |
| Bulk import | No | Yes |
| Discogs sync | No | Yes |
| Advanced filters | No | Yes |

---

## 2. Cost Analysis

### Infrastructure Costs (Monthly)

| Service | Free Tier Limit | Cost When Exceeded |
|---------|-----------------|-------------------|
| Supabase | 500MB DB, 1GB storage, 50K MAU | $25/mo (Pro plan) |
| Vercel | 100GB bandwidth, 100K deploys | $20/mo (Pro plan) |
| Stripe | No monthly fee | 2.9% + $0.30 per transaction |

### Monthly Burn Rate by User Scale:

| Users (MAU) | DB Storage | Bandwidth | Supabase | Vercel | Stripe Fees | Total/mo |
|-------------|------------|-----------|----------|--------|-------------|----------|
| 100 | ~50MB | ~5GB | $0 (free) | $0 (free) | ~$15 | ~$15 |
| 1,000 | ~500MB | ~50GB | $0–$25 | $0–$20 | ~$150 | ~$45–$195 |
| 10,000 | ~5GB | ~500GB | $25 | $20 | ~$1,500 | ~$1,545 |
| 100,000 | ~50GB | ~5TB | $599 (Team) | $400+ | ~$15,000 | ~$16,000 |

**Key assumption:** Image storage is the main cost driver. Users upload photos of their items. At 3 photos/item average, 200 items/user on free tier = 600 photos = ~120MB/user. Needs aggressive compression (convert to WebP, limit to 1MB/photo).

### One-Time Development Costs:
- $0 — built with free-tier tools, no external API costs
- Domain name: ~$12/year (Cloudflare)

---

## 3. Revenue Projections

### Assumptions:
- Free-to-Pro conversion rate: 8% (industry benchmark for niche community apps is 5-12%; collector niche = high engagement = higher conversion)
- Annual plan uptake: 40% of Pro subscribers (reduces churn, improves LTV)
- Monthly plan ARPU: $5.99
- Annual plan ARPU: $49.99/12 = $4.17/mo equivalent, but paid upfront
- Churn (monthly plan): 7%/month
- Churn (annual plan): 30%/year

### Monthly Revenue at Scale:

| MAU | Free Users | Pro (Monthly) | Pro (Annual/mo equiv) | MRR | ARR |
|-----|------------|---------------|----------------------|-----|-----|
| 1,000 | 920 | 48 × $5.99 = $287 | 32 × $4.17 = $133 | $420 | $5,040 |
| 5,000 | 4,600 | 240 × $5.99 = $1,438 | 160 × $4.17 = $667 | $2,105 | $25,260 |
| 10,000 | 9,200 | 480 × $5.99 = $2,875 | 320 × $4.17 = $1,334 | $4,209 | $50,508 |
| 50,000 | 46,000 | 2,400 × $5.99 = $14,376 | 1,600 × $4.17 = $6,672 | $21,048 | $252,576 |

---

## 4. Break-Even Analysis

Monthly costs at different user levels:
- 1,000 MAU: ~$195/mo in infrastructure + Stripe fees
- Break-even at 1,000 MAU: Need ~33 Pro subscribers at $5.99/mo → 80 Pro subscribers expected (8% of 1,000) → **profitable from Month 2 if 500+ active users**

**Break-even user count:** ~400 MAU (assuming 8% conversion, $195 infrastructure cost)
- 32 Pro users × $5.99 = $191.68/mo — covers basic infrastructure
- Realistic to hit 400 MAU within 2-3 months via community seeding

---

## 5. Growth Strategy

### User Acquisition (Organic-First)

**Phase 1 (Month 1-2): Seed the community**
- Post in: r/vinyl (1.5M), r/tradingcards (280K), r/comicbookcollecting (200K), r/Sneakers (2.3M), r/VintageVinyl, r/PokemonTCG (700K), r/baseballcards (300K)
- Show real product, not spam — "I built this because I was frustrated with existing tools" post works on Reddit
- Partner with 3-5 micro-influencers (YouTube collectors with 10K-50K subs) for honest reviews in exchange for lifetime Pro access

**Phase 2 (Month 3-6): Viral mechanics**
- Public collection profiles are shareable links — collectors naturally share their "shelf" on social media
- "My collection is worth $X" milestones generate social sharing moments
- Trade match notifications create engagement loops

**Phase 3 (Month 6+): SEO**
- Every public collection page is indexed — "John's Pokemon card collection" type searches drive organic traffic
- Category guides and "how to value X collection" content draws search traffic

### CAC and LTV:

- **CAC (organic):** $0-5 (Reddit posts, word of mouth, no paid ads in Year 1)
- **LTV (monthly Pro, 7% churn):** Average lifespan = 1/0.07 = ~14.3 months. LTV = 14.3 × $5.99 = **$85.64**
- **LTV (annual Pro, 30% annual churn):** Average lifespan = 1/0.30 = 3.3 years. LTV = 3.3 × $49.99 = **$164.97**
- **LTV:CAC ratio:** $85+ : $0-5 = **exceptional** (target is 3:1, we're at 17:1+)

---

## 6. Competitive Pricing Research

| Competitor | Free Tier | Paid Tier | Key Limitation |
|-----------|-----------|-----------|----------------|
| CollX | Very limited | $10/mo or $100/yr | Sports cards only |
| Collectr | Basic | ~$7-10/mo | TCG only |
| Discogs | Yes | 8% seller fee | Vinyl only, no tracking |
| iCollect Everything | No | $4.99 one-time | Abandonware |

**CollectKit pricing position:**
- Positioned at $5.99/mo — below CollX ($10/mo), above "free hobby tool"
- Annual plan at $49.99 ($4.17/mo) — aggressive annual discount drives LTV
- We are the CHEAPEST paid multi-category collector platform by a significant margin
- Free tier is genuinely useful (200 items covers most casual collectors fully)

---

## 7. Risk Factors

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| CollX or Discogs copies cross-category features | Medium | High | Speed to market + community moat |
| Free tier is too generous (no upgrade pressure) | Medium | Medium | 200 item cap is real constraint for serious collectors |
| Image storage costs spiral | Medium | Medium | WebP compression + 1MB/photo limit enforced at upload |
| Community doesn't reach critical mass | Medium | High | Seed manually with 100 real collectors in Month 1 |
| Low willingness to pay in hobbyist market | Low | High | $5.99 is below "beer money" threshold; test pricing in Year 1 |
| Category coverage — can't build databases for all categories instantly | High | Medium | Launch with top 5 categories (cards, vinyl, toys, comics, sneakers) |

---

## 8. Month-by-Month Projection (Launch to Profitability)

| Month | MAU | MRR | Costs | Net |
|-------|-----|-----|-------|-----|
| 1 | 200 | $96 | $50 | +$46 |
| 2 | 500 | $240 | $100 | +$140 |
| 3 | 1,000 | $420 | $195 | +$225 |
| 4 | 2,000 | $840 | $250 | +$590 |
| 6 | 5,000 | $2,105 | $400 | +$1,705 |
| 9 | 10,000 | $4,209 | $600 | +$3,609 |
| 12 | 20,000 | $8,418 | $1,200 | +$7,218 |
| 18 | 40,000 | $16,836 | $3,000 | +$13,836 |
| 24 | 60,000 | $25,254 | $6,000 | +$19,254 |

**Break-even: Month 1** (modest costs on free tier, even small user base covers it)
**$1,000 MRR: Month 5** (≈2,500 MAU)
**$10K MRR: Month 12** (≈25,000 MAU)

**Key assumptions:**
- Viral coefficient from shareable collection profiles: 1.2 (each user shares, brings 1.2 new users)
- Collector communities are well-established — seeding is efficient
- No paid ads in Year 1 — all organic growth
