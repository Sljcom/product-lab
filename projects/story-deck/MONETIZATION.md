# Monetization Plan: StoryDeck

## 1. Revenue Model

### Primary: Freemium Subscription
- **Free:** 3 stories, 5 pages max, 1 watermarked PDF export/month
- **Family Plan ($4.99/mo or $39.99/yr):** Unlimited stories, unlimited export, premium themes, family sharing

### Secondary (Year 2+):
- **Grandparent Gift Plan:** Pay $9.99 for a one-time story creation + beautiful PDF export — ideal gift product
- **School Classroom Packs:** $99/yr for 30 student accounts with teacher dashboard
- **Printed Storybook:** Partner with print-on-demand service (Printify, Lulu) to offer physical printed versions at $15-25; earn 20-30% margin

---

## 2. Cost Analysis

### Infrastructure Costs:

| Service | Free Tier | Cost at Scale |
|---------|-----------|---------------|
| Supabase | 500MB, 50K MAU | $25/mo Pro |
| Vercel | 100GB bandwidth | $20/mo Pro |
| jsPDF (client-side PDF) | Free library | $0 always |
| SVG illustration templates | One-time creation cost | $0 ongoing |

**Key insight:** PDF generation is client-side (jsPDF) — zero server cost. Story data is just JSON trees (tiny storage footprint). Infrastructure stays very cheap.

### Monthly Burn Rate:

| MAU | Supabase | Vercel | Stripe Fees | Total |
|-----|---------|--------|-------------|-------|
| 500 | $0 | $0 | $10 | $10 |
| 2,000 | $25 | $20 | $50 | $95 |
| 10,000 | $25 | $20 | $250 | $295 |

---

## 3. Revenue Projections

### Assumptions:
- Free-to-paid conversion: 12% (parenting apps have higher conversion — parents pay for kids)
- Monthly churn: 6% (lower than average — parents use it regularly with kids)
- Annual plan uptake: 45%

| MAU | Pro Users | MRR | ARR |
|-----|-----------|-----|-----|
| 500 | 60 | $299 | $3,588 |
| 2,000 | 240 | $1,198 | $14,376 |
| 10,000 | 1,200 | $5,988 | $71,856 |
| 50,000 | 6,000 | $29,940 | $359,280 |

---

## 4. Break-Even Analysis

- Infrastructure costs at 2,000 MAU: ~$95/mo
- Revenue needed: 19 Pro subscribers × $4.99
- At 2,000 MAU with 12% conversion = 240 Pro users = $1,198/mo MRR
- **Break-even: Month 1** once any meaningful user base is established

---

## 5. Growth Strategy

### Acquisition Channels:
- **Parenting Reddit:** r/Parenting (5M), r/homeschool (500K), r/daddit (1.5M), r/Mommit
- **Pinterest:** Family activity ideas — StoryDeck fits perfectly in "family activity" boards
- **Instagram/TikTok:** Parenting influencer micro-partnerships showing the "we made a book together!" moment
- **Teacher communities:** TeachersPayTeachers, educator Twitter — secondary but high-leverage

### Viral Mechanics:
- **"We made a book together" share moment** — when a family exports a PDF, they naturally share it with grandparents and friends
- **Grandparent sharing** — grandparents who receive a shared story link are high-conversion to paid (they want to create their own stories with grandkids)
- **Facebook/WhatsApp sharing** — parenting content spreads via private groups

### CAC & LTV:
- CAC: $0-5 (organic content, parenting communities)
- LTV (monthly, 6% churn): 1/0.06 = 16.7 months × $4.99 = **$83.33**
- LTV (annual, 25% annual churn): 4 years × $39.99 = **$159.96**
- LTV:CAC = **$83 : $0-5** = excellent

---

## 6. Competitive Pricing Research

| App | Monthly | Annual | Category |
|-----|---------|--------|----------|
| Epic! (kids reading) | $7.99 | $79.99 | Kids content |
| Khan Academy Kids | Free | Free | Education |
| Duolingo Kids | Freemium | $83.99 | Language |
| Book Creator | $4.99 | $47.88 | Classroom |
| **StoryDeck** | **$4.99** | **$39.99** | Family creativity |

StoryDeck is priced competitively with Book Creator (classroom tool) and below Epic! — well within what parents pay for quality kids apps.

---

## 7. Risk Factors

| Risk | Impact | Mitigation |
|------|--------|------------|
| COPPA compliance complexity | High | Parent-only accounts, children never create accounts |
| Story tree complexity hard to build | Medium | Start with linear stories + 1 branching point in MVP |
| PDF export quality issues | Medium | jsPDF is proven; use templates with fixed layouts |
| Whimsy or similar adds parent co-creation | Medium | Build community moat; focus on premium PDF output |
| Parents don't return after initial use | High | Weekly story continuation prompts, streak rewards |

---

## 8. Month-by-Month Projection

| Month | MAU | MRR | Costs | Net |
|-------|-----|-----|-------|-----|
| 1 | 100 | $60 | $0 | +$60 |
| 2 | 300 | $180 | $0 | +$180 |
| 3 | 600 | $359 | $0 | +$359 |
| 6 | 2,000 | $1,198 | $95 | +$1,103 |
| 12 | 8,000 | $4,790 | $250 | +$4,540 |
| 24 | 25,000 | $14,970 | $600 | +$14,370 |

**Profitability: Month 1** — near-zero infrastructure allows immediate profitability even with small user base.
