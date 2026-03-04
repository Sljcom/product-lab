# Features: SprintFit MVP (MoSCoW)

## Must Have — Core features that deliver the primary value proposition

### 1. User Authentication
- Email/password sign-up and login via Supabase Auth
- Google OAuth sign-in (fast onboarding for mobile-first users)
- Persistent sessions, secure token management
- Sign out functionality

### 2. Challenge Creation
- Create a challenge with: title, description, activity type, duration (start/end dates), daily goal (optional)
- Activity types: steps, running, walking, yoga, push-ups, planks, meditation, custom
- Challenge visibility: public (discoverable) or private (invite-only)
- Share link generation for inviting participants
- Challenge templates (preset popular challenges like "7-Day Plank", "30-Day Steps", "Couch to 5K")

### 3. Challenge Participation
- Join a challenge via share link (no account needed to view, account required to participate)
- View challenge details: description, participants, duration, rules, leaderboard
- Leave a challenge at any time

### 4. Activity Logging
- Log daily activity with a single tap: activity name, duration/count, optional note
- Optional photo upload with check-in (progress photos, proof)
- Edit or delete today's log entry
- View personal activity history within a challenge

### 5. Leaderboards & Rankings
- Real-time leaderboard per challenge (sorted by total activity logged)
- Daily rankings (who logged the most today)
- Overall rankings (cumulative across the challenge duration)
- Personal position highlighted

### 6. Social Feed
- Challenge feed showing participant check-ins chronologically
- Encouragement reactions (high-five, fire, clap — emoji reactions on check-ins)
- See who checked in today vs. who hasn't

### 7. XP & Badges System
- Earn XP for: logging activity, completing challenges, streaks, inviting friends
- Level system based on total XP (Level 1-50+)
- Achievement badges: "First Challenge", "7-Day Streak", "Challenge Creator", "Invite 5 Friends", "10 Challenges Completed"
- Badge display on user profile

### 8. Notifications
- Push-style notifications (in-app + email digest): "Your challenge starts tomorrow", "3 friends checked in today — have you?", "You're now in 2nd place!"
- Challenge reminders (daily prompt to log activity)
- Configurable notification preferences

### 9. User Profile
- Display name, avatar (upload or default), bio
- XP level and badge showcase
- Challenge history (completed, in-progress, created)
- Activity stats summary

### 10. Privacy & GDPR Compliance
- Cookie consent banner (Accept/Reject equally visible)
- Privacy policy page (/privacy)
- Delete account with full data deletion
- Data export (JSON) — download all personal data
- Consent management (revoke cookie consent anytime)

### 11. Responsive Design
- Mobile-first responsive design (PWA-ready)
- Works on all screen sizes: phone, tablet, desktop
- Large tap targets for accessibility (Barbara persona)

---

## Should Have — Important but not launch-blocking

### 12. Challenge Discovery
- Browse public challenges by category (fitness type, duration, popularity)
- Search challenges by name or tag
- "Trending Challenges" section on home page

### 13. Streak Tracking
- Personal streak counter (consecutive days with activity logged)
- Streak badges at milestones (7, 14, 30, 60, 100 days)
- Streak protection: miss 1 day without breaking streak (Pro feature)

### 14. Challenge End & Results
- Automatic challenge completion at end date
- Final rankings and results page
- Completion certificate/badge for all finishers
- Winner celebration (special badge, confetti animation)

### 15. Email Notifications
- Welcome email on sign-up
- Challenge invitation emails
- Weekly activity digest
- Unsubscribe from all non-essential emails

---

## Could Have — Nice to have, post-launch

### 16. In-App Cosmetics Shop
- Avatar customization items (hats, frames, accessories)
- Badge design packs (themed — fire, nature, space)
- Challenge themes (seasonal, holiday)
- Celebration effects (custom confetti, sounds)
- Priced at $0.99-2.99 each

### 17. Corporate Team Features
- Company workspace with admin dashboard
- Team-vs-team challenge mode
- Wellness activity reports (exportable)
- Branded challenges with company logo
- Self-serve setup at $2/user/month

### 18. Social Sharing
- Share challenge results to Instagram Stories, Twitter, Facebook
- "Powered by SprintFit" watermark on shared images
- Challenge invitation cards optimized for social media preview (Open Graph tags)

### 19. Friend System
- Add friends by username or invite link
- Friends list with activity status
- Create challenges with friends quickly

### 20. Advanced Stats
- Personal analytics dashboard: activity trends, calories estimated, challenge win rate
- Progress charts (weekly, monthly)
- Year-in-review summary

---

## Won't Have (Yet) — Explicitly out of scope for MVP

- **Wearable integration** (Fitbit, Apple Watch, Garmin) — manual logging only for MVP
- **GPS tracking / route mapping** — not competing with Strava on this
- **Workout plans / exercise libraries** — we're challenge-first, not training-plan-first
- **Video content / guided workouts** — keep it simple, no media hosting costs
- **Chat / messaging between users** — social feed reactions are enough for MVP
- **Payment processing / Stripe integration** — MVP is free-tier only; Pro paywall is a "coming soon" gate
- **Native mobile apps** — PWA first; native apps are post-validation
- **AI features** — no AI coaching, recommendations, or personalization for MVP
- **Multi-language support** — English only for MVP
- **Offline mode / service worker** — online-only for MVP
