# User Flow: StoryDeck

## Critical Path — Parent to First Shared Story PDF

The "aha moment": **a parent exports a PDF that looks like a real illustrated book, then shares it with family who are amazed.**

---

## Flow 1: Landing → Sign Up (New User)

### Screen 1: Landing Page (`/`)
- **Hero headline**: "Build a story together. Export a book to keep."
- **Sub-copy**: "Write branching adventures with your kids — then print them as a beautiful PDF."
- **Hero illustration**: Parent and child leaning over a glowing open book with story elements floating out
- **Primary CTA**: "Start for free — no download needed" → `/signup`
- **"How it works" section**: 3 steps with BranchingTree illustration:
  1. Write the opening scene
  2. Add choices — kids decide what happens
  3. Export as a beautiful PDF book
- **Sample story preview**: A demo read-only interactive story ("click the choices to try it")
- **Social proof**: "Families in 40+ countries have made stories together"
- **Pricing**: Free (3 stories, 10 scenes) vs Family Plan ($4.99/mo — unlimited + no watermark)

### Screen 2: Sign Up (`/signup`)
- Form: email + password + "I confirm I am 18 or older" checkbox (COPPA)
- Age gate explicitly stated: "StoryDeck is for parents and adults. Children use the app through your account."
- "Create my account" button
- Success → `/stories` with welcome modal

### Screen 3: Welcome Modal (first-time users only)
- Overlay with illustration (child's hand on a glowing door — story beginning)
- "Welcome to StoryDeck! Let's build your first story."
- 3-step visual guide: Write → Build choices → Export book
- "Start my first story" button → opens NewStoryModal

---

## Flow 2: Create a New Story

### Screen 4: Stories Dashboard (`/stories`)
**Empty state (first time):**
- EmptyStories illustration (cozy bookshelf, empty)
- "Your stories will live here" caption
- Large "Write your first story" button (Story Amber)

**With existing stories:**
- Grid of story cards (title, creation date, scene count, completion status)
- "New Story" button (top right)

### Screen 5: New Story Modal (inline modal)
- Input: Story title (e.g., "The Dragon in Dad's Garden")
- Textarea: Opening scene (the first few sentences)
  - Helper text: "Set the scene — where are we? Who is here? What's happening?"
  - Character counter (500 max)
- Input: First choice — Option A label (e.g., "Open the mysterious door")
- Input: First choice — Option B label (e.g., "Run and tell Mom")
- "Create story" button → goes to Editor at `/editor/:storyId`

---

## Flow 3: Build the Story in the Editor

### Screen 6: Story Editor (`/editor/:storyId`)
**Layout:** Two-panel on desktop; stacked on mobile

**Left Panel — Story Tree:**
- Visual tree of all nodes (scenes)
- Each node: scene excerpt + whether it has choices yet
- Leaf nodes (no children) highlighted — "needs more story"
- Click any node to select it for editing
- Active node highlighted in Story Amber

**Right Panel — Node Editor:**
- Title: "Scene" with node position in tree
- Textarea: Scene content (current text)
- Character counter
- If leaf node: two input fields for choice labels (Option A, Option B) — "Add a choice for your reader"
- "Add choice" button → creates 2 child nodes and selects the first one for editing
- Auto-save: saves on blur + every 30 seconds
- Auto-save indicator (quill icon + "Saved" / "Saving...")

**User journey (building the story):**
1. Parent writes opening scene content in right panel ✓ (pre-filled from creation)
2. Clicks "Add choice" → two new leaf nodes appear in the tree
3. Selects Choice A node → writes that branch's scene
4. Adds another choice if desired (deepen the tree)
5. Selects Choice B node → writes that branch's scene
6. Story tree grows — parent can go as deep as they want

**When to involve kids:**
- Parent writes while kids watch (or asynchronously writes first)
- Calls kids over to use **Preview Mode** to make choices
- Returns to editor to write the next scene based on what kids chose

---

## Flow 4: Preview Mode (Read the Story Interactively)

### Screen 7: Preview Page (`/editor/:storyId/preview`)
- Immersive full-screen reading experience
- Parchment background, Merriweather story text
- Scene text displayed
- Choice buttons at the bottom (if choices exist): large tappable buttons
- Back to start button (top left)
- "Exit preview" returns to editor

**This is the family interaction screen** — parent hands device to kids:
1. Kids read (or parent reads aloud)
2. Kids tap their choice
3. Story advances to that branch
4. Repeat until a leaf node (end of written path)
5. At leaf node: "The story continues soon..." — parent knows to write more

---

## Flow 5: Export as PDF

### Trigger Points (multiple)
- Button in the story editor toolbar: "Export as PDF book"
- Button on the story card in dashboard
- Prompt after completing a full branch

### Screen 8: Export Modal
- Preview of PDF cover (rendered in real-time)
- "Choose which path to export" — for branching stories, select which specific path to export as a linear book
  - OR "Export all paths as separate chapters"
- "Export as PDF" button → triggers client-side generation

**PDF Generation (client-side, 3-10 seconds):**
- Progress bar: "Building your book..." with animated page-turn icon
- Hidden `PDFRenderer` div renders each scene in the correct format
- `html2canvas` captures each page
- `jsPDF` assembles the book
- Download triggers automatically ("StoryDeck-DragonInDadsGarden.pdf")

### Screen 9: Export Success
- ExportSuccess illustration (book appearing on a shelf)
- "Your book is ready to print!"
- Sharing copy: "Share the magic — send this to grandparents, print it, keep it forever"
- Share buttons: Copy link | WhatsApp | Email
- "Export another story" → back to dashboard

---

## Flow 6: Share Story Link (Read-Only)

### Story Settings (in editor toolbar)
- Toggle: "Make story public (share with anyone)"
- When enabled: generates `storydeck.app/read/[slug]`
- Copy link button

### Screen 10: Public Read View (`/read/:slug`)
- No login required
- Same immersive reading experience as Preview Mode
- "Made with StoryDeck" footer banner (links back to landing page)
- CTA: "Make your own story — it's free" (viral growth driver)

---

## Flow 7: Upgrade to Family Plan

### Trigger Points
- 3rd story created: "You've used all your free stories. Upgrade to write unlimited stories."
- 10th scene created: "This story is getting long! Upgrade to add unlimited scenes."
- PDF export (2nd time in a month): "Upgrade to export without watermark + unlimited exports."

### Screen 11: Upgrade Page (`/upgrade`)
- Monthly ($4.99/mo) vs Annual ($39.99/yr — save 33%) toggle
- Feature comparison list
- Stripe Checkout on click (hosted by Stripe)
- After payment: Supabase webhook updates `subscription_tier = 'pro'`
- Redirect to dashboard with "You're a Family Plan member!" success toast

---

## Flow 8: Settings & GDPR

### Screen 12: Settings Page (`/settings`)
- Change display name
- Change email / password
- **Export your stories**: Downloads JSON file with all story data
- **Delete account**: Confirmation modal → "This will permanently delete all your stories. Type DELETE to confirm." → removes all data → redirects to landing

---

## Navigation Structure

```
/                          → Landing page (public)
/signup                    → Create account
/login                     → Sign in
/stories                   → Dashboard: list user stories (protected)
/editor/:storyId           → Story editor (protected)
/editor/:storyId/preview   → Preview mode (protected)
/read/:slug                → Public read view (no auth)
/upgrade                   → Pricing page (public)
/settings                  → Account settings (protected)
/privacy                   → Privacy policy (public)
/*                         → 404 — NotFoundPage
```

---

## Aha Moment Timeline

| Step | Target Time |
|------|-------------|
| Land on homepage | 0:00 |
| See sample interactive story demo | 0:45 |
| Click "Start for free" | 1:00 |
| Complete signup | 1:45 |
| Welcome modal dismissed | 1:55 |
| Fill in story title + opening scene + first choices | 3:30 |
| Call kids over to Preview Mode | 4:00 |
| Kids make choices — first family interaction | 5:00 |
| Write 2-3 more scenes | 12:00 |
| Export first PDF | 13:00 |
| **AHA MOMENT: "This looks like a real book!"** | 13:30 |
| Share PDF to family WhatsApp | 14:00 |
| Grandparent reaction — return to build more | Next day |

Total time to aha moment: **under 15 minutes on first session.** Emotional payoff continues for days/weeks as the story grows.

---

## Error & Edge Cases

| Scenario | Handling |
|----------|----------|
| Free tier limit (3 stories) | Inline UpgradePrompt on "New Story" click |
| Free tier limit (10 scenes) | Inline UpgradePrompt when trying to add scene 11 |
| Browser doesn't support jsPDF export | Warning: "PDF export works in Chrome, Firefox, and Safari. Use a modern browser." |
| Story shared link (read view) — story deleted | "This story is no longer available" page with CTA to create their own |
| Network error while auto-saving | "Couldn't save — check your connection. Your work is safe in draft." |
| Very long story tree (50+ nodes) | Tree view becomes scrollable; performance should still be fine (all client-side) |
| Empty choice labels | Validation: "Add a label for each choice before continuing" |
