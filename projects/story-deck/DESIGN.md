# Design Direction: StoryDeck

## Concept

**"A Magical Children's Bookshop, but interactive."**

StoryDeck should feel like walking into a warm, cozy independent bookshop — rich paper textures, warm golden light, illustrated storybook aesthetics. This is NOT a sterile SaaS product. It's a creative, joyful product for families. Every screen should feel like it belongs in a children's book illustration.

The key tension: the audience is **adults** (parents, grandparents) using the product for **children**. The UI must be sophisticated enough that parents trust it and understand it, but warm and whimsical enough that when children look over, they're delighted.

---

## Color Palette

### Primary Colors

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Primary | Story Amber | `#D97706` | CTAs, buttons, active states |
| Primary Dark | Deep Amber | `#92400E` | Hover on buttons, headings |
| Background | Parchment | `#FDF6E3` | Main page background — warm off-white |
| Surface | Cream | `#FAF0D0` | Cards, panels, elevated surfaces |
| Text | Inkwell | `#1C1008` | Primary text — near-black warm |
| Text Secondary | Sepia | `#6B4226` | Secondary text, captions |

### Accent Colors

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Accent 1 | Forest Green | `#2D6A4F` | "Read" views, nature branches, success states |
| Accent 2 | Adventure Blue | `#1E3A5F` | "Story in progress" indicators |
| Accent 3 | Rose Pink | `#C2185B` | "Choice" branch highlights, hover on options |
| Neutral | Aged Paper | `#E8D5B7` | Dividers, borders, inactive states |
| White | Pure White | `#FFFFFF` | Text on dark backgrounds, inverse elements |

### Tailwind Config Extension
```js
colors: {
  amber: {
    story: '#D97706',
    deep: '#92400E',
  },
  parchment: '#FDF6E3',
  cream: '#FAF0D0',
  inkwell: '#1C1008',
  sepia: '#6B4226',
  forest: '#2D6A4F',
  adventure: '#1E3A5F',
  rose: '#C2185B',
  aged: '#E8D5B7',
}
```

---

## Typography

### Font Pairing
- **Heading font:** [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) — elegant serif, editorial, storybook-like. Used for story titles, page headers, hero text.
- **Body font:** [Lato](https://fonts.google.com/specimen/Lato) — clean, warm, very readable sans-serif. Used for all body text, labels, UI elements.
- **Story text font:** [Merriweather](https://fonts.google.com/specimen/Merriweather) — traditional serif optimized for reading. Used inside story scenes for the actual narrative text.

### Installation (Vite/React via @fontsource)
```bash
npm install @fontsource/playfair-display @fontsource/lato @fontsource/merriweather
```

### Type Scale
- `text-5xl font-playfair` → Landing hero, major page titles
- `text-3xl font-playfair` → Section headers, story titles
- `text-xl font-playfair` → Card titles, sub-headers
- `text-base font-lato` → Body text, labels
- `text-sm font-lato` → Captions, helper text
- `text-lg font-merriweather` → Story scene text (wider line-height)

---

## Overall Aesthetic & Inspiration

### References
- **Storybird (RIP)** — warm illustrated aesthetic, story-first design
- **Readwise Reader** — clean reading experience with warm tones
- **Book Depository** — editorial, literary feel
- **Notion** — clean writing experience (for the editor)
- **Moleskine** — rich paper textures, literary brand identity

### Design Principles
1. **Warmth first** — every color, shadow, and texture should feel warm, not cold
2. **Story is the hero** — the actual story text should dominate, not the UI chrome
3. **Illustration everywhere** — illustrations replace icons wherever possible; no bare states
4. **Tactile** — subtle paper textures on backgrounds (CSS noise texture or SVG filter)
5. **Delight in transitions** — page turns should feel like turning book pages (CSS transform animation)

### CSS Texture
Apply a subtle paper grain texture to the parchment background:
```css
.paper-texture {
  background-image: url("data:image/svg+xml,%3Csvg...");
  /* or use CSS noise via filter: url(#noise) */
}
```

---

## Icon Style

- **Library:** Lucide React (`lucide-react`) — thin stroke icons, 1.5px stroke weight
- **Icon style:** Outline icons throughout — consistent, clean, literary
- **Usage:** Navigation, action buttons, status indicators
- **NO emojis** anywhere in the product — not in buttons, not in empty states, not in marketing

---

## Logo & Branding

### StoryDeck Logo
- A stylized **open book with branching paths** emerging from its pages — representing branching narrative
- The paths curve upward like a tree, also suggesting growth and possibility
- Color: Story Amber primary, with Inkwell text for the wordmark
- Typeface: Playfair Display Bold for wordmark

### Logo Variants
- Full wordmark: icon + "StoryDeck" text (horizontal)
- Icon only: for favicon, small spaces
- Dark variant: on Adventure Blue backgrounds

---

## Key Illustrations (All Custom SVG)

1. **HeroIllustration** — An open book with a child and parent leaning over it, with illustrated story elements emerging from the pages (a dragon, a castle, stars). Warm amber + forest green palette.

2. **BranchingTreeIllustration** — Visual explanation of how branching stories work — a tree of story nodes, used on the landing page "How it Works" section.

3. **EmptyStories** — First-time user has no stories: a cozy reading nook with an empty bookshelf, a candle, and the message "Your first story is waiting to be told."

4. **ExportSuccess** — After PDF export: a beautiful stacked book cover animation, as if the story became a real book on the shelf.

5. **StoryComplete** — End of a story branch read: a satisfied reader in an armchair with a book on their lap.

6. **NotFound** — 404 page: A map with X marks and "You've wandered off the story path..." with a signpost.

7. **ErrorState** — Something went wrong: a quill pen with a broken nib, dripping ink.

---

## PDF Export Design

The exported PDF is the product's most important visual element — it's what gets shared, printed, and kept.

**PDF Layout Specifications:**
- **Page size:** A5 (148mm × 210mm) — feels like a proper children's book
- **Cover page:**
  - Title (Playfair Display, large)
  - "A story by [Parent's name] & [Child's name]" (optional attribution)
  - Decorative border/frame illustration
  - Amber + cream color scheme
- **Story scenes:**
  - Each scene on its own page
  - Story text in Merriweather, large (14-16pt)
  - Choice branch arrows/decorations at choice points
  - Page numbers in sepia
- **Back cover:**
  - "Made with StoryDeck" (free — visible)
  - Just the bookshelf illustration (Pro — no watermark)
- **Implementation:** jsPDF + custom canvas rendering for covers; text rendering for scenes

---

## Loading & Interaction States

- **Loading skeleton:** Parchment-colored shimmer skeletons for story cards and editor
- **Button hover:** Story Amber buttons darken to Deep Amber + subtle lift (translateY(-1px) + shadow increase)
- **Page transitions:** Framer Motion — fade-in on route changes; story branches "slide in" from the right
- **Branch choice hover:** Each choice option gets a Forest Green left border on hover with background tint
- **Auto-save indicator:** Small animated quill pen icon + "Saving..." text (top right of editor)
- **PDF export progress:** Progress bar with animated book pages turning

---

## Responsive Design

### Mobile (primary use case for reading)
- **Single column** — story text takes full width
- **Large tap targets** on story choice buttons (48px minimum height)
- **Read view optimized for phones** — families read on phones; editor primarily on desktop

### Desktop (primary for authoring)
- **Two-column editor** — story tree on left, editor on right
- **Full-width preview mode** — when previewing, full-screen immersive reading experience

---

## Dark Mode

**Not in MVP.** The parchment aesthetic doesn't translate well to dark mode without significant redesign. Post-launch feature — Pro users might appreciate a "night reading mode."

---

## GDPR-Compliant Cookie Banner

- Appears at bottom of screen (not full-screen overlay)
- Two equal-prominence buttons: "Accept Non-Essential Cookies" + "Reject Non-Essential Cookies"
- Uses Story Amber for the accept button; neutral gray for reject
- No pre-checked boxes
- "Cookie preferences" link in footer for post-consent changes
