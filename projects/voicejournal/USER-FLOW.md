# User Flow: VoiceJournal

> Phase 4 — 2026-02-16

---

## Critical Path: First-Time User → Aha Moment

The goal is to get users from landing to their first transcribed entry in under 3 minutes.

---

### Flow 1: New User — Landing to First Entry

```
[Landing Page]
    │
    ├── Hero: "Journal by speaking. 60 seconds is all you need."
    ├── Demo animation showing voice → formatted entry
    ├── Feature highlights (3 cards: Voice-First, AI Mood, Insights)
    ├── Pricing section (Free / Premium comparison)
    └── CTA: "Start Journaling Free" button
         │
         ▼
[Sign Up Page]
    │
    ├── Option 1: Google OAuth (one-click)
    ├── Option 2: Email + Password
    └── Link: "Already have an account? Sign in"
         │
         ▼
[Cookie Consent Banner] (shows on first page load after signup)
    │
    ├── "Accept" (analytics enabled)
    └── "Reject" (analytics disabled, functional cookies only)
         │
         ▼
[Onboarding (1 screen)]
    │
    ├── "Welcome! Let's create your first journal entry."
    ├── Brief: "Tap record, talk about your day, we'll do the rest."
    └── CTA: "Record My First Entry" → goes to Record screen
         │
         ▼
[Record Screen]                        ★ CORE SCREEN ★
    │
    ├── Large circular Record button (center)
    ├── Timer showing recording duration
    ├── Waveform visualization
    ├── Tap to stop recording
    └── After stopping:
         │
         ▼
[Processing Screen]
    │
    ├── "Transcribing your thoughts..." (spinner/animation)
    ├── Progress indicator
    └── (2-10 seconds depending on length)
         │
         ▼
[Entry View Screen]                    ★ AHA MOMENT ★
    │
    ├── Formatted journal entry text
    ├── Mood tag (e.g., "😊 Happy, Grateful") with color
    ├── Date & time
    ├── Audio playback button (listen back)
    ├── Edit button (correct transcription)
    ├── Tag management (premium: custom tags)
    ├── Delete button
    └── Bottom nav: Record | Journal | Dashboard | Settings
```

---

### Flow 2: Returning User — Quick Entry

```
[Open App / PWA]
    │
    ├── If logged in → goes to Journal (entry list)
    └── If not logged in → Sign In page
         │
         ▼
[Journal Screen] (default landing for returning users)
    │
    ├── Entry list (reverse chronological)
    ├── Search bar (top)
    ├── Filter by mood / date (dropdown)
    ├── Each entry card shows:
    │   ├── Date & time
    │   ├── First 2 lines of entry text
    │   ├── Mood tag with color
    │   └── Tap to expand → Entry View
    │
    ├── Floating Action Button: "+" (Record new entry)
    └── Bottom nav: Record | Journal | Dashboard | Settings
         │
         ▼
[Tap FAB "+" or Record tab]
    │
    ▼
[Record Screen] → [Processing] → [Entry View]
    (same as Flow 1)
```

---

### Flow 3: Mood Dashboard

```
[Dashboard Tab]
    │
    ├── [Week View] (default)
    │   ├── 7-day mood bar chart (color-coded by mood)
    │   ├── "This week's dominant mood: Calm"
    │   ├── Entry count this week: 5
    │   └── Free tier: only this section visible
    │
    ├── [Month View] (Premium)
    │   ├── Calendar grid with mood colors per day
    │   ├── Monthly mood breakdown (pie chart)
    │   └── "Compared to last month: anxiety ↓ 20%, gratitude ↑ 15%"
    │
    ├── [AI Weekly Insights] (Premium)
    │   ├── "You mentioned 'work deadline' 4 times this week"
    │   ├── "Your mood improves on days you mention exercise"
    │   └── "Pattern: anxiety peaks on Monday mornings"
    │
    └── [Upgrade Banner] (Free users)
        ├── "Unlock full mood history and AI insights"
        └── CTA: "Upgrade to Premium — $3.99/mo"
```

---

### Flow 4: Conversion — Free to Premium

```
[Trigger Points]
    │
    ├── Hit 3 entries/week limit → "You've used all free entries this week"
    ├── Tap locked dashboard feature → "Premium feature"
    ├── Try custom tags → "Premium feature"
    └── Upgrade banner on dashboard
         │
         ▼
[Upgrade Screen]
    │
    ├── Feature comparison (Free vs Premium)
    ├── Pricing: $3.99/mo or $29.99/yr (save 37%)
    ├── Annual plan highlighted as "Best Value"
    ├── "Start 7-day free trial" (for monthly)
    └── Stripe Checkout integration
         │
         ▼
[Stripe Payment]
    │
    ├── Card details
    └── Confirm payment
         │
         ▼
[Success Screen]
    │
    ├── "Welcome to Premium! 🎉"
    ├── Quick list of unlocked features
    └── CTA: "Record an Entry" or "View Dashboard"
```

---

### Flow 5: Settings & Account Management

```
[Settings Tab]
    │
    ├── [Account]
    │   ├── Email / name
    │   ├── Change password
    │   ├── Subscription status & manage
    │   └── Sign out
    │
    ├── [Privacy]
    │   ├── Cookie preferences (change consent)
    │   ├── Export my data (JSON download)
    │   ├── Delete my account (with confirmation)
    │   └── Privacy policy link
    │
    ├── [Preferences]
    │   ├── Daily reminder time (notification)
    │   ├── Theme (light/dark)
    │   └── Transcription language (English default)
    │
    └── [About]
        ├── Version info
        ├── Terms of service
        └── Contact/support
```

---

## Screen Inventory (MVP)

| # | Screen | Access | Notes |
|---|--------|--------|-------|
| 1 | Landing Page | Public | Marketing + signup CTA |
| 2 | Sign Up | Public | Email + Google OAuth |
| 3 | Sign In | Public | Email + Google OAuth |
| 4 | Onboarding | Auth (first visit) | Single screen, skip-able |
| 5 | Record | Auth | Core recording experience |
| 6 | Processing | Auth | Transcription loading state |
| 7 | Entry View | Auth | Single entry with mood + actions |
| 8 | Journal (Entry List) | Auth | Default home for returning users |
| 9 | Dashboard | Auth | Mood charts + insights |
| 10 | Upgrade | Auth (free users) | Premium comparison + checkout |
| 11 | Settings | Auth | Account, privacy, preferences |
| 12 | Privacy Policy | Public | /privacy |
| 13 | Terms of Service | Public | /terms |

**Total: 13 screens** — lean and focused.

---

## Navigation Structure

```
Bottom Navigation Bar (4 tabs):
┌──────────┬──────────┬──────────┬──────────┐
│  Record  │ Journal  │Dashboard │ Settings │
│   🎤     │   📖     │   📊     │   ⚙️     │
└──────────┴──────────┴──────────┴──────────┘

- Record: Opens recording screen directly
- Journal: Entry list (default home)
- Dashboard: Mood charts and insights
- Settings: Account and preferences
```

---

## Key UX Principles

1. **60-second rule:** User should be able to complete a full entry (record → transcribe → view) in under 90 seconds
2. **One-thumb recording:** Record button must be reachable with one thumb on any phone
3. **No blank page anxiety:** The recording interface is a simple button — no text cursor, no empty field
4. **Show, don't ask:** Mood is detected automatically — never ask users to rate their mood
5. **Gentle monetization:** Free tier is genuinely useful; upgrade prompts are contextual, not nagging
6. **Privacy visible:** Privacy controls are prominent in settings, not buried
