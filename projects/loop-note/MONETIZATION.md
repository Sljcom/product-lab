# Monetization Plan: LoopNote

## 1. Revenue Model

### Primary: Freemium Subscription
- **Free:** Unlimited voice entries, 30-day mood calendar, 5 entry exports
- **Pro ($3.99/mo or $29.99/yr):** Full visualizations, unlimited export, audio playback, themes, streaks

### Secondary (Year 2+):
- Corporate wellness team plans ($2/user/mo for teams of 10+)
- One-time "LoopNote Journal Book" — curated PDF of your year's entries ($9.99/year)

---

## 2. Cost Analysis

### Infrastructure Costs (Monthly):

| Service | Free Tier | Cost at Scale |
|---------|-----------|---------------|
| Supabase | 500MB, 50K MAU | $25/mo Pro at 50K+ |
| Vercel | 100GB bandwidth | $20/mo Pro |
| Web Speech API | Free (browser-native) | $0 always |
| Audio storage (Pro only) | Supabase Storage 1GB free | $0.021/GB beyond |

**Key cost insight:** Web Speech API processes voice locally in browser — zero server cost for transcription. Only text transcripts are stored, not audio (free tier). Audio stored only for Pro users. This keeps infrastructure costs minimal.

### Monthly Burn Rate:

| MAU | Supabase | Vercel | Total | MRR | Net |
|-----|---------|--------|-------|-----|-----|
| 100 | $0 | $0 | $0 | $40 | +$40 |
| 1,000 | $0-25 | $0 | $25 | $399 | +$374 |
| 5,000 | $25 | $20 | $45 | $2,000 | +$1,955 |
| 10,000 | $25 | $20 | $45 | $4,000 | +$3,955 |

---

## 3. Revenue Projections

### Assumptions:
- Free-to-Pro conversion: 10% (wellness users are highly engaged; $3.99 is impulse-buy territory)
- Monthly churn: 8%
- Annual plan uptake: 35%

| MAU | Pro Users | MRR | ARR |
|-----|-----------|-----|-----|
| 1,000 | 100 | $399 | $4,788 |
| 5,000 | 500 | $1,995 | $23,940 |
| 10,000 | 1,000 | $3,990 | $47,880 |
| 50,000 | 5,000 | $19,950 | $239,400 |

---

## 4. Break-Even Analysis

- Costs at 1,000 MAU: ~$25/mo
- Revenue at 1,000 MAU: ~$399/mo
- **Break-even: Month 1** if even 7 Pro users sign up
- Infrastructure stays cheap because Web Speech API is free and transcripts are tiny (KB per entry)

---

## 5. Growth Strategy

### Acquisition Channels:
- r/selfimprovement (1.8M members), r/productivity (2M), r/mentalhealth, r/journaling
- Product Hunt launch — voice journaling category, position as "free alternative to Day One"
- Twitter/X mental wellness community — #JournalingTok equivalents
- "Built this because I hated paying $60/yr for Reflectly" origin story resonates with HN/indie audiences

### Viral Mechanics:
- Mood report can be shared as a beautiful image: "My mood in February" infographic
- Weekly summary email with mood stats encourages return visits and social sharing

### CAC & LTV:
- CAC (organic): $0-3
- LTV (monthly, 8% churn): 1/0.08 = 12.5 months × $3.99 = **$49.88**
- LTV (annual): 1/0.40 annual churn = 2.5 years × $29.99 = **$74.98**
- LTV:CAC = **$50+ : $0-3** = excellent

---

## 6. Competitive Pricing Research

| App | Monthly | Annual | Notes |
|-----|---------|--------|-------|
| Day One | $2.99 | $34.99 | iOS/Mac only |
| Reflectly | N/A | $59.99 | Annual-only |
| Rosebud | $9.99 | N/A | AI-heavy |
| Talk Journal | $4.99 | N/A | Mobile-only |
| **LoopNote Pro** | **$3.99** | **$29.99** | Cheapest in market |

---

## 7. Risk Factors

| Risk | Impact | Mitigation |
|------|--------|------------|
| Web Speech API browser support inconsistency | Medium | Fallback to text input, show browser compatibility banner |
| Market crowded with AI journaling apps | Medium | Stay AI-free — "private, local, simple" is differentiation |
| Low conversion from free to paid | Medium | Test $1.99/mo price point, improve upgrade prompts |
| Users don't form journaling habit (churn) | High | Streak system, morning nudge reminders |

---

## 8. Month-by-Month Projection

| Month | MAU | MRR | Costs | Net |
|-------|-----|-----|-------|-----|
| 1 | 150 | $60 | $0 | +$60 |
| 2 | 400 | $160 | $0 | +$160 |
| 3 | 800 | $319 | $25 | +$294 |
| 6 | 3,000 | $1,197 | $45 | +$1,152 |
| 12 | 10,000 | $3,990 | $45 | +$3,945 |
| 24 | 30,000 | $11,970 | $200 | +$11,770 |

**Profitability: Month 1** — near-zero infrastructure costs make this cashflow positive immediately.
