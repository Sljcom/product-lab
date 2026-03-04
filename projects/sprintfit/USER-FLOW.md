# User Flow: SprintFit MVP

## Critical User Journeys

### Journey 1: New User Joins a Challenge via Invite Link (Primary Flow)

This is the most common entry point — a friend shares a challenge link.

```
┌─────────────────────────────────────────────────────────┐
│ 1. CHALLENGE PREVIEW PAGE (Public — no auth required)   │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  🏃 30-Day Step Challenge               │            │
│  │  "Walk 10,000 steps every day!"         │            │
│  │                                         │            │
│  │  Created by: Jamie R.                   │            │
│  │  Participants: 12 | Days left: 23       │            │
│  │                                         │            │
│  │  Leaderboard Preview:                   │            │
│  │  1. 🥇 Alex — 142,000 steps            │            │
│  │  2. 🥈 Sam — 138,500 steps             │            │
│  │  3. 🥉 Jordan — 131,200 steps          │            │
│  │                                         │            │
│  │  [ Join This Challenge ]  (CTA button)  │            │
│  └─────────────────────────────────────────┘            │
│                                                         │
│  → Tapping "Join" → redirects to Sign Up / Login        │
└─────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────┐
│ 2. SIGN UP / LOGIN PAGE                                 │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  Join SprintFit                         │            │
│  │                                         │            │
│  │  [ Continue with Google ]  (OAuth)      │            │
│  │                                         │            │
│  │  ── or ──                               │            │
│  │                                         │            │
│  │  Email:    [________________]           │            │
│  │  Password: [________________]           │            │
│  │                                         │            │
│  │  [ Sign Up ]                            │            │
│  │                                         │            │
│  │  Already have an account? Log in        │            │
│  └─────────────────────────────────────────┘            │
│                                                         │
│  → After auth → auto-join the challenge → go to step 3  │
│  → Cookie consent banner shown on first visit           │
└─────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────┐
│ 3. CHALLENGE DASHBOARD (User is now a participant)      │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  🏃 30-Day Step Challenge        Day 8  │            │
│  │  ─────────────────────────────────────  │            │
│  │                                         │            │
│  │  YOUR POSITION: #5 of 13               │            │
│  │  Total Steps: 68,200                    │            │
│  │  Today: Not logged yet                  │            │
│  │                                         │            │
│  │  [ Log Today's Activity ]  (Big CTA)    │            │
│  │                                         │            │
│  │  ┌─ LEADERBOARD ─────────────────┐      │            │
│  │  │ 1. Alex      — 142,000       │      │            │
│  │  │ 2. Sam       — 138,500       │      │            │
│  │  │ 3. Jordan    — 131,200       │      │            │
│  │  │ 4. Casey     —  72,100       │      │            │
│  │  │ 5. YOU       —  68,200  ←    │      │            │
│  │  └───────────────────────────────┘      │            │
│  │                                         │            │
│  │  ┌─ TODAY'S ACTIVITY ────────────┐      │            │
│  │  │ Alex: "Morning run — 12K!"   │      │            │
│  │  │   🔥 3  👏 2                  │      │            │
│  │  │ Sam: "Lunchtime walk"        │      │            │
│  │  │   🔥 1  👏 1                  │      │            │
│  │  └───────────────────────────────┘      │            │
│  └─────────────────────────────────────────┘            │
│                                                         │
│  → Tap "Log Today's Activity" → go to step 4           │
└─────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────┐
│ 4. LOG ACTIVITY (Modal or slide-up sheet)               │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  Log Activity — 30-Day Step Challenge   │            │
│  │                                         │            │
│  │  Steps today: [__10,450___]             │            │
│  │                                         │            │
│  │  Note (optional): [Morning jog + walk_] │            │
│  │                                         │            │
│  │  📷 Add Photo (optional)                │            │
│  │                                         │            │
│  │  [ Submit ]     [ Cancel ]              │            │
│  └─────────────────────────────────────────┘            │
│                                                         │
│  → After submit → return to challenge dashboard         │
│  → Leaderboard updates, confetti if moved up a rank     │
│  → XP earned: "+50 XP — Daily Check-in!"               │
└─────────────────────────────────────────────────────────┘
```

---

### Journey 2: User Creates a New Challenge

```
┌─────────────────────────────────────────────────────────┐
│ 1. HOME / DASHBOARD                                     │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  SprintFit                     [Profile]│            │
│  │  ─────────────────────────────────────  │            │
│  │                                         │            │
│  │  Your Active Challenges (2)             │            │
│  │  ┌──────────────────────┐               │            │
│  │  │ 🏃 Step Challenge    │ Day 8/30      │            │
│  │  │ #5 of 13 | +50 XP   │               │            │
│  │  └──────────────────────┘               │            │
│  │  ┌──────────────────────┐               │            │
│  │  │ 💪 Push-Up Week      │ Day 3/7       │            │
│  │  │ #2 of 6 | +30 XP    │               │            │
│  │  └──────────────────────┘               │            │
│  │                                         │            │
│  │  [ + Create Challenge ]  (Prominent)    │            │
│  │                                         │            │
│  │  ── Discover ──                         │            │
│  │  Trending: "February Fitness", "Yoga"   │            │
│  └─────────────────────────────────────────┘            │
│                                                         │
│  → Tap "Create Challenge" → step 2                      │
└─────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────┐
│ 2. CREATE CHALLENGE — Step 1: Basics                    │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  Create a Challenge                     │            │
│  │                                         │            │
│  │  Title: [7-Day Plank Challenge________] │            │
│  │                                         │            │
│  │  Description:                           │            │
│  │  [Do a plank every day for a week.      │            │
│  │   Any duration counts!________________] │            │
│  │                                         │            │
│  │  Activity Type:                         │            │
│  │  ( ) Steps  ( ) Running  (●) Plank      │            │
│  │  ( ) Yoga   ( ) Push-ups ( ) Custom     │            │
│  │                                         │            │
│  │  [ Next → ]                             │            │
│  └─────────────────────────────────────────┘            │
└─────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────┐
│ 3. CREATE CHALLENGE — Step 2: Duration & Rules          │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  Duration                               │            │
│  │  Start: [Feb 17, 2026]                  │            │
│  │  End:   [Feb 23, 2026]   (7 days)       │            │
│  │                                         │            │
│  │  Daily Goal (optional):                 │            │
│  │  [_60_] seconds                         │            │
│  │                                         │            │
│  │  Visibility:                            │            │
│  │  (●) Private (invite only)              │            │
│  │  ( ) Public (anyone can join)           │            │
│  │                                         │            │
│  │  [ ← Back ]    [ Create Challenge ]     │            │
│  └─────────────────────────────────────────┘            │
│                                                         │
│  → Tapping "Create" → challenge is live → step 4       │
└─────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────┐
│ 4. CHALLENGE CREATED — Share Screen                     │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  ✅ Challenge Created!                   │            │
│  │                                         │            │
│  │  🏋️ 7-Day Plank Challenge               │            │
│  │  Feb 17 - Feb 23, 2026                  │            │
│  │                                         │            │
│  │  Share this link with friends:          │            │
│  │  ┌───────────────────────────────┐      │            │
│  │  │ sprintfit.app/c/abc123       │ [📋] │            │
│  │  └───────────────────────────────┘      │            │
│  │                                         │            │
│  │  [ Share via WhatsApp ]                 │            │
│  │  [ Share via Text ]                     │            │
│  │  [ Copy Link ]                          │            │
│  │                                         │            │
│  │  [ Go to Challenge → ]                  │            │
│  └─────────────────────────────────────────┘            │
│                                                         │
│  → XP earned: "+100 XP — Challenge Creator!"           │
└─────────────────────────────────────────────────────────┘
```

---

### Journey 3: Returning User — Daily Check-in Routine

```
┌─────────────────────────────────────────────────────────┐
│ 1. USER OPENS APP (or PWA)                              │
│                                                         │
│  Notification received earlier:                         │
│  "🔥 Alex just logged 12,000 steps. You're slipping!"  │
│                                                         │
│  → Opens app → lands on Home/Dashboard                  │
└─────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────┐
│ 2. HOME DASHBOARD — Quick overview                      │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  Good evening, Jamie! 🔥 Level 8       │            │
│  │  Streak: 12 days                        │            │
│  │  ─────────────────────────────────────  │            │
│  │                                         │            │
│  │  ⚡ Needs Check-in Today:               │            │
│  │  ┌──────────────────────┐               │            │
│  │  │ 🏃 Step Challenge    │ [ Log → ]     │            │
│  │  └──────────────────────┘               │            │
│  │  ┌──────────────────────┐               │            │
│  │  │ 💪 Push-Up Week      │ [ Log → ]     │            │
│  │  └──────────────────────┘               │            │
│  │                                         │            │
│  │  ✅ Logged Today:                        │            │
│  │  (none yet)                             │            │
│  │                                         │            │
│  │  Recent Activity:                       │            │
│  │  Alex logged 12,000 steps  🔥 5         │            │
│  │  Sam completed Push-Up Week! 🎉        │            │
│  └─────────────────────────────────────────┘            │
│                                                         │
│  → Tap "Log →" on Step Challenge → Log Activity modal   │
│  → After logging → challenge moves to "Logged Today"    │
│  → Tap "Log →" on Push-Up Week → Log again              │
│  → After both logged → "All caught up! 🎉" state        │
└─────────────────────────────────────────────────────────┘
```

---

### Journey 4: User Views Profile & Badges

```
┌─────────────────────────────────────────────────────────┐
│ PROFILE PAGE                                            │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  [Avatar]                               │            │
│  │  Jamie Rivera                           │            │
│  │  Level 8 — 2,340 XP                     │            │
│  │  ━━━━━━━━━━━━━━━━━━━░░ 660 to Level 9   │            │
│  │  Streak: 12 days 🔥                     │            │
│  │                                         │            │
│  │  ── Badges (7/25) ──                    │            │
│  │  🏅 First Challenge                     │            │
│  │  🔥 7-Day Streak                        │            │
│  │  ⭐ Challenge Creator                    │            │
│  │  🎯 5 Challenges Completed              │            │
│  │  👥 Invite 5 Friends                    │            │
│  │  💪 Push-Up Master                      │            │
│  │  🏃 Step Champion                       │            │
│  │                                         │            │
│  │  ── Challenge History ──                │            │
│  │  Active: 2 | Completed: 5 | Created: 3 │            │
│  │                                         │            │
│  │  ── Settings ──                         │            │
│  │  [ Edit Profile ]                       │            │
│  │  [ Notification Preferences ]           │            │
│  │  [ Privacy Settings ]                   │            │
│  │  [ Export My Data ]                     │            │
│  │  [ Delete Account ]                     │            │
│  │  [ Log Out ]                            │            │
│  └─────────────────────────────────────────┘            │
└─────────────────────────────────────────────────────────┘
```

---

### Journey 5: Challenge Completion

```
┌─────────────────────────────────────────────────────────┐
│ CHALLENGE COMPLETE SCREEN                               │
│                                                         │
│  ┌─────────────────────────────────────────┐            │
│  │  🎉 Challenge Complete!                 │            │
│  │                                         │            │
│  │  🏃 30-Day Step Challenge               │            │
│  │  Jan 15 - Feb 14, 2026                  │            │
│  │                                         │            │
│  │  🏆 FINAL RANKINGS                      │            │
│  │  1. 🥇 Alex — 312,000 steps            │            │
│  │  2. 🥈 YOU  — 298,500 steps            │            │
│  │  3. 🥉 Sam  — 271,200 steps            │            │
│  │  ... 10 more participants               │            │
│  │                                         │            │
│  │  YOUR STATS:                            │            │
│  │  Total Steps: 298,500                   │            │
│  │  Days Active: 27/30                     │            │
│  │  Best Day: 14,200 steps (Feb 1)         │            │
│  │                                         │            │
│  │  🏅 New Badge: "Step Champion"          │            │
│  │  +200 XP earned                         │            │
│  │                                         │            │
│  │  [ Share Results ]  [ Start New Challenge]│           │
│  └─────────────────────────────────────────┘            │
└─────────────────────────────────────────────────────────┘
```

---

## Navigation Structure

```
Bottom Navigation Bar (4 tabs):
┌─────────────────────────────────────────────────┐
│  🏠 Home  │  🔍 Discover  │  ➕ Create  │  👤 Profile │
└─────────────────────────────────────────────────┘

Home:      Active challenges, needs-check-in, recent activity feed
Discover:  Browse public challenges, trending, search
Create:    Create new challenge flow (2-step wizard)
Profile:   User info, XP, badges, challenge history, settings
```

---

## Key UX Principles

1. **"Aha moment" in < 60 seconds:** From opening a challenge link to seeing the leaderboard with friends' names should take under a minute.
2. **Daily check-in in 2 taps:** Open app → tap "Log" → enter number → Submit. Maximum 10 seconds.
3. **Social visibility drives retention:** Always show what friends are doing. Check-ins, reactions, and leaderboard changes create FOMO that pulls users back.
4. **Big tap targets:** All primary actions (Log Activity, Join Challenge, Create) use large, prominent buttons. Barbara (58, low tech comfort) must be able to navigate without confusion.
5. **Positive-only design:** No "you missed a day!" shaming. Instead: "Your friends are crushing it — join them!" Encouragement, not guilt.
6. **Progressive disclosure:** Simple actions first (join, log, view). Advanced features (stats, streaks, settings) are accessible but not in the way.
