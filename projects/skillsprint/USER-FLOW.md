# User Flow: SkillSprint

## Critical User Journey — Landing to Core Value

### Flow 1: New User → First Learning Session (< 90 seconds)

```
Landing Page → Sign Up → Pick a Sprint → First Card → "Aha!" moment
```

**Step 1: Landing Page (`/`)**
- Hero: "Learn Life Skills in 5 Minutes a Day"
- Subheading: "Duolingo-style gamification for cooking, finance, home repair, car care, and more"
- CTA: "Start Learning — Free" (prominent button)
- Below fold: Category icons (Finance, Cooking, Home Repair, Car Care, Health, Social Skills)
- How It Works: 3-step visual (Pick a sprint → Learn 5 min/day → Master a new skill)
- Pricing preview: Free (3 sprints) / Pro ($3.99/mo — unlimited)
- Footer: Privacy Policy, Terms

**Step 2: Sign Up (`/signup`)**
- Google OAuth button (1 click)
- OR email + password form
- "Skip — try a sprint first" option (anonymous mode, saves to localStorage until account creation)
- No credit card required

**Step 3: Sprint Selection (`/sprints`)**
- Category grid with icons
- Featured/popular sprints at top
- Each sprint card shows: title, category badge, duration ("2 weeks"), difficulty ("Beginner"), card count ("24 cards"), star rating
- User taps a sprint → sprint detail page

**Step 4: Sprint Detail (`/sprints/[id]`)**
- Sprint title, description, what you'll learn (bullet list)
- Duration, difficulty, card count
- "Start Sprint" button
- Preview: shows first 2-3 card titles as a teaser
- If at free tier limit (3 active sprints): shows upgrade prompt instead of Start

**Step 5: First Session (`/learn/[sprintId]`)**
- Card 1: Learning card with text + optional image. User reads, taps "Next" or swipes
- Card 2-4: Progressive content. Simple concepts first.
- Card 5: Quiz card — multiple choice about what was just learned
- Card 6-8: More learning cards with deeper content
- Card 9: Quiz card
- Session complete screen: "+50 XP earned! Streak: Day 1. Come back tomorrow for more."

**Step 6: "Aha!" Moment**
- User learned something genuinely useful in 5 minutes
- They feel progress — XP earned, streak started, sprint progress bar moved
- Tomorrow they'll come back for more

---

### Flow 2: Returning User — Daily Session (5 minutes)

```
Open app → Dashboard → "Continue" → Session → Streak updated
```

1. Opens SkillSprint (PWA from home screen or browser)
2. Dashboard shows: streak count, XP, active sprints with progress bars
3. Primary CTA: "Continue [Sprint Name]" with estimated time (5 min)
4. Taps Continue → session starts with today's cards
5. Cards include spaced repetition reviews of earlier content mixed with new cards
6. Session complete → streak incremented → XP added → progress bar updated
7. Optional: start a second session from another active sprint
8. Total time: 5-10 minutes

---

### Flow 3: Sprint Completion

```
Final session → Completion celebration → Badge earned → Next sprint recommendation
```

1. User reaches final session of a sprint
2. Last card: summary of everything learned
3. Final quiz: comprehensive review
4. Completion screen: celebration animation, badge earned, "Sprint Complete!" message
5. Stats: days to complete, accuracy %, total XP earned from this sprint
6. Recommendation: "Based on what you learned, try [next sprint]"
7. Sprint moves from "Active" to "Completed" in dashboard
8. If free user: slot opens for a new sprint

---

### Flow 4: Free-to-Paid Conversion

```
Attempt 4th sprint → Limit prompt → Pricing → Checkout → Pro unlocked
```

1. User has 3 active sprints and tries to start a 4th
2. Inline prompt: "You've reached the free tier limit. Upgrade to Pro for unlimited sprints."
3. Shows value proposition: unlimited sprints, ad-free, streak freezes, detailed analytics
4. Taps "See Plans" → pricing page
5. Pricing: Free / Pro $3.99/mo or $29.99/yr
6. Stripe checkout (embedded)
7. Immediate Pro access — start the 4th sprint

---

### Flow 5: Account Management

```
Settings → Profile / Privacy / Data Export / Delete Account
```

- **Profile:** display name, email
- **Privacy:** cookie preferences, data handling info
- **Subscription:** current plan, upgrade/cancel
- **Export Data:** download progress as JSON
- **Delete Account:** permanent deletion with confirmation

---

## Screen Inventory

| Screen | Route | Purpose |
|--------|-------|---------|
| Landing Page | `/` | Marketing, signup CTA |
| Login | `/login` | Sign in |
| Signup | `/signup` | Create account |
| Auth Callback | `/auth/callback` | OAuth handler |
| Dashboard | `/dashboard` | Home — streaks, active sprints, continue CTA |
| Sprint Catalog | `/sprints` | Browse all sprints by category |
| Sprint Detail | `/sprints/[id]` | Sprint info, start/resume |
| Learning Session | `/learn/[sprintId]` | Card-by-card learning experience |
| Session Complete | `/learn/[sprintId]/complete` | Session results, XP, streak |
| Sprint Complete | `/sprints/[id]/complete` | Sprint completion celebration |
| Progress | `/progress` | Detailed progress: completed sprints, stats |
| Settings | `/settings` | Account, privacy, subscription |
| Pricing | `/pricing` | Plan comparison |
| Privacy Policy | `/privacy` | GDPR page |
| Terms | `/terms` | Legal terms |

## Key UX Principles

1. **Time to value < 90 seconds** — Landing to first card in under 90 seconds
2. **Mobile-first** — Primary use: phone during commute, break, or downtime
3. **5-minute sessions** — Never more than 8-10 cards per session
4. **No punishment** — Missed days don't show guilt-inducing "overdue" badges. Streak resets quietly.
5. **Immediate applicability** — Skills are useful THIS WEEK, not "someday"
6. **Progressive depth** — Cards start simple, build complexity over the sprint
7. **Swipe-friendly** — Card navigation works with swipe gestures on mobile
