# Market Analysis: GigLedger

## Competitor Landscape

| Competitor | Strengths | Weaknesses | Pricing | Target |
|-----------|-----------|------------|---------|--------|
| **Hurdlr** | Automated mileage, income tracking, real-time tax calc | 3.0/5 Google rating, clunky UX, poor customer support, non-refundable subscription complaints | Free (limited) / $100/yr (Premium) / $200/yr (Pro) | Self-employed, gig workers |
| **Stride** | Completely free, mileage tracking, health insurance integration | No income tracking, no quarterly tax estimates, limited to mileage | Free | Gig workers, delivery |
| **QuickBooks Self-Employed** | Trusted brand, invoicing, tax prep integration with TurboTax | $15/mo minimum, overwhelming features for gig workers, not gig-specific | $15/mo (Self-Employed) | Freelancers, solopreneurs |
| **FreshBooks** | Beautiful UI, invoicing, time tracking | Expensive ($19/mo+), built for client-invoicing businesses not gig economy | $19/mo+ | Freelancers, small agencies |
| **Everlance** | Auto mileage, expense tracking, receipt capture | Premium required for auto-tracking, focused on mileage, not multi-source income | Free (manual) / $10/mo (Premium) | Sales reps, contractors |
| **TripLog** | Robust mileage, IFTA reporting | Built for fleets/businesses, complex for individual gig workers | $4.99/mo | Small fleets, businesses |
| **Lunafi** | Built specifically for freelancers, tax estimates | Less known, small user base, US-only features | Free / $8/mo | Freelancers |
| **Solo** | Auto-detects gig trips from linked accounts | Limited to rideshare/delivery platforms, no manual income entry | Free | Rideshare/delivery only |
| **Wave** | Free accounting, invoicing, receipts | Complex for gig workers, overkill feature set | Free (core) / $16/mo (payroll) | Small businesses |
| **Spreadsheets** | Free, flexible | Manual, no tax estimates, no reminders, error-prone | Free | Budget-constrained workers |

### Key Competitive Gaps
1. **No dominant player owns the gig worker income tracker space** — Stride is mileage-only, Hurdlr has poor UX, QuickBooks is overkill
2. **Multi-source income from different platform types** is not handled well by any single tool
3. **Proactive quarterly tax reminders** are rare — most tools show past data, not "you owe $X by April 15"
4. **Mobile-first design** — gig workers primarily use phones; most competitors are desktop-first adaptations
5. **Price gap at $5/mo** — there's nothing between "free but basic" (Stride) and "$10-15/mo complex" (Hurdlr, QB)

## Market Size

- **TAM (Total Addressable Market):** All self-employed individuals in the US who need income/tax tracking
  - 76.4 million freelancers/gig workers in the US (2025, estimated ~80M by 2026)
  - Global gig economy: $674B projected for 2026
  - US financial management SaaS for self-employed: ~$3.5B annually (estimated)
  - **TAM: ~$3.5B/yr (US alone)**

- **SAM (Serviceable Addressable Market):** US gig workers who actively need multi-source income + tax tracking (primary + delivery + rideshare workers)
  - ~25M active US gig workers who file self-employment taxes annually
  - Average willingness to pay: $5-10/mo for a specialized tool
  - **SAM: ~$150M-$300M/yr (25M × $6-12/yr average)**

- **SOM (Serviceable Obtainable Market):** Reachable via organic search, Reddit communities, gig worker forums in year 1-2
  - Target: 10,000 users in 18 months (0.04% of SAM)
  - At $5/mo with 30% paid conversion: ~3,000 paid users × $60/yr = $180,000 ARR (18-month target)
  - **SOM: $180K ARR at 18 months, $500K ARR at 36 months**

## Trends

### Growing Market
- US freelancers expected to be ~48.5% of US workforce by late 2026 (up from ~36% in 2023)
- By 2027 projected that ~87M Americans will freelance (nearly half the workforce)
- Gig economy grew 33% since 2020 with remote work normalization
- Platform proliferation (more gig apps = more complex multi-source income situations)

### Tax Complexity
- 1099 threshold changes (OBBBA, July 2025): restored $20K/200 transaction threshold for 1099-K forms, BUT the underlying obligation to report all income hasn't changed
- New 1099-NEC/MISC threshold: $600 → $2,000 starting 2026 (less forms, not less taxes)
- Self-employment tax (15.3% SE tax on net income) — many gig workers underestimate this
- Quarterly estimated tax payments required if you expect to owe $1,000+ — most new gig workers miss Q1 and Q2

### Mobile-First Expectation
- Gig workers are on-the-go, using smartphones — desktop-centric accounting tools have poor adoption
- The successful tools in gig space (DoorDash, Uber driver apps) are mobile-native — expectations are high

### Frustration with Complexity
- Reddit r/UberDrivers, r/doordash_drivers: recurring threads about tax confusion, missed deductions
- App store reviews for Hurdlr consistently cite UX issues and support problems
- "I just use a spreadsheet but I know I'm messing it up" is a common sentiment

## Our Differentiation

**GigLedger is the only tool built exclusively for the gig worker's multi-source income reality:**

1. **Multi-source income hub** — track earnings from any platform type (rideshare, delivery, freelance clients, marketplace sales) in one view without linking bank accounts
2. **Proactive quarterly reminders** — the "owe-o-meter" shows estimated Q1/Q2/Q3/Q4 taxes in real time, with push notifications 2 weeks before payment deadlines
3. **Gig-specific expense categories** — pre-loaded with the categories gig workers actually use (vehicle, phone, equipment, platform fees, PPE/supplies)
4. **Mobile-first, no desktop required** — designed for a phone, in a car or kitchen
5. **$5/mo sweet spot** — not free (Stride) and not overpriced (QuickBooks at $15/mo)
6. **No bank linking required** — privacy-conscious gig workers can enter income manually without connecting financial accounts; optional bank import for convenience
7. **Schedule C export** — one-tap export of the exact numbers needed for Schedule C, formatted for use with TurboTax/H&R Block/TaxAct

## Monetization

- **Model:** Freemium → Paid Subscription
- **Free Tier:** Manual income entry (up to 3 income sources), basic mileage log, monthly summary
- **Pro ($5/mo or $45/yr):** Unlimited sources, quarterly tax estimates, expense categorization, mileage auto-track, Schedule C export, payment reminders
- **Path to Revenue:** Viral growth through gig worker communities (Reddit, Discord); SEO via "how to track gig income" searches
- See `MONETIZATION.md` for detailed projections

## Gate Check

- [x] No dominant monopoly player making this exact thing (closest is Hurdlr, but it has major UX issues and poor ratings)
- [x] Clear differentiation (multi-source, mobile-first, $5/mo sweet spot, proactive tax reminders)
- [x] Realistic path to 1,000+ users in 6 months (Reddit gig communities have 1M+ members)
- [x] Viable monetization model with clear path to profitability (documented in MONETIZATION.md)
- [x] Buildable as MVP with web technologies (React + Supabase, no complex integrations required for v1)

**Phase 2 PASS — Advancing to Phase 3**
