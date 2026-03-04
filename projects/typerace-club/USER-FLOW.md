# TypeRace.club — User Flow

> Phase 4 Output | Date: 2026-02-17

---

## Critical Path: New User → First Race → Habit Formation

### Flow 1: First Visit — Daily Challenge (New User, No Account)

```
Homepage
├── See hero: "Today's Daily Race: [Text Title] by [Author]"
├── See text preview (first 2 lines, slightly blurred after line 2)
├── See "1,432 people have raced today" live ticker
├── Click "Start Today's Race →" (no sign-up required)
│
Daily Race Page (Guest Mode)
├── See text fully revealed
├── See cursor at first character
├── Start typing → character validation → progress bar advances
├── Complete text → see WPM + accuracy + time
│
Result Screen (Guest)
├── See: "Your WPM: 84 | Accuracy: 96% | Daily Rank: #512 of 1,432"
├── See: shareable result card (text title, WPM, "TypeRace.club")
├── Option: "Share on Twitter →" (open share dialog with pre-filled text)
├── Option: "Copy Image" (card as PNG)
├── Prompt: "Sign up to save your streak and track your progress →"
│
  ├── [Sign up flow] → Full profile created → redirected to profile with streak: 1
  └── [Skip] → Guest session ends; rank not saved
```

**Aha Moment:** Seeing their WPM rank (#512 of 1,432 today) is the hook — they have a global rank. Sharing the card is the viral mechanic.

---

### Flow 2: Returning User — Daily Routine

```
Homepage (logged in)
├── See personalized header: "Good morning, Ravi. Day 12 streak!"
├── See today's text title + category badge
├── Button: "Start Today's Race →" or "Already raced — see results"
│
Daily Race Page
├── [same race flow as above]
│
Result Screen (Logged In)
├── WPM + accuracy + rank
├── Streak: "Day 12 ✓ — keep it going!"
├── "How others did today" → mini leaderboard showing adjacent ranks
├── Share card button
└── "Race more" → Multiplayer Lobby
```

---

### Flow 3: Multiplayer Race (Open Matchmaking)

```
Multiplayer Lobby Page
├── See "Find a Race" button + "Create Private Lobby" option
│
Open Matchmaking
├── Join a public lobby queue
├── See: "Waiting for racers... 3/8 joined" (countdown: 30s)
├── When full or countdown ends → race starts
│
Race View (Multi)
├── Text displayed — cursor at start
├── See: 8 progress bars for all racers (real-time, Supabase Realtime)
├── Type the text — bars animate as each racer advances
├── Finish (or someone else finishes first)
│
Race Result
├── Standings: 1st - Ravi (91 WPM), 2nd - [Bot] (87 WPM), ...
├── "Race Again" → back to matchmaking queue
└── "Back to Hub" → dashboard
```

---

### Flow 4: Club Discovery & Join

```
[From result screen or nav bar]
Club Hub Page
├── "Your Clubs" section (empty state with illustration: "No clubs yet")
├── "Create a Club" button OR "Join a Club with invite code"
│
Create Club
├── Enter: Club Name, short description
├── Share invite link (auto-generated) OR invite code
└── Redirect to Club Page
│
Club Page
├── Club name, member count, weekly leaderboard
├── Members ranked by WPM this week (resets Monday)
├── Invite more members via link
└── [Club Pro] Custom page, tournament button
```

---

### Flow 5: Sign Up / Onboarding

```
Sign-Up Page
├── Email + Password OR "Continue with Google"
├── Email verification required (if email signup)
│
Post-Verification
├── One-screen onboarding: "Pick your username" + WPM goal (optional)
└── Redirect to Daily Race (first-run, with light tooltip: "This is today's challenge!")
```

---

### Flow 6: Pro Upgrade

```
[From stats page, or upgrade prompt after race]
Upgrade Page
├── Pro: $4/month | $36/year
│   ├── Features: analytics, ad-free, unlimited clubs, Dev Mode, custom themes
│   └── [Start Pro] → Stripe checkout
├── Club Pro: $9/month per team
│   └── [Start Club Pro] → team billing flow
│
Post-Upgrade
└── Pro badge appears on profile; analytics unlocked; Dev Mode text category appears
```

---

## Key Screens Summary

| Screen | Purpose | Auth Required |
|--------|---------|--------------|
| Homepage | Hero + daily text preview + live stats | No |
| Daily Race | Main gameplay — daily themed text | No (guest allowed) |
| Result Screen | WPM + rank + share card | No (but prompted to sign up) |
| Multiplayer Lobby | Matchmaking queue + private lobbies | Yes |
| Profile | Stats, streak, history, badges | Yes |
| Club Hub | Create/join clubs, view memberships | Yes |
| Club Page | Club leaderboard, member list | Yes (view without join) |
| Leaderboard | Global daily/weekly/all-time rankings | No |
| Upgrade | Stripe checkout for Pro/Club Pro | Yes |
| Auth Pages | Sign up, sign in, reset password | No |
| Privacy Policy | GDPR-compliant policy | No |

---

## Mobile Considerations

- Daily race, result screen, and leaderboard must be fully functional on mobile
- Multiplayer races are deprioritized for mobile (keyboard overlap with text is UX challenge — acceptable limitation for MVP)
- Mobile navigation: bottom tab bar (Home, Race, Clubs, Profile)
- Large tap targets: all CTA buttons minimum 48px height
