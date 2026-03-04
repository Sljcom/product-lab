# Market Analysis: ScrollGuard

## Competitor Landscape

### Direct Competitors (Screen Time / Digital Wellness Tools)

| Competitor | Type | Approach | Strengths | Weaknesses | Pricing | Users |
|-----------|------|----------|-----------|------------|---------|-------|
| **RescueTime** | Desktop app + browser extension | Automatic time tracking + focus sessions | Detailed automatic tracking, multi-platform (Win/Mac/Linux/Android/iOS), team plans, mature product | Work-productivity focused, not content-diet focused. UI feels dated. Free tier is "Lite" with limited features. | Free Lite / $6.50/mo (annual) / $12/mo | Unknown (est. 2M+) |
| **Freedom** | Multi-platform app + extension | Session-based website/app blocking | Cross-device sync (Mac/Win/Android/iOS/Chrome), schedable sessions, blocklists, locked mode | Blocker, not tracker — punitive approach. No content categorization or visualization. $8.99/mo is steep for a blocker. | $3.33/mo (annual) / $8.99/mo / $199 lifetime | Unknown (est. 1M+) |
| **Opal** | iOS app | Screen time management + blocking | Beautiful UI, focus sessions, hard blocking, session scheduling | iOS only — no Android, no desktop, no browser extension. $20/mo or $100/yr is expensive. No content categorization. | Free basic / $20/mo / $100/yr / $400 lifetime | Unknown (est. 500K+) |
| **Cold Turkey** | Desktop app | Hard website/app blocking | Extreme blocking (can't be uninstalled during sessions), schedules | Very punitive — designed for people who want nuclear options. No tracking, no insights. Desktop only. | Free basic / $39 one-time (Blocker) / $59 (Micromanager) | Small |
| **ScreenZen** | Mobile app | "Speed bump" for distracting apps | Adds friction (wait timer) before opening apps. Gentle approach. | Mobile only. No browser extension. No content categorization. | Free / $3-5/mo Pro | Growing |
| **ActivityWatch** | Open-source desktop app | Automatic activity tracking | Free, open-source, privacy-focused, cross-platform, extensible | No browser content categorization. Technical setup. No mobile. No budgets or nudges. Raw data focus. | Free (open-source) | ~50K GitHub stars |

### Indirect Competitors

| Competitor | Notes |
|-----------|-------|
| **iOS Screen Time** | Built into iPhone. Device-level only — tells you "3 hrs on Chrome" not what you did in Chrome. |
| **Android Digital Wellbeing** | Same as iOS Screen Time — device-level, not content-level. |
| **Browser history** | Native browser history is chronological, not categorized. No insights, budgets, or tracking. |
| **Web Vitals / PageSpeed** | Developer tools, not consumer-facing. |

### Key Competitor Insights

1. **The market is split: blockers vs trackers.** Freedom, Opal, and Cold Turkey are blockers (punitive). RescueTime and ActivityWatch are trackers (awareness). Nobody combines beautiful tracking with gentle nudging — that's the ScrollGuard opportunity.

2. **No one does content-level categorization in the browser.** RescueTime categorizes at the domain level (reddit.com = "Social Media"). ScrollGuard could go deeper — categorizing subreddits, YouTube channels, or article topics. But even domain-level categorization in a browser extension with beautiful visualization is differentiated enough.

3. **Pricing is fragmented.** Freedom is $3.33-8.99/mo. Opal is $20/mo. RescueTime is $6.50-12/mo. There's room for a $2.99/mo option that does tracking + gentle nudges without the blocker features that command premium pricing.

4. **The "content diet" metaphor is the differentiator.** No competitor frames their product as a "content diet." Food tracking apps (MyFitnessPal) changed how people think about eating. ScrollGuard can change how people think about browsing.

5. **Privacy is a real concern.** Tracking browsing history = sensitive. Must be local-first, clear about what's collected, and never sell data. ActivityWatch's open-source approach validates privacy-first demand.

## Market Size

### TAM (Total Addressable Market)
- Global digital wellness market: $28B in 2026, growing at 11.9% CAGR to $69B by 2034
- Browser extension users: 1.8B+ Chrome users, estimated 30-40% use extensions
- Target: anyone who browses the web and cares about their time — effectively all knowledge workers and students

### SAM (Serviceable Addressable Market)
- English-speaking adults (20-45) who actively want to manage their digital habits
- RescueTime, Freedom, Opal combined have estimated 4-5M users
- Reddit digital wellness communities: 500K+ active participants
- Estimated SAM: 10-20M potential users in English-speaking markets

### SOM (Serviceable Obtainable Market)
- Target 0.5% of SAM in first 2 years = 50K-100K users
- At $2.99/mo Pro, 8% conversion = ~$12K-24K MRR
- Realistic first-year target: 10K users, 800 paid, ~$2,400 MRR

## Trends

### Growing
1. **Digital wellness awareness** — Posts about screen time and digital detox regularly get 50-70K+ upvotes on Reddit. The "content diet" concept is going mainstream.
2. **Focus Mode adoption** — Focus Mode usage up 24% in 2026. People are actively trying to manage their attention, but current tools are too blunt.
3. **Mindful consumption shift** — Cultural shift from "block everything" to "understand and adjust." ScrollGuard rides this wave.
4. **Browser extension renaissance** — Chrome extensions are seeing a resurgence on Product Hunt and tech media. Low friction (1-click install), high engagement.
5. **Quantified self movement** — People track steps, sleep, calories — but not browsing. "Attention fitness" is the next frontier.

### Risks
1. **Chrome Manifest V3 limitations** — Google's new extension API limits background processing and network request interception. Must work within these constraints. ScrollGuard's tab-level tracking (not request-level) should be compatible.
2. **Privacy backlash** — "An extension that tracks my browsing" sounds scary. Messaging must be crystal clear: all data stays local, no cloud by default, no data selling.
3. **Google/Apple could build this** — iOS Screen Time and Android Digital Wellbeing could add content-level categorization. But they haven't in 4+ years, and their platform-level solutions don't cross platforms.
4. **Low urgency to pay** — "I should manage my screen time" is a nice-to-have, not a need-to-have. Conversion rates may be lower than productivity tools.

## Differentiation

ScrollGuard's unique positioning: **awareness-first digital wellness for browser users.**

| Feature | Freedom | RescueTime | Opal | ScrollGuard |
|---------|---------|-----------|------|-------------|
| Content categorization | No | Domain-level | No | Domain + path level |
| Visual diet dashboard | No | Basic | No | Beautiful, diet-themed |
| Content budgets | No | Goal tracking | No | Per-category budgets |
| Gentle nudges | No | Focus alerts | Break reminders | Budget overage nudges |
| Hard blocking | Yes | Limited | Yes | No (intentionally) |
| Browser extension | Chrome only | Chrome | No | Chrome (primary) |
| Mobile | Yes | Android | iOS only | No (web dashboard) |
| Privacy-first | No (account required) | No (cloud tracking) | No (cloud) | Yes (local-first) |
| Price | $3.33-8.99/mo | $6.50-12/mo | $20/mo | $2.99/mo |

## Gate Checklist

- [x] **No dominant monopoly making this exact thing** — RescueTime is the closest, but it's work-productivity focused with a dated UI, not a consumer content-diet tool. Nobody does the "attention fitness tracker" angle with beautiful visualization.
- [x] **Clear differentiation from existing solutions** — Content-diet framing, beautiful visualization, gentle nudges (not blocking), privacy-first local storage, lower price point.
- [x] **Realistic path to 1,000+ users in first 6 months** — Chrome Web Store distribution + Reddit digital wellness communities (500K+) + Product Hunt launch. Browser extensions have 1-click install friction. Digital wellness is a trending topic with organic search demand.
- [ ] **CONCERN: Viable monetization model** — The product solves a "nice-to-have" problem, not a "need-to-have." Conversion rates may be lower than productivity tools. $2.99/mo is accessible but total revenue per user is low. Need detailed MONETIZATION.md to validate.
- [x] **Buildable as an MVP with web technologies** — Chrome Extension APIs + React dashboard + Supabase for sync. Well-documented, feasible.

**Phase 2 Gate: CONDITIONAL PASS** — Strong positioning, clear differentiation, trending market. Main concerns: (1) monetization is "nice-to-have" risk, (2) privacy messaging must be bulletproof. Proceed to Phase 3 with noted concerns. The MONETIZATION.md below addresses the first concern.
