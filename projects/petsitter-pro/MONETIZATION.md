# Monetization Plan: PetSitter Pro

## 1. Revenue Model

### Primary: Subscription
- **Free:** Up to 5 clients, calendar, manual payment recording, basic invoices
- **Pro ($12/mo or $99/yr — $8.25/mo):** Unlimited clients, photo report cards, Stripe payment processing, invoice email delivery, client self-booking link, automated reminders

### Secondary (post-MVP)
- **Payment processing margin:** 0.5% of payments processed through PetSitter Pro (charged to sitter, in addition to Stripe's 2.9% + $0.30). At $3,000/mo volume per sitter, this adds ~$15/mo/sitter additional revenue.
- **Branded client portal upgrade ($5/mo addon):** Custom domain for client portal (e.g., paws.acmepetsitting.com)

---

## 2. Cost Analysis

| Service | Free Tier | At 1K users | At 10K users |
|---------|-----------|-------------|-------------|
| Supabase (DB + Auth + Storage) | Free | $25/mo | $100/mo |
| Vercel (hosting) | Free | Free | $20/mo |
| Resend (email) | Free | Free | $20/mo |
| Stripe (payments) | Per transaction only | $0 platform cost | $0 platform cost |
| **Total** | **$0** | **~$25/mo** | **~$140/mo** |

---

## 3. Revenue Projections

**Assumptions:**
- Free-to-paid conversion: 20% (pet care professionals are practical buyers — if the tool saves them time, they pay)
- Average ARPU: ~$10.50/mo (mix of monthly $12 and annual $99/yr=$8.25/mo)
- Monthly churn: 4% (lower than consumer apps — business tools are stickier)

| Month | MAU | Paid | MRR | Costs | Net |
|-------|-----|------|-----|-------|-----|
| M1 | 150 | 30 | $315 | $0 | +$315 |
| M3 | 400 | 80 | $840 | $0 | +$840 |
| M6 | 900 | 180 | $1,890 | $0 | +$1,890 |
| M9 | 2,000 | 400 | $4,200 | $25 | +$4,175 |
| M12 | 4,000 | 800 | $8,400 | $25 | +$8,375 |
| M18 | 8,000 | 1,600 | $16,800 | $25 | +$16,775 |
| M24 | 15,000 | 3,000 | $31,500 | $140 | +$31,360 |

---

## 4. Break-Even Analysis

**Break-even from Day 1** — infrastructure is free under Supabase free tier until ~2K users.

At Supabase Pro ($25/mo): Need only 3 paid users to cover costs. Expected 100+ paid users when hitting 2K MAU.

---

## 5. Growth Strategy

### Primary Channels
1. **Pet sitter Facebook groups** — Large, active communities (50K-100K members each) where sitters share tools. Post genuine content about running a solo pet sitting business.
2. **r/petbusiness subreddit** — Software recommendations are common; authentic posts work
3. **Google SEO** — "pet sitting software cheap", "dog walker scheduling app free", "pet sitter invoicing app"
4. **YouTube** — "How to manage your pet sitting business" content marketing

### CAC Estimate
- Organic: ~$3-8 per user (low time investment, high community reach)
- Target: Blended CAC under $10

### LTV
- Average paid subscription: 24 months (business tools are sticky; sitters keep using if clients grow)
- LTV: 24 months × $10.50 ARPU = **$252**
- LTV:CAC ratio: **25:1** (excellent)

---

## 6. Competitive Pricing

| Tool | Price | What Solo Sitters Get |
|------|-------|----------------------|
| Time To Pet | $35-45/mo | Great features, team-focused, "most expensive" per reviews |
| Pet Sitter Plus | $28/mo | Full-featured, dated UI |
| Scritches | Free-$15/mo | Basic, limited features |
| **PetSitter Pro** | **$12/mo ($99/yr)** | **Mobile-first, photo reports, invoicing, payments** |

**40-75% cheaper than direct competitors for the same solo-sitter core feature set.**

---

## 7. Risk Factors

- **Market saturation:** 26+ tools exist — must execute better on UX and marketing, not just features
- **Time To Pet could lower prices** — they have resources but haven't done so. Their business model relies on $35-45/mo for team features.
- **Low switching cost:** If a sitter is on Time To Pet, we need to offer a compelling migration story (import contacts, trial period)
- **Niche market:** 60-80K solo sitters in US limits absolute ceiling vs. GigLedger's 76M gig workers

---

## 8. Month-by-Month Projection

| Month | MAU | Paid | MRR | Cumulative Revenue | Notes |
|-------|-----|------|-----|-------------------|-------|
| M1 | 150 | 30 | $315 | $315 | Facebook group posts |
| M3 | 400 | 80 | $840 | $1,995 | First SEO traffic |
| M6 | 900 | 180 | $1,890 | $6,615 | Annual plan renewals starting |
| M9 | 2,000 | 400 | $4,200 | $17,415 | Referral word-of-mouth |
| M12 | 4,000 | 800 | $8,400 | $38,415 | $100K ARR milestone ~M14 |
| M18 | 8,000 | 1,600 | $16,800 | $97,215 | Processing margin adds ~$3K/mo |
| M24 | 15,000 | 3,000 | $31,500 | $228,615 | Strong profitability |

**Profitable from Month 1. $100K ARR milestone at approximately Month 14.**
