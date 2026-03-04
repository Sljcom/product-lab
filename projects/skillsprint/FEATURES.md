# Feature Plan: SkillSprint

## Must Have (MVP Launch Blockers)

1. **Sprint Catalog & Browser** — Users browse available skill sprints organized by category (Finance, Cooking, Home Repair, Car Care, Health & First Aid, Social Skills). Each sprint shows: title, description, estimated duration (1-4 weeks), difficulty (beginner/intermediate), number of cards, and a preview card. Categories have icons and colors for quick scanning.

2. **Daily Card Session** — The core learning experience. Each session presents 5-8 flashcard-style learning cards followed by 2-3 quiz questions. Cards support: text + image content, step-by-step instructions, "flip" reveal (front: question/prompt, back: answer/explanation), and "Got it" / "Need more practice" self-assessment. Sessions take 5 minutes or less.

3. **Spaced Repetition Engine** — Cards marked "Need more practice" resurface in future sessions at increasing intervals (1 day, 3 days, 7 days, 14 days). Cards marked "Got it" move to mastered. The algorithm ensures users actually retain knowledge, not just see it once. Sprint progress depends on mastering cards, not just viewing them.

4. **Gamification System** — XP earned per completed card (5 XP) and quiz (10 XP). Daily streak counter (consecutive days with at least one session). Level system based on total XP (Level 1-50+). Sprint completion badges. Weekly XP target with visual progress ring. Streak freeze (1 free per week, additional via Pro).

5. **User Authentication** — Email/password + Google OAuth via Supabase Auth. Account creation is optional — users can start a session without signing up (anonymous mode) but must create an account to save progress. Frictionless onboarding.

6. **Progress Dashboard** — Visual overview of all active and completed sprints. Shows: current streak count, total XP, level, sprints in progress (with % completion), completed sprints (with date), next session due time. Weekly progress chart (sessions per day over last 7 days).

7. **Free Tier Limits** — Free users: 3 active sprints at a time. Can complete and archive sprints to start new ones. Ads shown between sessions (not during learning). Upgrade prompt when attempting to start a 4th sprint.

8. **Sprint Content System** — Each sprint consists of: metadata (title, category, difficulty, estimated duration), a sequence of learning cards (order matters), quiz cards interspersed at intervals, and a completion summary. Content stored as JSON in the database. Initial launch with 15-20 curated sprints across 5-6 categories.

9. **Responsive Design** — Mobile-first (primary use case: phone during commute/break). Card swiping on mobile. Desktop layout with centered card view. PWA support (installable, offline-capable for current session).

10. **Privacy Policy Page** — Required GDPR page at `/privacy`. Clear explanation of data handling, analytics consent, no data selling.

11. **Cookie Consent** — GDPR-compliant consent banner. Essential cookies only without consent. Analytics deferred until opt-in.

## Should Have (Important, Not Blocking)

1. **Skill Tree Visualization** — Visual skill tree showing unlocked, in-progress, and locked sprints per category. Branches show prerequisites (e.g., "Knife Skills" before "Advanced Cooking Techniques"). Satisfying unlock animations.

2. **Quiz Variety** — Multiple quiz formats: multiple choice, true/false, fill-in-the-blank, match pairs, order steps. More engaging than just multiple choice.

3. **Social Features — Streak Sharing** — Share streak milestones and sprint completions to social media ("I just completed 'Personal Finance 101' on SkillSprint!"). Generates shareable card images.

4. **Push Notifications (PWA)** — Daily reminder at user's preferred time: "Time for your 5-minute sprint!" Streak-at-risk warnings: "Don't lose your 14-day streak!"

5. **Sprint Reviews & Ratings** — Users rate completed sprints (1-5 stars). Reviews help other users choose sprints. Ratings influence sprint ordering in the catalog.

6. **Offline Mode (PWA)** — Cache current sprint's cards for offline learning. Sync progress when back online. Critical for commuters and areas with poor connectivity.

7. **Pro Subscription (Stripe Checkout)** — $3.99/mo or $29.99/yr via Stripe Checkout. Unlocks: unlimited active sprints, all categories, ad-free experience, streak freeze. Settings page for managing subscription. Required for revenue validation.

8. **Settings & Account Management** — Notification preferences, daily reminder time, account management (change email, change password, delete account, export data). GDPR data rights compliance.

## Could Have (Post-Launch)

1. **Community Content Creation** — Users create and submit custom sprints. Review/approval process before publishing. Incentivize with XP bonuses for popular community sprints.
2. **Leaderboards** — Weekly/monthly leaderboards by XP earned. Friends leaderboard (connect with friends). Category-specific leaderboards.
3. **Learning Insights** — Detailed analytics: strongest/weakest categories, retention rate per sprint, time spent learning, recommended next sprints based on gaps.
4. **Team/Family Plans** — Family accounts with shared progress visibility. Team plans for workplaces (onboarding new employees with life skills).
5. **Sprint Packs** — Themed sprint bundles (e.g., "New Apartment Essentials" = home repair + cooking + budgeting). Good for gift cards.
6. **AI-Assisted Content** — AI generates draft sprint content from topics/sources, human editors review and polish. Reduces content creation cost.
7. **Accessibility Features** — Text-to-speech for cards, high contrast mode, dyslexia-friendly font option.

## Won't Have (Explicitly Out of Scope)

1. **Video Lessons** — SkillSprint is card-based, not video-based. Videos are YouTube's territory. Cards are faster, more structured, and work offline.
2. **Live Classes** — No instructor-led sessions. Self-paced only.
3. **Professional Certifications** — No certificates or credentials. This is practical learning, not credentialing.
4. **Social Network Features** — No profiles, follows, feeds, or messaging. Learning first, social second. Streaks and leaderboards are the only social elements.
5. **Native Mobile App** — Web-first PWA. Native apps (Flutter) only if demand warrants post-launch.
6. **B2B/Enterprise Features** — Consumer-only. No LMS, no admin dashboards, no SCORM compliance. If B2B demand emerges, it's a separate product.
