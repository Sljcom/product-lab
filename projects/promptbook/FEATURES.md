# Promptbook — Feature Planning (MoSCoW)

## Must Have (MVP Core — Launch Blockers)

### 1. Prompt Library (Core CRUD)
- Create a prompt: title, body text (the actual prompt), optional description
- Edit, delete, duplicate a prompt
- View all prompts in a clean list/grid layout
- Keyboard shortcut: Cmd/Ctrl+N to create new prompt

### 2. One-Click Copy
- Single "Copy" button on each prompt card — copies body text to clipboard
- Visual feedback: button turns to a check for 1.5 seconds
- This is the killer feature. It must be instant and feel great.

### 3. Search
- Instant full-text search across all prompt titles and bodies
- Filter by tag, AI model
- Keyboard shortcut: Cmd/Ctrl+K opens search modal
- Search results update as you type (no submit needed)

### 4. Tags & AI Model Tagging
- Add tags to each prompt (custom tags)
- Pre-defined AI model tags: ChatGPT, Claude, Gemini, Midjourney, DALL-E, Runway, General
- Filter sidebar: click a tag or model to filter the library
- Tags shown as colored chips on each prompt card

### 5. Zero-Friction Free Tier (No Account)
- Save up to 50 prompts in localStorage (no account needed)
- Full search, tagging, copy functionality
- "Sync across devices" prompt to create account
- Data persists until browser cache cleared — this is clearly communicated

### 6. Account System (Email or Google SSO)
- Create account to sync prompts to cloud (Supabase)
- Sign in with Google (primary — one click) or email + password
- On account creation: all localStorage prompts migrate to cloud automatically
- Supabase Auth

### 7. CSV/JSON Import
- Import from a CSV or JSON file (from Notion export, Google Sheets, etc.)
- Detect column mapping (title, body, tags, model)
- Preview before import with ability to deselect rows
- This unlocks the power user segment (Marcus persona with 300 prompts)

### 8. JSON Export
- Export all prompts as JSON (for portability and backup)
- Filter export by tag (export just "Midjourney" prompts, for example)
- CSV export option

### 9. Public Prompt Profile (Optional)
- Users can make individual prompts public (toggle per prompt)
- Public profile URL: promptbook.io/[username]
- Shows all public prompts, filterable by tag/model
- Visitor can copy a public prompt with one click (and it offers to add to their library)

### 10. Pro Subscription — $4/month or $36/year
- Unlimited prompts (vs 50 free limit)
- Folder/collection organization (group prompts beyond tags)
- Stripe Checkout + Subscription

### 11. Privacy Policy & GDPR
- Cookie consent banner (equal Accept / Reject)
- Privacy policy page (/privacy)
- Analytics deferred until consent
- Account deletion with full data export first

---

## Should Have (Include If Time Allows)

### 12. Folder / Collection Organization
- Create named collections: "Blog Writing," "Code Review," "Midjourney Prompts"
- Move prompts into collections
- Collections shown in sidebar for quick filtering
- Pro feature (folders beyond tags)

### 13. Prompt Variables (Template System)
- Mark parts of a prompt as variables: `Write a [TONE] email about [TOPIC]`
- On copy: modal opens asking user to fill in variables before copying
- Makes prompts reusable across contexts without editing the saved version

### 14. Prompt Version History
- See previous versions of a prompt (last 5 edits)
- Restore a previous version
- Pro feature

### 15. Sharing via Link
- Generate a shareable link to a single prompt (public or time-limited)
- Recipient sees the prompt and can add it to their own library

---

## Could Have (Post-Launch)

### 16. Browser Extension (Chrome/Firefox)
- Save the current ChatGPT/Claude prompt to Promptbook with one click
- View and paste prompts from the extension without opening the web app
- Pro feature that creates daily habit and high retention

### 17. Teams Workspace
- Shared library for a team (up to 20 members)
- Admin/editor/viewer roles
- $15/user/month

### 18. AI Auto-Categorization
- When saving a new prompt, suggest tags based on content analysis
- Requires OpenAI API (cost) — optional feature, user can ignore suggestions

### 19. Prompt Effectiveness Rating
- Rate prompts 1-5 stars after using them
- Sort by rating to find your best prompts
- Personal quality signal

### 20. Public Marketplace (Prompt Packs)
- Verified creators sell curated prompt packs through Promptbook (70/30 split)
- Year 2 feature after community builds

---

## Won't Have (Explicitly Out of Scope for MVP)

- **Running prompts directly** (sending to ChatGPT API) — not our model. We're a library, not a runner. No API costs.
- **Built-in AI completion** — out of scope. Users paste prompts into their AI tools manually.
- **Real-time collaboration** on prompts (Google Docs-style) — Teams has shared library, not co-editing.
- **Prompt analytics / tracking** — which prompts you used, when — too invasive for MVP, privacy concerns.
- **Mobile app (Flutter)** — Web is primary. Mobile web should work well; native app is post-launch.
- **Native desktop app (Electron)** — unnecessary complexity for MVP.
- **API access** — developers can export JSON; full API is post-launch.
