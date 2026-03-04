# Feature Planning: StoryDeck (MoSCoW)

## Must Have (MVP Core)

### Story Builder
- **Create story** — title + opening scene text + author byline
- **Add branch point** — at any point in the text, writer can create a "choice" with 2 options (text labels)
- **Add branch content** — each choice leads to a new scene that the writer writes
- **Story tree** — unlimited depth branches (choose path 1 → write content → add new choices)
- **Continue later** — story auto-saved, can return and add more branches
- **Preview mode** — reader view: see the story as a child would experience it (click choices, follow path)
- **3 story free limit** + **5 page (scene) limit per story on free tier** — upgrade prompts at limits

### PDF Export
- **Export as PDF** — renders the story in a beautiful book layout with:
  - Cover page: title + author + illustration
  - Each scene: text + path choice buttons (shown as decorative elements)
  - Back cover: "Made with StoryDeck" (watermark on free, removed on Pro)
- **jsPDF** — client-side PDF generation (no server cost)
- **Free tier**: 1 watermarked PDF export per month
- **Pro**: unlimited export, no watermark, high-res

### Sharing
- **Share story link** — generate a read-only URL for the story (anyone with link can read/choose)
- **Read view** — beautiful reading experience for the shared link (no account needed to read)

### Authentication
- **Parent-only accounts** — email + password; COPPA-safe (no child accounts)
- **Age gate** — "By signing up, you confirm you are 18+" on signup

### GDPR / Privacy
- Cookie consent banner (Accept / Reject)
- Privacy policy
- Account deletion
- Data export (JSON of all stories)

---

## Should Have (Pro / V1.1)

- **Unlimited stories** (Pro removes 3-story limit)
- **Unlimited pages/scenes per story** (Pro removes 5-scene limit)
- **Premium illustration themes** — 5+ visual styles for PDF export (cozy, adventure, fantasy, sci-fi, minimal)
- **Story library** — organized view of all stories with creation date, completion status
- **Story continuation prompts** — "You left off here: [scene title]. Continue?"
- **"Request chapter"** — share link where the reader can vote on what choice to make (sends notification to author)

---

## Could Have (V2)

- **Collaboration** — invite a co-author to add branches to your story
- **Print ordering** — integrate with Lulu/Printify to order a physical printed book
- **Story templates** — starter stories with pre-written opening scenes (adventure, mystery, fairy tale)
- **Voice narration** — record audio for each scene (read-along feature)
- **Classroom accounts** — teacher + multiple student access
- **StoryDeck community** — browse published public stories (with explicit parent opt-in)

---

## Won't Have (MVP)

- AI-generated story content — explicitly not an AI product
- Video or audio within stories
- Real-time collaboration
- In-app purchases for story assets
- Community/social feed
