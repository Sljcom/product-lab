# Features: VoiceJournal (MVP)

> Phase 4 — 2026-02-16

---

## MoSCoW Feature Prioritization

### Must Have (MVP Core — Launch Blockers)

These features ARE the product. Without any one of them, VoiceJournal doesn't deliver its core value proposition.

1. **Voice Recording & Transcription**
   - Record voice notes up to 5 minutes via browser microphone
   - Real-time transcription using browser-based Whisper (WASM) for free tier
   - Whisper API for premium tier (higher accuracy, faster processing)
   - Audio playback alongside transcription for verification
   - Manual edit capability for transcription corrections

2. **AI-Formatted Journal Entries**
   - Transform raw transcription into clean, readable journal entry
   - Auto-paragraph based on topic shifts
   - Smart punctuation and capitalization
   - Remove filler words (um, uh, like) while preserving voice
   - Timestamp and date for each entry

3. **Automatic Mood Detection**
   - Analyze transcription text for emotional tone
   - Categorize into primary emotions: happy, sad, anxious, calm, angry, excited, grateful, nostalgic, stressed, neutral
   - Display mood as colored tag on entry
   - Free tier: basic mood tag (single emotion)
   - Premium: detailed mood analysis (multiple emotions, intensity scale)

4. **Mood Dashboard**
   - Weekly mood chart (7-day bar/line chart showing mood trends)
   - Monthly mood calendar (color-coded grid)
   - Most common moods display
   - Free tier: current week only
   - Premium: full history + monthly view + AI-generated weekly insights

5. **Entry Management**
   - List view of all entries (reverse chronological)
   - Search entries by text content
   - Filter by mood, date range
   - Delete entries
   - Custom tags (premium)

6. **User Authentication**
   - Sign up / sign in with email + password
   - Google OAuth sign-in
   - Session management
   - Free tier limits enforcement (3 entries/week)

7. **Landing Page**
   - Clear value proposition ("Journal by speaking")
   - Feature showcase with visual examples
   - Pricing section (Free vs Premium)
   - CTA to sign up
   - Mobile-responsive

8. **Privacy & GDPR Compliance**
   - Cookie consent banner (Accept/Reject equally visible)
   - Privacy policy page (/privacy)
   - Terms of service page (/terms)
   - Account deletion with data purge
   - Data export (JSON format)
   - Consent state storage and management
   - Analytics deferred until consent given

9. **Responsive Mobile-First Design**
   - Optimized for phone screens (primary use case: recording on the go)
   - Touch-friendly recording controls
   - Large record button, easy one-hand use
   - Tablet and desktop layouts that scale up gracefully

10. **PWA Basics**
    - Installable on home screen (manifest.json)
    - Offline-capable entry viewing (cached entries)
    - App-like navigation (no browser chrome when installed)

### Should Have (Post-Launch Priority)

11. **Encrypted Cloud Sync**
    - Sync entries across devices for premium users
    - End-to-end encryption (entries encrypted client-side before upload)
    - Conflict resolution for simultaneous edits

12. **Weekly AI Insight Reports**
    - Premium feature: AI-generated weekly summary
    - "You talked about work stress 5 times this week, mostly on Monday and Tuesday"
    - Mood pattern recognition and trend analysis
    - Delivered in-app and optionally via email

13. **Streak Tracking & Reminders**
    - Daily journaling streak counter
    - Configurable daily reminder notification (time of day)
    - Streak badges (7 days, 30 days, 100 days, 365 days)

14. **Export to PDF/Markdown**
    - Export individual entries or date ranges
    - PDF with formatted layout
    - Markdown for portability
    - JSON already in MVP (data export requirement)

15. **Entry Prompts**
    - Gentle prompts for when users don't know what to say
    - "How was your day?", "What are you grateful for?", "What's on your mind?"
    - Randomized or user-selected

### Could Have (Future — Post-Traction)

16. **Therapist Integration Pack**
    - Shareable mood reports formatted for therapy sessions
    - Therapist referral program
    - One-time purchase ($9.99)

17. **Yearly Review**
    - AI-generated "Year in Review" with mood trends, key moments, growth
    - One-time purchase ($2.99) or included in premium

18. **Multi-Language Support**
    - Whisper supports 90+ languages — leverage this
    - UI localization for top markets

19. **Voice Tone Analysis**
    - Beyond text sentiment: analyze actual voice characteristics (pitch, pace, energy)
    - Requires audio processing — more complex

20. **Family/Sharing Plans**
    - Share a premium subscription with up to 3 family members
    - Each person has fully private journals

### Won't Have (Explicitly Out of Scope for MVP)

- ~~Social features / sharing journals with others~~ (privacy-first positioning)
- ~~AI chat / conversational journaling~~ (Rosebud's territory; we're voice-first, not chat-first)
- ~~Native mobile apps~~ (PWA first; native can come later if traction warrants)
- ~~Video journaling~~ (scope creep; voice is the differentiator)
- ~~Third-party integrations~~ (Notion, Obsidian, etc. — post-launch via export)
- ~~Collaborative journals~~ (personal journaling only)
- ~~Offline recording with sync~~ (too complex for MVP; require internet for now)
- ~~Custom AI models~~ (use existing APIs; train custom models only if scale warrants)
