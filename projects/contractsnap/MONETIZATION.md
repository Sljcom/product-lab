# Monetization Plan: ContractSnap

> Revenue plan, costs, projections, and break-even analysis

**Date:** 2026-02-17
**Phase:** 2 — Market Research & Validation

---

## 1. Revenue Model

### Primary Revenue: Freemium Subscriptions

| Tier | Monthly | Annual | Features |
|------|---------|--------|----------|
| **Free** | $0 | $0 | 3 contracts/month, all core templates (NDA, Service Agreement, Scope of Work, Freelance Contract), e-signature, PDF download, client management, "Made with ContractSnap" footer on contracts |
| **Pro** | $4.99 | $39.99/yr (save 33%) | Unlimited contracts, remove branding, contract analytics (views, signing time), client portal, priority support, early access to new templates |
| **Lifetime** | — | $39.99 one-time | All Pro features, forever. No recurring charges. |

### Secondary Revenue: Premium Template Packs (Future)

| Pack | Price | Contents |
|------|-------|----------|
| **Creative Pro Pack** | $9.99 one-time | Photography contract, design services agreement, content license, model release |
| **Consulting Pack** | $9.99 one-time | Consulting agreement, retainer agreement, advisory agreement |
| **Real Estate Pack** | $9.99 one-time | Rental agreement, property management, contractor agreement |
| **Event Pack** | $9.99 one-time | Event services contract, vendor agreement, sponsorship agreement |

### Future Revenue: Team Plans

| Plan | Price | Features |
|------|-------|----------|
| **Team** | $12.99/mo (up to 5 users) | Shared templates, shared client list, team contract dashboard, admin controls |

---

## 2. Cost Analysis

### Infrastructure Costs (Monthly)

| Service | Free Tier Limit | Cost at 100 Users | Cost at 1K Users | Cost at 10K Users | Cost at 100K Users |
|---------|----------------|-------------------|------------------|-------------------|---------------------|
| **Vercel** (hosting) | 100GB bandwidth | $0 | $0 | $20/mo | $20/mo |
| **Supabase** (database) | 500MB, 50K MAU | $0 | $0 | $25/mo | $25/mo + extra storage |
| **Domain** | — | $1.25/mo | $1.25/mo | $1.25/mo | $1.25/mo |
| **Resend** (email) | 3K emails/mo | $0 | $0 | $20/mo | $100/mo |
| **Sentry** (errors) | 5K events/mo | $0 | $0 | $0 | $26/mo |
| **Total Infrastructure** | — | **~$1.25/mo** | **~$1.25/mo** | **~$66/mo** | **~$172/mo** |

### Third-Party Service Costs

| Service | Cost | Notes |
|---------|------|-------|
| **E-signature** | $0 | Built-in canvas-based signature capture — no third-party service |
| **PDF generation** | $0 | @react-pdf/renderer (open source, server-side) |
| **Email sending** | $0-100/mo | Resend (3K free, then $20/mo for 50K) |
| **Analytics** | $0-9/mo | Plausible ($9/mo) or Umami (self-hosted free) |

### Monthly Burn Rate by Scale

| Scale | Infrastructure | Total Burn | Revenue Needed to Cover |
|-------|---------------|-----------|------------------------|
| 0-100 users | ~$1/mo | ~$1/mo | 1 Pro subscriber |
| 100-1K users | ~$1/mo | ~$10/mo (+ analytics) | 2 Pro subscribers |
| 1K-10K users | ~$66/mo | ~$75/mo | 15 Pro subscribers |
| 10K-100K users | ~$172/mo | ~$200/mo | 40 Pro subscribers |

---

## 3. Revenue Projections

### Assumptions

- **Free-to-paid conversion rate:** 8% (industry benchmark for freemium B2B tools is 5-10%)
- **Lifetime deal adoption:** 30% of paid users choose lifetime over monthly/annual
- **Monthly vs Annual:** 50% monthly, 20% annual among subscription users
- **Churn rate:** 5% monthly for monthly subscribers, 15% annually for annual (freelancers cancel when between clients)
- **Average Revenue Per Paid User (ARPU):** ~$4.50/mo blended (mix of monthly, annual, and lifetime amortized)

### Revenue at Scale

| Users | Free Users | Pro Monthly | Pro Annual | Lifetime | Monthly Revenue | Annual Revenue |
|-------|-----------|-------------|-----------|----------|----------------|----------------|
| **1,000** | 920 | 40 | 16 | 24 | ~$253 | ~$3,036 |
| **5,000** | 4,600 | 200 | 80 | 120 | ~$1,263 | ~$15,156 |
| **10,000** | 9,200 | 400 | 160 | 240 | ~$2,526 | ~$30,312 |
| **50,000** | 46,000 | 2,000 | 800 | 1,200 | ~$12,630 | ~$151,560 |

**Revenue math per tier:**
- Monthly Pro: users x $4.99/mo
- Annual Pro: users x ($39.99/12)/mo = $3.33/mo effective
- Lifetime: one-time $39.99 each (amortized over 24 months = $1.67/mo effective)

### Year-by-Year Projection

| Metric | Month 1 | Month 3 | Month 6 | Month 12 | Month 24 |
|--------|---------|---------|---------|----------|----------|
| **Total Users** | 200 | 800 | 2,500 | 8,000 | 25,000 |
| **Paid Users** | 16 | 64 | 200 | 640 | 2,000 |
| **Monthly Revenue** | $72 | $288 | $900 | $2,880 | $9,000 |
| **Monthly Costs** | $1 | $1 | $10 | $66 | $150 |
| **Net Monthly** | +$71 | +$287 | +$890 | +$2,814 | +$8,850 |
| **Cumulative Revenue** | $72 | $648 | $3,240 | $17,280 | $125,280 |

---

## 4. Break-Even Analysis

### Break-Even Point

| Scenario | Users Needed | Paid Users | Monthly Revenue | Monthly Cost | Timeline |
|----------|-------------|-----------|-----------------|-------------|----------|
| **Minimum viable** | 100 | 8 | $36 | $1 | Month 1 |
| **Cover all costs** | 500 | 40 | $180 | $10 | Month 2 |
| **Self-sustaining** | 2,000 | 160 | $720 | $50 | Month 5 |
| **Profitable at scale** | 10,000 | 800 | $3,600 | $75 | Month 10 |

**ContractSnap is profitable from Month 1** because infrastructure costs are nearly zero on free tiers. Even 1 paying user covers hosting costs.

### Initial Investment

| Item | Cost |
|------|------|
| Domain registration | ~$15 |
| Development time | $0 (built by us) |
| Design assets | $0 (created by us) |
| Launch marketing (Product Hunt, social) | $0 |
| **Total startup cost** | **~$15** |

**Maximum total investment through Year 1:** ~$150 (domain renewal + potential Supabase/Vercel upgrade if growth exceeds free tiers)

---

## 5. Growth Strategy

### User Acquisition Channels

| Channel | Strategy | Estimated CAC | Volume |
|---------|----------|---------------|--------|
| **InvoiceZen cross-promotion** | Banner/CTA in InvoiceZen dashboard, email to InvoiceZen users | $0 | High |
| **Product Hunt launch** | Featured launch, upvote campaign | $0 | Medium (500-2K signups) |
| **SEO** | "free freelance contract template", "freelancer NDA generator", "simple contract builder" | $0 (time investment) | High (long-term) |
| **Indie Hacker communities** | Indie Hackers, r/freelance, r/startups, Hacker News | $0 | Medium |
| **Content marketing** | Blog posts: "Why freelancers need contracts", "NDA template guide" | $0 | Medium (long-term) |
| **Viral loop** | Every contract sent includes "Made with ContractSnap" footer + signing page branding | $0 | High |
| **Freelancer newsletters** | Guest posts, sponsorships in freelance newsletters | $20-50 per newsletter | Low-Medium |

### Estimated Customer Acquisition Cost (CAC)

- **Blended CAC (all channels):** ~$0.50-1.00 per signup (mostly organic/free channels)
- **Paid CAC (newsletters only):** ~$2-5 per signup

### Lifetime Value (LTV)

- **Monthly subscriber (5% churn):** $4.99/mo x 20 months average lifespan = **$99.80 LTV**
- **Annual subscriber (15% annual churn):** $39.99/yr x 5.67 years average = **$226.74 LTV**
- **Lifetime deal:** **$39.99 LTV** (one-time, no recurring)
- **Blended LTV:** ~$80-100

### LTV:CAC Ratio

- Organic channels: LTV $80-100 / CAC $0.50 = **160:1 to 200:1** (exceptional)
- Paid channels: LTV $80-100 / CAC $3 = **27:1 to 33:1** (excellent)
- Benchmark: 3:1 is considered healthy for SaaS

---

## 6. Competitive Pricing Research

### How We Compare

| Tool | Monthly Price | What You Get | Our Advantage |
|------|--------------|-------------|---------------|
| **Free templates** (web) | $0 | Static PDF, no e-sign, no tracking | We add e-signature + tracking |
| **Etsy templates** | $10-30 one-time | Prettier static templates, no e-sign | We add e-signature + reuse + tracking |
| **ContractSnap Free** | $0 | 3 contracts/mo, e-sign, tracking, templates | Full product, just limited volume |
| **ContractSnap Pro** | $4.99/mo | Unlimited everything | 67-85% cheaper than alternatives |
| **Signaturely** | $10/mo | E-signature only (no template creation) | We create + sign contracts |
| **Bonsai** | $15-59/mo | All-in-one freelancer suite | 67% cheaper, focused on contracts only |
| **Dropbox Sign** | $20/mo | E-signature only | We create + sign contracts, cheaper |
| **DocuSign** | $25-65/mo | Enterprise e-signature | 80% cheaper, freelancer-focused |
| **PandaDoc** | $35-65/mo | Sales proposals + contracts | 86% cheaper, simpler |

### Pricing Strategy Rationale

$4.99/mo is positioned **below the "just charge it" threshold** for freelancers. Most freelancers earn $50-150/hour. $4.99 is the cost of one 3-minute task. The psychological barrier is near zero.

The **lifetime deal at $39.99** serves two purposes:
1. Attracts price-sensitive freelancers who hate subscriptions (subscription fatigue trend)
2. Generates upfront cash that funds early growth

---

## 7. Risk Factors

### Market Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| **Bonsai drops pricing** to compete | Medium | Medium | Our $4.99 is already extremely low — hard to undercut without being free. Our simplicity is the real differentiator, not just price. |
| **Free tools add e-signature** | Low | High | Unlikely — e-signature requires infrastructure. Our integrated experience (template + sign + track) is hard to replicate with a free plugin. |
| **Legal validity concerns** | Medium | High | Clear disclaimers ("not legal advice"). Educate users about ESIGN Act/UETA validity. Link to legal resources. Consider optional lawyer review upsell (future). |
| **Low freelancer awareness** | High | Medium | Many freelancers don't know they need contracts until they get burned. Content marketing + SEO targeting "freelancer non-payment" keywords. |

### Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| **E-signature legal compliance** | Low | High | Canvas-based signatures are valid under ESIGN Act and UETA in the US. Include IP logging, timestamp, and audit trail for legal weight. |
| **PDF generation quality** | Low | Low | @react-pdf/renderer is battle-tested. Same approach as InvoiceZen. |
| **Scale issues** | Low | Medium | Start on Supabase free tier. Upgrade path is clear and affordable. |

### Competition Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| **Big player enters "simple contracts" space** | Low | High | Speed to market advantage. Build community and brand before enterprise players notice the niche. |
| **InvoiceZen competitor clones the concept** | Medium | Medium | First-mover advantage in the "simple contract" space. Tight integration with InvoiceZen creates lock-in. |

---

## 8. Estimated Positive Return Timeline

| Month | Users | Paid | Revenue/mo | Costs/mo | Net/mo | Cumulative Net |
|-------|-------|------|-----------|---------|--------|----------------|
| **1** | 200 | 16 | $72 | $1 | +$71 | +$56 (after $15 domain) |
| **3** | 800 | 64 | $288 | $1 | +$287 | +$773 |
| **6** | 2,500 | 200 | $900 | $10 | +$890 | +$3,883 |
| **9** | 5,000 | 400 | $1,800 | $30 | +$1,770 | +$9,193 |
| **12** | 8,000 | 640 | $2,880 | $66 | +$2,814 | +$17,247 |
| **18** | 15,000 | 1,200 | $5,400 | $100 | +$5,300 | +$49,047 |
| **24** | 25,000 | 2,000 | $9,000 | $150 | +$8,850 | +$102,147 |

**Key milestones:**
- **Month 1:** Profitable from day 1 (free tier infrastructure)
- **Month 3:** $773 cumulative revenue covers all costs 50x over
- **Month 12:** $17K cumulative, self-sustaining growth
- **Month 24:** $102K cumulative, strong path to $100K+ ARR

**Initial investment fully recovered: Month 1** ($15 domain cost covered by first 3 paid users)
