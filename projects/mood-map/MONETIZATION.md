# Monetization Plan: MoodMap

## 1. Revenue Model

### Primary: Freemium SaaS

**Free Tier (unlimited, forever):**
- Unlimited mood log entries (local storage — no cost to serve)
- Interactive mood map (last 90 days)
- Basic place labels: Home, Work, Other, Custom (3 total)
- Weekly mood summary card
- 3-month history insights
- Cookie consent compliant — no tracking

**Pro Tier ($3.99/month or $34.99/year):**
- Full history — all entries, all time, no limit
- Cloud sync — Supabase backend, multi-device access
- Advanced place detection — auto-name locations via reverse geocoding (Nominatim — free OSM API)
- Correlation charts — mood vs. location type, time of day, day of week
- CSV/JSON data export (GDPR-compliant)
- Unlimited custom place labels
- Weather-mood correlation (OpenWeatherMap free tier)
- Priority support

### Secondary Revenue (Post-MVP)
- **Therapist/coach portal** ($19.99/mo): Licensed therapists get a read-only view of a client's mood map with trend data — client explicitly shares. Monetizes the clinical use case.
- **Team wellbeing insights** (B2B, $99/mo per 10 users): Aggregate anonymized mood data for remote-first companies to understand how workspace affects team mood. Privacy-first: no individual data visible.

---

## 2. Cost Analysis

### Infrastructure Costs (Monthly)

| Service | Free Tier Limit | Cost at Scale |
|---------|----------------|---------------|
| Supabase | 500MB DB, 5GB storage, 50K MAU | $25/mo (Pro tier for 100K MAU) |
| Vercel | 100GB bandwidth | $20/mo (Pro) at scale |
| Nominatim (OSM geocoding) | Free, unlimited for reasonable use | $0 |
| OpenWeatherMap | 60 calls/min, 1M/mo free | $40/mo (for 10K+ daily users) |
| Stripe fees | 2.9% + $0.30 per transaction | Variable |

### Monthly Burn Rate by Scale

| Users | Infrastructure | Stripe Fees | Total Monthly Cost |
|-------|----------------|-------------|-------------------|
| 100 | $0 (free tiers) | ~$5 | $5 |
| 1,000 | $0 (free tiers) | ~$40 | $40 |
| 10,000 | $45 | ~$200 | $245 |
| 100,000 | $150 | ~$1,500 | $1,650 |

Free tier infrastructure covers the first 1,000 users at zero marginal cost. This is excellent unit economics.

---

## 3. Revenue Projections

### Assumptions
- **Free → Pro conversion rate:** 8% (wellness app benchmark; Daylio reports ~10%)
- **Average ARPU (blended monthly/annual):** $3.20/mo (mix of monthly $3.99 and annual $34.99/12 = $2.92)
- **Monthly churn rate:** 5% (health app benchmark)
- **Growth:** Organic via social sharing of mood map screenshots + App Store/Product Hunt launch

### Projections

| Users | Pro Users (8%) | MRR | Annual Revenue |
|-------|---------------|-----|----------------|
| 1,000 | 80 | $256 | $3,072 |
| 5,000 | 400 | $1,280 | $15,360 |
| 10,000 | 800 | $2,560 | $30,720 |
| 50,000 | 4,000 | $12,800 | $153,600 |
| 100,000 | 8,000 | $25,600 | $307,200 |

---

## 4. Break-Even Analysis

### Monthly costs at various scales:
- At 1,000 users: $40/mo costs → **break-even at 13 Pro users** (we have 80) → **profitable immediately**
- At 10,000 users: $245/mo costs → **break-even at 77 Pro users** (we have 800) → **+$2,315 MRR profit**
- At 100,000 users: $1,650/mo costs → **break-even at 516 Pro users** (we have 8,000) → **+$23,950 MRR profit**

**Break-even is reached well before 500 users.** The economics are exceptional because:
- Free tier costs us nothing (localStorage is on the user's device)
- Infrastructure scales slowly vs. user count
- No per-user AI API costs

---

## 5. Growth Strategy

### Acquisition Channels

**Organic / Viral (Month 1-6):**
- **Shareable mood map screenshots** — MoodMap generates beautiful shareable images showing your mood geography. Instagram/TikTok content: "My mood map after 3 months" is inherently viral. Design the share card to be beautiful and conversation-starting.
- **Product Hunt launch** — Wellness apps consistently do well on PH. Target top-5 Product of the Day.
- **Daylio community** — r/Daylio (47K members) regularly posts requesting geo features. A post showing MoodMap solving that exact request = organic growth from an engaged audience.
- **Therapist communities** — r/therapists, r/psychology, NOCD users. Position as a between-session homework tool.

**Content / SEO (Month 3-12):**
- Blog posts: "How your environment affects your mood" / "The psychology of place and wellbeing"
- Target keywords: "geo mood tracker", "location mood journal", "where do I feel best app"
- YouTube/TikTok demo of the mood map reveal moment (the "aha" visualization)

### CAC / LTV Analysis
- **Estimated CAC (organic):** $0-3 (content + viral sharing)
- **Estimated CAC (paid, future):** $8-12 (mental wellness app benchmark)
- **LTV calculation:** $3.20 ARPU × (1/5% monthly churn) = $3.20 × 20 = **$64 LTV**
- **LTV:CAC ratio (organic):** ~32:1 — exceptional
- **LTV:CAC ratio (paid):** ~6:1 — good

---

## 6. Competitive Pricing Research

| App | Price | Notes |
|-----|-------|-------|
| Daylio | $3.99/mo / $24.99/yr | Market leader benchmark |
| Bearable | $8.99/mo | More clinical, higher price |
| Reflectly | $9.99/mo | AI features justify premium |
| Finch | $7.99/mo | Gamified, Gen Z target |
| Moodfit | $12.99/mo | CBT tools |

**Our positioning:** Match Daylio at $3.99/mo — identical to the market standard. Annual discount at $34.99 drives upfront commitment and reduces churn. Undercut Bearable/Reflectly/Finch while matching the dominant player.

---

## 7. Risk Factors

1. **Location privacy backlash:** Users may distrust any GPS tracking. Mitigation: Local-first by default; cloud opt-in; explicit consent flows; "GPS never leaves your device" as first-screen messaging.
2. **Low daily habit formation:** Mood logging apps have high early churn. Mitigation: Weekly summary push notification; the map visualization creates curiosity that drives return visits; no nagging/guilt patterns.
3. **App Store gatekeeper:** Apple requires location permission approval. Mitigation: Web-first (browser Geolocation API, no App Store needed); PWA for home screen installation.
4. **Daylio adds geo feature:** Could be copied. Mitigation: Focus on design quality, privacy-first positioning, and deeper geo insights (correlation charts, place naming) that take time to build.
5. **Monetization resistance:** Wellness app users expect free. Mitigation: Free tier is genuinely valuable (unlimited entries, 90-day map); Pro pricing matches Daylio's proven price point.

---

## 8. Month-by-Month Revenue Timeline

| Month | Users | Pro Users | MRR | Costs | Net |
|-------|-------|-----------|-----|-------|-----|
| 1 (Launch) | 500 | 40 | $128 | $0 | +$128 |
| 2 | 1,200 | 96 | $307 | $0 | +$307 |
| 3 | 2,500 | 200 | $640 | $0 | +$640 |
| 4 | 4,000 | 320 | $1,024 | $0 | +$1,024 |
| 6 | 8,000 | 640 | $2,048 | $0 | +$2,048 |
| 9 | 18,000 | 1,440 | $4,608 | $45 | +$4,563 |
| 12 | 35,000 | 2,800 | $8,960 | $45 | +$8,915 |
| 18 | 70,000 | 5,600 | $17,920 | $150 | +$17,770 |
| 24 | 120,000 | 9,600 | $30,720 | $150 | +$30,570 |

**Profitable from Month 1.** The free-tier infra costs nothing until 10K+ users. Mood map virality is the primary growth driver targeting 35K users by Month 12.
