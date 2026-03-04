# Promptbook — Design Direction

## Visual Identity Summary

Promptbook should feel like **Bear meets Linear** — the warmth and simplicity of Bear notes combined with the precision and confidence of Linear's dark-mode developer tool. It's a tool for people who care about their craft (whether that craft is writing, coding, or creating). The aesthetic communicates: *sophisticated, calm, focused, fast*.

**Mood words:** Focused. Clean. Dark. Calm. Precise. Warm but minimal.

---

## Design Inspiration

1. **Bear (bear.app)** — Beautifully simple note-taking. Warm, human, minimal. The kind of app you feel good opening.
2. **Linear.app** — Dark mode mastery. Fast, keyboard-first, no visual clutter. Everything has intention.
3. **Raycast** — Command-K search perfection. Instant results, beautiful UI, power user joy.
4. **Craft Docs** — Clean typography, great content-first layout, no distractions.

**What we're NOT:** Notion (too complex), Google Docs (utilitarian), AIPRM (ugly developer tool), PromptBase (marketplace, not library).

---

## Color Palette

### Dark Mode Primary (Default)

```
Background (deepest):        #0F0E11   — near-black with purple undertone
Surface (cards/panels):      #1C1A22   — slightly lighter, elevated surfaces
Border/divider:              #2D2B36   — subtle separators
Muted text:                  #6B6680   — secondary labels, placeholders
Body text:                   #C4BDD4   — readable but not harsh white
Heading text:                #F0EBF8   — bright-ish lavender-white
```

```
Accent Violet (primary action):  #8B5CF6   — buttons, active states, links
Accent Violet hover:             #7C3AED   — darker on hover
Accent Violet light:             #C4B5FD   — text links, chips, secondary accents
Success green:                   #10B981   — copy success checkmark, saved state
Warning amber:                   #F59E0B   — limit warnings, caution states
Error red:                       #EF4444   — error states
```

### Light Mode (Secondary — toggle available)

```
Background:    #FAFAF9   — warm off-white
Surface:       #FFFFFF   — cards
Border:        #E5E0F0   — light purple-gray
Body text:     #3B354A   — warm dark purple-gray
Accent:        #7C3AED   — same violet, still works on light
```

### Tailwind Config Extensions

```js
colors: {
  pb: {
    bg:         '#0F0E11',
    surface:    '#1C1A22',
    border:     '#2D2B36',
    muted:      '#6B6680',
    body:       '#C4BDD4',
    heading:    '#F0EBF8',
    violet:     '#8B5CF6',
    'violet-dark': '#7C3AED',
    'violet-light': '#C4B5FD',
    success:    '#10B981',
    warning:    '#F59E0B',
    error:      '#EF4444',
  }
}
```

**Palette reasoning:** Violet is the AI space's accent color (purple/violet dominates Anthropic, OpenAI, Midjourney branding) — using it signals familiarity to AI users. The dark background reduces eye strain during long work sessions and matches the "developer/power user" aesthetic.

---

## Typography

### Font Pairing

**Heading/Brand Font: Space Grotesk** (Google Fonts)
- Geometric, modern, slightly technical — fits a tool for AI power users
- Used for: logo, hero heading, section titles, prompt titles
- Weight: 700 (display), 600 (subheadings), 500 (UI labels)
- Install: `@fontsource/space-grotesk`

**Body Font: Inter** (Google Fonts)
- The gold standard for UI clarity. Legible at all sizes, works in dark mode.
- Used for: prompt body text, UI copy, descriptions, settings
- Weight: 400 (body), 500 (labels), 600 (emphasis)
- Install: `@fontsource/inter`

**Mono Font: JetBrains Mono** (Google Fonts)
- Used for: prompt body text in the editor (prompts ARE code for AI)
- Weight: 400 regular
- Install: `@fontsource/jetbrains-mono`

### Type Scale

```
text-4xl (36px): Hero heading
text-2xl (24px): Section headings
text-xl (20px): Card titles, modal headers
text-base (16px): Prompt body text, body copy
text-sm (14px): Tags, labels, metadata
text-xs (12px): Footer, timestamps, secondary info
```

---

## Overall Aesthetic

### Layout Philosophy
- **Two-pane layout for the app:** Sidebar (tags/filters) on the left, Prompt library on the right — like a email client or notes app
- **No wasted space** — compact cards, dense information, power user-friendly
- **Keyboard-first design:** Cmd+K search, Cmd+N new prompt, arrow keys navigate library

### Visual Design
- **Cards:** `rounded-xl`, `border border-pb-border`, `bg-pb-surface` — clean, separated
- **No heavy shadows** in dark mode — use border instead of shadow for elevation
- **Accent color sparingly** — violet is for actions and active states only, not decoration
- **Monospace font for prompt bodies** in preview — emphasizes that prompts are precise technical documents

### Micro-interactions
- Copy button: instant visual feedback (green checkmark, 1.5s)
- Search: results filter as you type (< 50ms — feels instant)
- New prompt modal: slides in from right (framer-motion, 200ms ease)
- Card hover: subtle `bg-pb-border/30` background tint
- Sidebar tags: active tag gets violet left border accent

### Loading States
- Library initial load: skeleton cards (3 placeholder card shapes, pulsing)
- Search with no results: animated empty state illustration
- Import in progress: progress bar with number of prompts processed

---

## Logo & Wordmark

### Concept
**"Promptbook"** in Space Grotesk Bold, with a compact book-open icon SVG.

### Icon
A simple SVG: an open book shape where the "pages" are replaced by two cursor/prompt arrows (`>`). Evokes both a book (library) and a CLI prompt (AI context).

```
[ >_ ] Promptbook
```

Where `>_` is the icon — a minimalist terminal-prompt shape inside a rounded square, in violet.

### Logo Component
`<PromptbookLogo size="md" variant="full" />` — icon + wordmark
Available variants: full (icon + text), icon-only (for favicon), wordmark-only

---

## Icon Style

**Library:** Lucide React (`lucide-react`)
- Style: Outline (1.5px stroke)
- Size: 16px (compact UI), 20px (standard), 24px (feature callouts)
- Color: `pb-muted` by default, `pb-violet` for active/interactive states

---

## Empty States & Illustrations

### Library Empty State (No Prompts Yet)
- SVG: a floating book with pages blowing in wind, with a small AI sparkle icon
- Text: "Your prompt library is empty"
- Subtext: "Save your best AI prompts so you never re-type them again"
- CTA: [+ Add your first prompt]

### Library Empty State (No Search Results)
- SVG: a magnifying glass over an empty page
- Text: "No prompts match '[search term]'"
- Subtext: "Try a different search or add a new prompt"

### Public Profile Empty (No Public Prompts)
- SVG: a library shelf with books but no visible titles
- Text: "No public prompts yet"

### 404 Page
- SVG: a floating prompt card with `404` as the prompt title
- Text: "This prompt doesn't exist"
- Sub: "Or maybe it does, just in another dimension"
- CTA: "Back to my library"

---

## GDPR / Cookie Consent Design

- **Cookie banner:** Slide-up from bottom, not full-screen modal
  - Dark background (`bg-pb-surface`, `border-t border-pb-border`)
  - Text: body color, readable
  - Two equally-sized buttons: [Accept All] and [Reject Non-Essential]
  - Both buttons: same size, same prominence — `outline` style for reject, `filled violet` for accept
  - Small link to Privacy Policy

---

## Design System Checklist

- [ ] pb color palette in tailwind.config.ts (dark mode default, light mode variant)
- [ ] @fontsource/space-grotesk installed
- [ ] @fontsource/inter installed
- [ ] @fontsource/jetbrains-mono installed
- [ ] lucide-react installed
- [ ] framer-motion installed
- [ ] Logo SVG component (icon + wordmark)
- [ ] Library empty state illustration
- [ ] Search no-results illustration
- [ ] 404 page illustration
- [ ] Cookie consent component (slide-up, equal buttons)
- [ ] Dark mode as default (light mode toggle in settings)
