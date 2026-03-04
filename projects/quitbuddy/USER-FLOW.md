# QuitBuddy — User Flow Design

## Primary Flows

### Flow 1: New Visitor → First Check-In (Core Journey)

**Goal:** User gets to their first check-in post within 5 minutes with zero friction.

1. **Landing page** → Hero: "Quit anything. Together." + "Get Started" button
2. **Habit setup** → Input field: "What do you want to quit?" (free text) + optional "Start date" picker → "Find my group" button
3. **Group browser** → Matched groups shown (same habit category, with space) → User picks one → "Join anonymously"
4. **Username creation** → Choose a username (suggested: Animal + Adjective combos) → "That's me, let's go"
5. **Group feed** → See other members' check-ins → "Post your first check-in" prompt
6. **First check-in** → Text box (280 chars) + "How are you feeling?" tag (Doing great / Struggling / Neutral) → "Post" button
7. **Aha moment** → First response from a group member within minutes

**Screen count:** 5 screens to first check-in. Target: under 3 minutes.

---

### Flow 2: Returning User → Daily Check-In

1. **Home screen** → Shows: current streak (big number), habit, "Check in today" button, group preview (latest post)
2. **Check-in post** → Text box pre-focused → Post → Streak counter animates +1
3. **Group feed** → See what others posted today → React or reply to posts

**Time target:** Under 60 seconds for daily check-in.

---

### Flow 3: Crisis Button Flow

1. **Home/Group feed** → "I'm struggling" red button always visible
2. **Crisis confirmation** → "Send SOS to your group?" → "Yes, I need support" / "Cancel"
3. **Sent confirmation** → "Your group has been alerted. They'll be with you soon." + Crisis resources (SAMHSA, Crisis Text Line) shown immediately
4. **Group notification** → All group members get push notification: "⚠️ [Username] needs your support right now"
5. **Group members respond** → Crisis post pinned at top of group feed for 24 hours

---

### Flow 4: Free → Pro Upgrade

1. **Hit free limit** → Try to add second habit → "QuitBuddy Pro lets you track up to 5 habits" → "Upgrade" button
   OR: Try to create private group → Same upsell
2. **Pro comparison page** → Free vs Pro table clearly showing what's unlocked
3. **Stripe checkout** → Monthly ($4.99) or Annual ($39.99 — "Save 33%") → Email + card
4. **Success** → Pro badge added to profile → Features unlock immediately

---

### Flow 5: Milestone Celebration

1. **Midnight daily check** → Supabase Edge Function checks streak against milestone list
2. **Badge awarded** → Push notification: "🎉 You've been sugar-free for 30 days!"
3. **Milestone card** → Beautiful graphic showing badge, streak count, time since start
4. **Share button** → Opens share sheet (Web Share API) with pre-composed text: "I've been [habit]-free for [X days] using QuitBuddy!"
5. **Group celebration** → Auto-post in group: "[Username] just hit 30 days! 🎉"

---

## Key Screen Descriptions

### Home Screen
- Large streak number (dominant visual)
- Habit name (e.g., "Day 47 without vaping")
- Today's check-in CTA (if not yet checked in)
- Mini group preview (last 2 posts)
- Crisis button (always visible, secondary color so it's accessible but not alarming)
- Money saved summary (if user entered daily cost)

### Group Feed Screen
- Member avatars (auto-generated from username — geometric patterns, no photos)
- Posts sorted: today's check-ins first, then older
- Crisis posts pinned at top (24h TTL)
- React bar: 🤜 (fist bump), ❤️ (heart), 💪 (strong)
- Reply field at bottom

### Onboarding (Landing Page)
- Above fold: headline + "What do you want to quit?" field + CTA
- Social proof: "12,847 people quit together this month"
- Habit categories: Smoking, Alcohol, Social Media, Sugar, Gambling, Gaming, Other
- Trust signals: "Anonymous by default", "No judgment, ever", "Real people, not bots"

---

## Navigation Structure

```
/ (Landing)
├── /start (Habit setup flow — onboarding)
├── /home (Dashboard — requires joining a group)
├── /group/:id (Group feed)
├── /group/browse (Browse available groups)
├── /milestones (Badge collection)
├── /settings (Habit settings, account, notifications)
├── /upgrade (Pro comparison and checkout)
├── /privacy (Privacy policy — required)
└── /crisis-resources (Mental health resources page)
```
