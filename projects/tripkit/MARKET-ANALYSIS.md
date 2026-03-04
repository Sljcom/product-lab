# Market Analysis: TripKit

## Competitor Landscape

### Direct Competitors

| Competitor | Strengths | Weaknesses | Pricing | Users |
|-----------|-----------|------------|---------|-------|
| **Wanderlog** | Best collaboration features in the market. Real-time multi-user editing, budget tracking, expense splitting, map integration, AI suggestions, Google Maps export. Free tier is generous. | Offline maps only for paid users ($40-60/yr). App crashes reported. Privacy issues (user data published without consent). Each trip has a different forwarding email. No group voting/decision features. No packing lists. | Free basic / Pro $39.99-59.99/yr | ~5M+ downloads |
| **TripIt** | Excellent email forwarding for booking imports (single email). Calendar sync. Real-time flight alerts (Pro). Established brand since 2012. | No collaboration features — it's solo-focused. No budgeting tools. No activity suggestions. No offline itinerary (free). Dated UI. $49.99/yr for basic pro features. | Free basic / Pro $49.99/yr | ~20M+ users |
| **Roadtrippers** | Great for road trip route planning. Visual maps with stops. Gas station and point-of-interest discovery. | Focused on driving routes, not general trip planning. Limited collaboration. No flight/hotel tracking. No expense splitting. Subscription required for key features. | Free basic / Plus $35.99/yr | ~10M+ downloads |
| **Google Trips/Maps** | Free, widely used, offline map support. "Saved Places" and "Lists" features. | Shut down as standalone app (2019). Lists feature is buried. No collaboration on lists. No itinerary builder. No expense tracking. No group features. | Free | N/A |
| **Google Docs/Sheets** | Universal, free, real-time collaboration. Everyone knows how to use it. | Not purpose-built for travel. Becomes unreadable after 3 pages. No map integration. No date/time structure. No expense tracking. No offline access in many cases. | Free | Very common workaround |
| **iMean AI** | AI-powered trip generation from text prompts. Google Maps integration with visual routing. | New/unproven. Limited collaboration features. Dependent on AI quality. No offline mode. No expense tracking. | Free basic / Premium pricing TBD | New entrant |

### Indirect Competitors

| Competitor | Category | Overlap with TripKit |
|-----------|----------|---------------------|
| **Splitwise** | Expense splitting | Group expense tracking only — no itinerary or planning |
| **WhatsApp/iMessage** | Group messaging | Trip discussion happens here but nothing is organized |
| **TripAdvisor** | Reviews & research | Great for researching places, terrible for planning & organizing |
| **Airbnb** | Accommodation | Wishlist sharing, but no itinerary or group planning |
| **Notion** | General workspace | Can be used for anything, but requires manual setup for each trip |

### Key Competitive Insight

**The gap is clear: Wanderlog leads in collaboration but still doesn't solve the group decision-making problem** (voting, task assignment, consensus-building). TripIt leads in booking management but is entirely solo-focused. No tool handles the full lifecycle: researching together → deciding together → planning together → traveling together → remembering together.

---

## Market Size

### TAM (Total Addressable Market)
- **Global trip planning app market:** $4.2B in 2024 → $13.7B by 2033 (CAGR 13.8%)
- **Global travel application market:** $16.23B in 2026 → $63.87B by 2035 (CAGR 15.6%)
- **Global travel tech market:** $12.09B in 2026 → $23.28B by 2035 (CAGR 7.55%)
- **International tourist arrivals:** 1.5B+ in 2024, growing
- **Domestic trips (US alone):** 2.3B annually

### SAM (Serviceable Addressable Market)
- Focus: Group trip planners using digital tools in English-speaking markets initially
- ~600M international trips are group trips (families, friends, couples)
- ~40% of US travelers (130M+) plan at least one group trip per year
- Digital travel planning adoption: ~65% of travelers use apps/tools
- **SAM estimate:** ~$1.5B (trip planning tools for group travelers in English-speaking markets)

### SOM (Serviceable Obtainable Market) — Year 1-3
- Target: 50,000 active users in Year 1, 200,000 by Year 3
- At 5% conversion to premium ($34.99/yr), Year 1: $87,500 ARR
- At 8% conversion by Year 3: $560,000 ARR
- **SOM estimate:** $500K-1M ARR by Year 3

---

## Trends

### Why the Market is Growing

1. **Travel is at record highs:** Post-pandemic travel spending exceeds 2019 levels. Travel apps grew 145% YoY on iOS in 2026 — the fastest-growing category.

2. **Group travel is booming:** 80% of millennials plan at least one group trip per year. Multi-generational family trips are trending. Remote work enables longer trips.

3. **Tool consolidation trend:** 2026's "super app" trend means travelers want 1 great tool instead of 5 mediocre ones. The Google Docs + WhatsApp + Splitwise + Google Maps stack is ripe for replacement.

4. **Offline-first is a differentiator:** International travelers regularly lose internet access. Offline access to trip data is consistently rated as a top-3 feature request on Reddit.

5. **Multi-platform design:** 2026 trend toward apps that work seamlessly across desktop (planning at home) and mobile (on-the-go access). PWA technology makes this feasible for indie developers.

6. **AI-enhanced planning:** AI trip suggestions and smart itinerary building are expected but not well-executed by most competitors yet.

### Risks

1. **Wanderlog is well-established:** Already has collaboration features and is growing. We can't just build "another Wanderlog."
2. **Google could re-enter:** Google Trips was shut down but Google Maps keeps adding trip features. A serious Google push could dominate.
3. **Retention challenge:** Travel is seasonal/episodic — users may only plan 2-4 trips per year, creating gaps in engagement.
4. **Distribution:** Competing for attention in a crowded app market is hard. We need strong word-of-mouth via the group viral mechanic.

---

## Our Differentiation

### 1. Group Decision-Making (No Competitor Does This)
- **Activity voting:** Everyone in the group votes on proposed activities/restaurants
- **Task assignment:** "Maria researches restaurants, James checks flights, Sam finds Airbnbs"
- **Consensus view:** See what the group has agreed on vs. what's still being discussed
- This is TripKit's core innovation — planning WITH a group, not just sharing a plan

### 2. Offline-First (Free, Not Paywalled)
- Entire trip available offline, including maps and photos
- Wanderlog charges $40-60/yr for offline maps
- TripKit offers offline access on the free tier — this is a significant competitive wedge

### 3. Complete Trip Lifecycle
- **Pre-trip:** Research, vote, plan, assign tasks, create packing list
- **During trip:** Offline itinerary, daily view, expense logging, live photo sharing
- **Post-trip:** Shared photo album, expense settlement, memory timeline

### 4. Zero-Friction Guest Access
- Share a link — no app download, no account creation required for viewing
- Guests can RSVP, vote, and view the itinerary from their browser
- Reduces adoption friction from "everyone download this app" to "click this link"

### 5. Price Positioning
- Generous free tier (1 active trip, up to 4 travelers)
- Premium at $34.99/yr — cheaper than both Wanderlog Pro ($39.99-59.99) and TripIt Pro ($49.99)
- Couples plan at $6.99/yr — there's no couples-specific pricing in the market

---

## Monetization

- **Model:** Freemium with annual subscription
- **Pricing:**
  - **Free:** 1 active trip, up to 4 travelers, full features including offline
  - **Premium ($4.99/mo or $34.99/yr):** Unlimited trips, up to 10 travelers, booking imports, budget tracker, packing lists, post-trip albums
  - **Couples ($6.99/yr):** 2 users, unlimited trips
- **Path to Revenue:** Premium upsell when users hit the 1-trip or 4-traveler limit. Every trip exposes 3-9 new users to TripKit. Group viral mechanic drives organic growth.

---

## Gate Checklist

- [x] **No dominant monopoly making this exact thing** — Wanderlog is closest but doesn't do group decision-making (voting, task assignment). TripIt is solo-focused. Google Trips was shut down. The collaborative trip planning space is fragmented.
- [x] **Clear differentiation from existing solutions** — Group voting/decision features, free offline access, zero-friction guest links, complete trip lifecycle (pre/during/post), aggressive pricing
- [x] **Path to 1,000+ users in 6 months** — Every trip exposes 3-9 new users. With 150 trips created, that's 450-1,350 users exposed. Reddit r/travel (8.5M), r/solotravel (3M), travel communities, and Product Hunt launch can drive initial adoption. "Plan your next group trip" is a strong social sharing moment.
- [x] **Viable monetization** — Freemium at $34.99/yr, cheaper than all competitors. Detailed monetization plan in MONETIZATION.md. Break-even at ~1,000 paying users.
- [x] **Buildable with web technologies** — React PWA with Vite + TailwindCSS, Supabase for collaboration/data, Vercel for hosting. Offline via service workers + IndexedDB. All within tech stack competency and budget.

**VERDICT: PASS — TripKit advances to Phase 3**
