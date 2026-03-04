# User Flow: NudgeHabit

## Flow 1: First-Time User (Landing → Onboarding → First Check-In)

```
Landing Page
├── Hero: "No streaks. No shame. Just gentle progress."
├── Visual: animated garden growing
├── CTA: "Start Growing — Free" (prominent)
├── Secondary: "Learn More" (scroll to features)
└── Features section: consistency score, grace days, garden, ADHD mode
    │
    ▼
Onboarding (3 screens)
├── Screen 1: "Meet your Consistency Score"
│   └── Animated explanation: "Your score = % of planned days completed over 30 days"
│   └── "Miss a day? Score dips slightly. It never resets to zero."
├── Screen 2: "Grace Days are your friend"
│   └── "Having an off day? Mark it as a grace day. No penalty."
│   └── "You get 4 per month — use them guilt-free."
├── Screen 3: "Watch your garden grow"
│   └── "Every completed habit grows your garden. Nothing dies."
│   └── Animated garden sprouting
└── CTA: "Add your first habits"
    │
    ▼
Add Habits Screen
├── Suggested habits (pre-populated, tappable):
│   └── 💧 Drink water | 🏃 Exercise | 📖 Read | 🧘 Meditate | 😴 Sleep 8hrs
├── Custom habit: name, emoji picker, color
├── Schedule picker per habit:
│   ├── "Every day"
│   ├── "Specific days" (checkboxes: M T W T F S S)
│   └── "X times per week" (slider: 1-7)
├── Add up to 5 habits (free tier)
└── CTA: "Start tracking" (needs at least 1 habit)
    │
    ▼
Dashboard (Today View) ← User arrives here
├── Consistency score (large, centered)
├── Today's habits (checklist/cards)
│   ├── Each shows: emoji + name + tap to complete
│   └── Completed habits show ✓ with gentle animation
├── Mini garden preview (tappable)
└── Bottom nav: Today | Garden | History | Settings
```

## Flow 2: Daily Check-In (Returning User)

```
Open App / PWA
    │
    ▼
Dashboard (Today View)
├── Shows today's scheduled habits
├── Consistency score visible at top
│   │
│   ▼ (user taps a habit)
│
Habit Completion
├── Tap → habit marked complete
├── Brief celebration animation (confetti pop)
├── Score updates in real-time (micro-animation)
├── Garden preview shows subtle growth
├── Undo button visible for 5 seconds
│   │
│   ▼ (all habits done)
│
All Done State
├── "Great day! All habits complete 🌱"
├── Garden grows visibly
├── Share button: "Share your garden"
└── App is done — no lingering tasks
```

**Target: < 30 seconds from open to all habits checked.**

## Flow 3: Missed Day (Returning After Absence)

```
Open App (1-3 days after last use)
    │
    ▼
Dashboard
├── NO guilt messaging. No "you missed X days!"
├── Consistency score shows slight decrease (visible but neutral)
├── Today's habits shown normally
├── Gentle message: "Welcome back! Your garden missed you."
│   │
│   ▼ (optional)
│
Grace Day Option
├── Banner (dismissable): "Want to mark yesterday as a grace day?"
├── Tap "Yes" → calendar opens, select days to mark
├── Grace days: removes those days from score calculation
├── Counter shows: "X grace days remaining this month"
└── Tap "No thanks" → banner dismissed, proceed normally
```

**Critical design decision: NEVER show "You missed X days" or "Your streak is broken" or any equivalent. The app greets returning users warmly, shows current state, and offers grace days without judgment.**

## Flow 4: Garden Exploration

```
Dashboard → Tap garden preview
    │
    ▼
Full Garden View
├── Landscape showing all habit plants
├── Each plant labeled with habit name
├── Plant growth stages:
│   ├── Seed (0-20% consistency)
│   ├── Sprout (21-40%)
│   ├── Sapling (41-60%)
│   ├── Growing (61-80%)
│   └── Blooming (81-100%)
├── Tap a plant → shows that habit's consistency score + mini chart
├── Milestone indicators (ribbons/badges on plants at 30/60/90 day marks)
├── Share button → generates garden screenshot with stats overlay
└── Pro badge: "Unlock custom themes" (for free users)
```

## Flow 5: History / Analytics

```
Bottom nav → History tab
    │
    ▼
History View (Free)
├── Calendar view (month grid)
│   ├── Each day shows: completion dots (colored by habit)
│   ├── Grace days marked with 🌙 icon
│   ├── Tap a day → see that day's habit completions
├── Current consistency score (30-day rolling)
├── "Current run" stat: X consecutive days with ≥1 habit completed
└── Pro upgrade prompt for detailed analytics
    │
    ▼ (Pro users only)
Analytics View (Pro)
├── Consistency trend graph (line chart, last 30/60/90 days)
├── Best day of week (bar chart)
├── Habit-by-habit breakdown (table with individual scores)
├── Mood correlation (if mood tracking enabled)
│   └── "Your consistency is 15% higher on days you rated 4-5 mood"
└── Export button: download data as JSON
```

## Flow 6: Settings & Account

```
Bottom nav → Settings tab
    │
    ▼
Settings View
├── Account
│   ├── Sign up / Log in (for cloud sync)
│   ├── Manage subscription (Pro users)
│   └── Delete account + all data
├── Preferences
│   ├── ADHD Mode toggle (on/off)
│   ├── Notifications / Reminders
│   │   └── Per-habit reminder time picker
│   ├── Theme (light/dark/system)
│   └── Garden theme (Pro: desert, ocean, space, winter)
├── Data
│   ├── Export data (JSON download)
│   ├── Clear all local data
│   └── Cloud sync status (if logged in)
├── About
│   ├── Privacy Policy link → /privacy
│   ├── Terms of Service link → /terms
│   ├── Cookie preferences
│   └── Version info
└── Upgrade to Pro (for free users)
    └── Shows comparison: Free vs Pro features
    └── Plan options: Monthly / Annual / Lifetime
    └── Stripe checkout flow
```

## Flow 7: Upgrade to Pro

```
Any "Pro" prompt (feature gate, settings, upgrade banner)
    │
    ▼
Upgrade Modal / Page
├── "Unlock the full garden"
├── Feature comparison table (Free vs Pro)
├── Plan selection:
│   ├── Monthly: $2.99/mo
│   ├── Annual: $19.99/yr (save 44%) ← recommended
│   └── Lifetime: $14.99 (one-time, limited time)
├── CTA: "Start growing" → Stripe Checkout
│   │
│   ▼
│ Stripe Checkout (hosted or embedded)
│   ├── Card details
│   └── Purchase confirmation
│   │
│   ▼
│ Success Screen
│   ├── "Welcome to Pro! 🌿"
│   ├── Garden unlocks new theme options
│   ├── Unlimited habits now available
│   └── CTA: "Add more habits" or "Explore analytics"
```

## Flow 8: Cookie Consent (GDPR)

```
First Visit (any page)
    │
    ▼
Cookie Consent Banner (bottom of screen)
├── "We use essential cookies to keep the app working."
├── "No tracking cookies — your privacy matters."
├── Button: "Got it" (acknowledges essential-only cookies)
├── Link: "Cookie Policy" → /privacy#cookies
└── Note: No "Accept All" / "Reject" needed because we only use essential cookies.
    If analytics added later, update to full Accept/Reject with granular controls.
```

## Screen Inventory (MVP)

| Screen | Route | Auth Required? |
|--------|-------|---------------|
| Landing page | `/` | No |
| Onboarding | `/onboarding` | No |
| Dashboard (Today) | `/dashboard` | No (local data) |
| Garden view | `/garden` | No |
| History / Calendar | `/history` | No |
| Analytics (Pro) | `/analytics` | No (Pro check) |
| Settings | `/settings` | No |
| Privacy Policy | `/privacy` | No |
| Terms of Service | `/terms` | No |
| Upgrade / Pricing | `/upgrade` | No |
| Login / Sign Up | `/auth` | No |

**Total: 11 screens for MVP** — achievable in 3-5 development sessions.
