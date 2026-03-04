# HobbyHub — Market Analysis

> Phase 2 Market Research | 2026-02-15

---

## Executive Summary

HobbyHub targets a rapidly growing market of organized hobby communities that are underserved by existing tools. The community engagement platform market is valued at $1.95B (2025) growing to $4.65B by 2033 (13.8% CAGR). The direct opportunity is in the "recurring hobby group management" niche — a segment poorly served by general-purpose event platforms (Eventbrite), declining community platforms (Meetup), and chat-only tools (GroupMe, WhatsApp). Meetup's 2024 acquisition by Bending Spoons and subsequent price increases have created a clear switching window.

---

## Competitor Analysis

### Direct Competitors

#### 1. Meetup
- **What it does:** Community event platform for in-person and online gatherings
- **Pricing:** Organizer subscription — Basic $14/mo ($168/yr), Pro $30/group/mo. Members free or Meetup+ premium $8/mo
- **Strengths:** Brand recognition, SEO (millions of indexed group pages), large existing user base, mobile apps
- **Weaknesses:**
  - Organizer paywall ($168-360/yr) causing organizer exodus
  - Acquired by Bending Spoons in 2024 — users report quality decline, aggressive monetization
  - Trustpilot reviews describe it as "a disgrace, syphoning off money while providing below standard UX"
  - Focused on one-off events, not recurring group management
  - Bloated UI, slow iteration
- **User complaints (Reddit/Trustpilot):** High prices, organizers closing groups, poor customer support, declining event quality, aggressive Meetup+ upsells
- **Opportunity:** Organizers leaving due to pricing. Free alternative with better recurring group features would capture this exodus.

#### 2. Heylo
- **What it does:** Community group management app (events, chats, payments, member management)
- **Pricing:** Free to use. Revenue from payment processing (3.7% + $0.59 on payments via Stripe)
- **Users:** ~110K downloads (small but growing)
- **Strengths:** Free for organizers, combines events + chat + payments, custom branding, mobile-first
- **Weaknesses:**
  - Small user base — limited network effects and discoverability
  - Mobile-app-only (requires download), no web experience for members
  - Limited SEO/discoverability — groups can't be found via Google
  - Revenue model only works if groups collect payments
- **Threat level:** MEDIUM — closest competitor to our vision. Small but well-positioned. Our advantages: web-first (no download), SEO-discoverable groups, broader feature set for non-payment groups.

#### 3. Geneva
- **What it does:** Group chat app for local communities, focused on discovering people and events nearby
- **Pricing:** Free
- **Strengths:** Beautiful design, local discovery, combines chat + events
- **Weaknesses:**
  - Primarily a chat app, not a group management tool
  - No recurring event scheduling, RSVP tracking, or member management
  - Focused on urban social discovery, not established hobby groups
  - Limited to major cities
- **Threat level:** LOW — different focus (social discovery vs group management)

#### 4. Luma
- **What it does:** Event hosting platform (virtual and in-person), ticketing, promotion
- **Revenue:** ~$65K (2024), ~2M monthly signups for events
- **Pricing:** Free for basic events, paid plans for premium features
- **Strengths:** Beautiful UX, strong in tech/startup community, growing fast
- **Weaknesses:**
  - Event-centric, not community/group-centric
  - No recurring group management, member directories, or group chat
  - Primarily targets professional/tech events, not hobby groups
  - Limited to event creation — no ongoing community features
- **Threat level:** LOW — different niche (events vs recurring communities)

### Indirect Competitors

#### 5. GroupMe / WhatsApp / Telegram Groups
- **What they do:** Group messaging
- **Strengths:** Everyone already has them, free, familiar
- **Weaknesses:** No event scheduling, no RSVPs, no member management, no photo albums, no discoverability. Messages get buried. No structure for recurring activities.
- **Threat level:** HIGH (not as a product, but as inertia) — many groups "good enough" with texting. HobbyHub must provide enough value to justify switching from a group chat.

#### 6. Facebook Groups
- **What it does:** Community groups within Facebook's ecosystem
- **Strengths:** Massive user base, events feature, photo albums
- **Weaknesses:** Algorithm-driven feeds bury posts, heavy ad load, requires Facebook account (alienates younger and privacy-conscious users), declining relevance with Gen Z, no purpose-built tools for recurring hobby groups
- **Threat level:** MEDIUM — large but declining for this use case. Users actively seeking alternatives.

#### 7. Eventbrite
- **What it does:** Event ticketing and management
- **Pricing:** Free for free events, 3.7% + $1.79 per paid ticket
- **Strengths:** Large marketplace, SEO, trusted for ticketing
- **Weaknesses:** Built for one-off events and conferences, not recurring communities. No group management, chat, or member features.
- **Threat level:** LOW — different category entirely

#### 8. Band App
- **What it does:** Group communication and organization
- **Strengths:** Events, chat, shared albums, polls — good feature overlap
- **Weaknesses:** Complicated UI, dated design, low awareness in Western markets (Korean origin), limited SEO/discoverability
- **Threat level:** LOW-MEDIUM — similar features but poor execution and limited market presence

#### 9. Discord
- **What it does:** Voice/text chat servers for communities
- **Strengths:** Free, powerful, huge user base, great for gaming/tech communities
- **Weaknesses:** Way too complex for non-tech users (your book club organizer won't set up a Discord server). No event management. No RSVP tracking. Terrible for in-person group coordination. Designed for always-on digital communities, not "we meet every Tuesday at the park."
- **Threat level:** LOW for our target audience — Discord's complexity is our opportunity

### Competitive Landscape Summary

| Competitor | Type | Free for Organizers? | Recurring Events | Group Chat | Member Mgmt | Mobile-First | SEO Discoverable | Our Advantage |
|------------|------|---------------------|-----------------|-----------|-------------|-------------|------------------|---------------|
| Meetup | Direct | NO ($168/yr+) | Partial | No | Basic | Yes | YES | Free + better recurring tools |
| Heylo | Direct | YES | Yes | Yes | Yes | Yes (app only) | No | Web-first + SEO + no download |
| Geneva | Indirect | YES | No | Yes | No | Yes | No | Full group management suite |
| Luma | Indirect | YES | No | No | No | Yes | Partial | Community-focused, not event-only |
| GroupMe | Indirect | YES | No | Yes | No | Yes | No | Structure, events, RSVPs |
| Facebook Groups | Indirect | YES | Partial | Yes | Basic | Yes | Yes | No algorithm, no ads, purpose-built |
| Band | Indirect | YES | Yes | Yes | Basic | Yes | No | Better UX, web-first, SEO |
| Discord | Indirect | YES | No | Yes | No | Yes | No | Simplicity for non-tech users |

**Key insight:** No existing platform combines ALL of: free for organizers + recurring event scheduling + RSVP tracking + group chat + member management + web-first (no download required) + SEO-discoverable groups. That's the gap HobbyHub fills.

---

## Market Size Estimation

### Total Addressable Market (TAM)

**Community Engagement Software Market:**
- Global market: $1.95B (2025) → $4.65B by 2033, 13.8% CAGR
- Online Community Platform Market: $3.5B (2026) → $7.9B by 2033, 12.4% CAGR

**Hobby Participation (US):**
- 85% of Americans consider hobbies important
- 67% have multiple hobbies
- 52,540 new members joined organized clubs/associations via Member Jungle in 2025 alone (+32% YoY)
- 18,223 organized events held in 2025 (+34% YoY)

**Specific Hobby Communities Growing:**
- **Pickleball:** 3.5M players (2019) → 19.8M (2024), 311% growth in 3 years. 10,000+ clubs worldwide. 15-20% projected annual growth 2025-2026.
- **Running clubs:** Surging post-pandemic, particularly among 25-34 age group
- **Book clubs:** Booktok-driven resurgence among Gen Z and millennials
- **Outdoor activities:** Record-breaking growth — hiking, camping, fishing each gained 2M+ new participants in 2025. Seniors +7.4%, youth +5.6%.

**Estimated US organized hobby group participants:** 50-75M Americans participate in some form of organized hobby group (sports leagues, book clubs, gaming groups, arts/crafts groups, gardening clubs, photography meetups, etc.)

### Serviceable Addressable Market (SAM)

Not all hobby participants need a dedicated platform. Our SAM focuses on:
- **Group organizers** who currently pay for tools or struggle with free alternatives
- **Groups with 10+ members** that need coordination beyond a group chat
- **Recurring groups** (weekly/monthly meetings, not one-off events)

**Estimated SAM:** 2-5M hobby group organizers in the US who actively manage recurring groups. At $0-48/year per organizer (free to Premium), this represents a $50-240M annual market.

### Serviceable Obtainable Market (SOM)

**Year 1 target:** Capture 0.1-0.5% of organizers switching from Meetup and similar platforms.
- Meetup has ~35M registered members and ~300K active groups
- If 5-10% of organizers are frustrated enough to switch → 15,000-30,000 potential early adopters
- **Year 1 SOM:** 1,000-5,000 active groups, 10,000-50,000 members
- **Year 3 SOM:** 20,000-50,000 active groups, 200,000-500,000 members

---

## Trend Analysis

### Tailwinds (Why Now)

1. **Meetup's Decline Creates a Vacuum**
   - Acquired by Bending Spoons (2024) — known for aggressive monetization
   - Organizer prices increased June 2024 for first time since 2019
   - Trustpilot sentiment is overwhelmingly negative
   - Organizers actively seeking alternatives — "Meetup alternative" search volume increasing

2. **Hobby Community Boom**
   - Pickleball: 311% growth, 19.8M players, 10,000+ clubs
   - Outdoor recreation: Record participation across hiking, camping, fishing
   - Book clubs: Booktok renaissance driving organized reading groups
   - Board games: $15B+ market, game night groups proliferating
   - Running clubs: Social running trend, especially 25-34 age group

3. **Post-Pandemic Social Connection Demand**
   - People crave in-person community more than ever
   - "Third place" concept gaining mainstream attention
   - Organized activities provide structure for social connection

4. **Community Platform Market Growing**
   - 13.8% CAGR (community engagement software)
   - 15.9% CAGR (online community platforms)
   - Club/association membership up 32% YoY (2024→2025)

5. **Mobile-First + Web-First is Achievable**
   - Progressive Web Apps eliminate need for app store submission
   - Next.js enables great mobile web experiences with SEO
   - Supabase real-time enables chat without complex infrastructure

### Headwinds (Risks)

1. **Chicken-and-egg problem:** Community platforms need users to attract groups and groups to attract users. Bootstrapping is hard.
2. **Inertia of existing tools:** Groups using WhatsApp/GroupMe may not see enough value to switch.
3. **Low willingness to pay:** Hobby group organizers are typically volunteers — free tier must be generous.
4. **Feature parity expectations:** Users expect chat, events, photos, payments — that's a lot for an MVP.
5. **Heylo is a real competitor:** Small but well-positioned. We'd need to move fast.

---

## Differentiation Strategy

### HobbyHub vs The World

| Feature | HobbyHub | Meetup | Heylo | Geneva | WhatsApp |
|---------|----------|--------|-------|--------|----------|
| Free for organizers | YES | NO ($168/yr) | YES | YES | YES |
| Web-first (no download) | YES | Partial | NO (app) | NO (app) | NO (app) |
| SEO-discoverable groups | YES | YES | NO | NO | NO |
| Recurring event scheduling | YES | Partial | YES | NO | NO |
| RSVP tracking | YES | YES | YES | NO | NO |
| Group chat | YES | NO | YES | YES | YES |
| Member management | YES | Basic | YES | NO | NO |
| Photo albums | YES | NO | Basic | NO | YES |
| Dues/payment collection | YES (Premium) | NO | YES (3.7%) | NO | NO |
| Custom group pages | YES | NO | YES | NO | NO |
| Equipment/resource sharing | YES | NO | NO | NO | NO |

### Core Differentiators (Our Moat)

1. **Free + Web-First + SEO:** The only platform that's free for organizers, works without downloading an app (just share a link), AND has groups indexable by search engines. This is critical for discovery — "pickleball group near me" should find your HobbyHub group.

2. **Built for Recurring, Not One-Off:** Unlike Eventbrite/Luma (event-centric) or Meetup (subscription wall), HobbyHub is designed around groups that meet regularly. Recurring scheduling, attendance history, and member continuity are first-class features.

3. **Simple Enough for Anyone:** Designed for the 60-year-old book club organizer, not the 25-year-old developer. Every interaction tested against "would my mom's gardening group use this?"

4. **Viral by Design:** Every member who joins a group sees HobbyHub. Every group page is shareable and SEO-indexed. Organizers tell other organizers. This is inherently viral in local communities.

---

## Key Risks and Mitigations

| Risk | Severity | Mitigation |
|------|----------|------------|
| Chicken-and-egg bootstrap problem | HIGH | Seed with specific hobby verticals (pickleball, running clubs). Partner with local leagues. Import from Meetup. |
| Low willingness to pay | MEDIUM | Generous free tier. Revenue from Premium power-users and payment processing, not paywall. |
| Heylo moves faster | MEDIUM | Web-first advantage (no download). SEO discoverability. Focus on simplicity. |
| Groups don't switch from WhatsApp | HIGH | Must provide 10x more value than a group chat. Recurring scheduling + RSVPs + attendance tracking is the wedge. |
| Feature scope too large for MVP | MEDIUM | Strict MoSCoW in Phase 4. Launch with events + RSVPs + member list. Chat and photos can be Phase 2. |
