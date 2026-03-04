# Monetization Plan: SoundShelf

## 1. Revenue Model

### Freemium Subscription

**Free Tier (always free):**
- Mix up to 4 sound layers simultaneously
- 1 saved shelf (named preset)
- Browse and play community shelves
- Core sound library: 12 sounds (rain, thunderstorm, coffee shop, fire, ocean, forest, white noise, pink noise, brown noise, keyboard typing, fan, train)
- No account required to use (anonymous guest mixing)

**Pro ($3.99/mo or $29/yr — save 40%):**
- Mix up to 6 sound layers
- Unlimited saved shelves
- Private shelves (not shared publicly)
- Extended sound library: 30+ sounds (binaural beats, 432Hz, city sounds, underwater, construction ASMR, gaming cafe, library, etc.)
- Focus timer (Pomodoro built-in, synced with your current shelf)
- Offline mode (PWA with cached audio files)
- Custom shelf cover images
- Ad-free (no promotional banners on free tier)
- Background playback on mobile

**Business ($8.99/mo):**
- All Pro features
- Team workspace: share shelves with teammates
- Custom-branded team shelf pages
- Analytics: see which shelves your team uses most
- Priority support

### One-Time Purchases (Year 2)
- Sound packs: "ASMR Study Pack", "Lo-fi Beats Pack", "Binaural Focus Pack" — $4.99 each
- Allows monetizing without pushing subscriptions

---

## 2. Cost Analysis

### Infrastructure

| Service | Free Tier | Paid | Notes |
|---------|-----------|------|-------|
| Vercel | 100GB/mo | $20/mo | Audio files served from Supabase Storage |
| Supabase | 1GB storage, 500MB DB | $25/mo | CC0 audio files (~50MB total at launch) |
| **Audio storage** | 1GB free | $0.021/GB | 30 sounds × ~1MB = ~30MB — well within free tier |
| **Total MVP** | **$0** | — | Fully on free tiers |
| **At 5K MAU** | — | **$0** | Still free tiers |
| **At 50K MAU** | — | **$45/mo** | Supabase Pro |
| **At 500K MAU** | — | **$200/mo** | Supabase Team + Vercel Pro |

**Key advantage:** Audio files are static and cached aggressively. Once a user loads sounds, they're cached locally (PWA). Bandwidth costs are extremely low — a user might download 10-15MB of audio once, then it's cached forever.

### Content Costs
- CC0/royalty-free audio sourcing: $0 (freesound.org, pixabay.com/music)
- Additional sounds: $20-100 one-time from premium CC0 libraries
- **Total content cost:** < $100 ever

---

## 3. Revenue Projections

### Assumptions
- 3% of MAU convert to Pro ($3.99/mo)
- 0.2% convert to Business ($8.99/mo)
- Churn: 8%/mo Pro (sticky tool, low churn expected — it's used daily)
- Community sharing drives 30% of organic acquisition (viral shelf sharing)

| MAU | Pro Subs | Business Subs | MRR | Monthly Costs | Net |
|-----|----------|---------------|-----|---------------|-----|
| 1,000 | 30 × $3.99 = $120 | 2 × $8.99 = $18 | $138 | $0 | +$138 |
| 5,000 | 150 × $3.99 = $599 | 10 × $8.99 = $90 | $689 | $0 | +$689 |
| 10,000 | 300 × $3.99 = $1,197 | 20 × $8.99 = $180 | $1,377 | $45 | +$1,332 |
| 50,000 | 1,500 × $3.99 = $5,985 | 100 × $8.99 = $899 | $6,884 | $150 | +$6,734 |
| 100,000 | 3,000 × $3.99 = $11,970 | 200 × $8.99 = $1,798 | $13,768 | $250 | +$13,518 |

---

## 4. Break-Even Analysis

| Metric | Value |
|--------|-------|
| Monthly fixed costs at MVP | $0 |
| First paid subscribers needed (break-even) | 1 (immediate) |
| Break-even at $45/mo infra cost | ~12 Pro subscribers |
| Break-even timeline | Month 1-2 |

Practically zero cost base. Any subscribers = profitable.

---

## 5. Growth Strategy

### Viral Loop (Core Growth Mechanic)
Every shelf shared publicly creates a URL: `soundshelf.app/shelf/rainy-cafe-morning-by-alex`

When someone shares their shelf on Twitter/Reddit/Discord, it shows:
- The shelf name + creator
- Sound layers with volume levels
- "Play this shelf" button → lands on SoundShelf with that shelf playing
- "Save to my SoundShelf" CTA → converts to account

This is the core viral mechanism. Every share is an acquisition channel.

### Acquisition Channels

**Reddit (organic):**
- r/productivity, r/ADHD, r/studying, r/getdisciplined, r/remotework
- "What sounds do you use to focus?" posts are extremely popular — SoundShelf is the perfect answer
- Launch post: "I built a free ambient sound mixer so you can stop using YouTube white noise"

**Product Hunt:**
- Launch day targeting: "Daily" #1 product
- Expected: 2,000-8,000 day-1 users

**Lofi/Chill Community:**
- Lofi hip-hop YouTube has massive communities — partner with small lofi channels for a mention
- "Add lofi beats to your SoundShelf mix" — cross-promotion opportunity

**ADHD/Neurodivergent Community:**
- r/ADHD (1.5M members), r/neurodivergent — background audio is frequently discussed
- Authentic: build for this community, post authentically

**Twitter/X:**
- #BuildInPublic updates
- "I'm building an ambient sound mixer for focus — here's my mix that got me through 8 hours of coding today" [link to shelf]

### CAC
- Entirely organic at launch: $0
- Blended CAC: < $1 (viral shelf sharing + organic communities)

### LTV
- Pro: $3.99/mo × 14 month avg tenure = $55.86 LTV (daily use = low churn)
- Business: $8.99/mo × 24 month avg = $215.76 LTV
- LTV:CAC = 55:1 minimum — excellent

---

## 6. Competitive Pricing

| Competitor | Price | What You Get |
|-----------|-------|-------------|
| Noisli | $10/mo | 16 sounds, no presets, no social |
| Brain.fm | $7/mo | AI music, no mixing, limited free |
| Endel | $50/yr | AI adaptation, no community |
| Calm | $70/yr | Meditation + sleep, limited focus |
| YouTube | Free (with ads) | Unlimited sounds, no mixing, ads |
| **SoundShelf Pro** | **$3.99/mo / $29/yr** | Mix + presets + social + offline |

**Positioning:** Cheapest paid option in the market with the most features. Free core product removes all risk for new users.

---

## 7. Risk Factors

**Risk 1: Audio licensing**
- Must use only CC0, royalty-free, or self-owned audio
- Mitigation: Strict library curation, source documentation for every file, never use copyrighted music

**Risk 2: Noisli or Brain.fm copies the social layer**
- Established players could add preset sharing
- Mitigation: We ship faster; our entire brand is built around the social shelf concept; community lock-in

**Risk 3: Low daily active user rate**
- Some users may visit once and forget
- Mitigation: Email/browser notifications for "Daily Focus Time" — personalized reminder at user's preferred work time; PWA to home screen installs create habit

**Risk 4: Business tier requires outbound sales**
- Self-serve is fine for solo/team; $8.99/mo is too small for enterprise sales motion
- Mitigation: Make business tier self-serve; focus on individual + team conversions, not enterprise

---

## 8. Month-by-Month Projection

| Month | MAU | Pro Subs | MRR | Costs | Net |
|-------|-----|----------|-----|-------|-----|
| 1 | 400 | 10 | $40 | $0 | +$40 |
| 2 | 900 | 25 | $100 | $0 | +$100 |
| 3 | 1,800 | 55 | $220 | $0 | +$220 |
| 6 | 6,000 | 190 | $760 | $45 | +$715 |
| 12 | 18,000 | 560 | $2,240 | $100 | +$2,140 |
| 18 | 40,000 | 1,250 | $5,000 | $150 | +$4,850 |
| 24 | 75,000 | 2,350 | $9,400 | $200 | +$9,200 |

*Profitable month 1. $9.2K net monthly at 24 months. Path to $1M ARR: ~100K MAU with consistent Pro conversion.*
