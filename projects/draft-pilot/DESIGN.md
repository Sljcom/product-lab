# Visual Design: DraftPilot

## Aesthetic & Mood
- **Personality:** Minimal, focused, literary — like a writer's studio, not a dashboard. Calm but intelligent.
- **Inspiration:**
  - **iA Writer** — extreme minimalism, the text IS the interface, focus mode
  - **Bear Notes** — warm typography, clean sidebar, prose-first design
  - **Hemingway Editor** — color-coded sentence highlighting (but modernized)
- **Target feeling:** Users should feel focused and empowered. "I'm in control of my writing. I can see exactly what to improve." No overwhelm — the metrics are helpful, not distracting.

## Color Palette

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Primary | Ink Blue | #1E40AF | Headings, active sidebar item, CTA buttons, links |
| Primary Light | Ink Blue 50 | #EFF6FF | Selected state backgrounds, hover |
| Primary Dark | Ink Blue 900 | #1E3A5F | Active states, pressed buttons |
| Background | Paper | #FEFCE8 | Editor background — warm, like paper. Optional; default white also fine |
| Surface | White | #FFFFFF | Sidebar, modals, cards |
| Text Primary | Charcoal | #1F2937 | Editor text, headings |
| Text Secondary | Slate 500 | #64748B | Metrics labels, timestamps, secondary text |
| Border | Slate 200 | #E2E8F0 | Sidebar border, input borders |
| Easy (sentences) | Emerald 100 | #D1FAE5 | Easy-to-read sentence highlighting |
| Moderate (sentences) | Amber 100 | #FEF3C7 | Moderate sentence highlighting |
| Hard (sentences) | Rose 100 | #FFE4E6 | Hard sentence highlighting |
| Very Hard (sentences) | Rose 200 | #FECDD3 | Very hard sentence highlighting |
| Passive Voice | Violet 100 | #EDE9FE | Passive voice highlighting |
| Adverb | Blue 100 | #DBEAFE | Adverb highlighting |
| Success | Emerald 600 | #059669 | Good metrics, targets met |
| Warning | Amber 500 | #F59E0B | Metrics approaching limits |
| Error | Rose 600 | #E11D48 | Metrics above limits |

**Dark mode overrides:**
| Role | Hex (Dark) |
|------|-----------|
| Background | #0F172A (Slate 900) |
| Surface | #1E293B (Slate 800) |
| Text Primary | #F1F5F9 (Slate 100) |
| Text Secondary | #94A3B8 (Slate 400) |
| Border | #334155 (Slate 700) |
| Easy highlight | #064E3B (Emerald 900, subtle) |
| Moderate highlight | #78350F (Amber 900, subtle) |
| Hard highlight | #881337 (Rose 900, subtle) |

**Why these colors?** The warm paper background and ink blue primary create a literary, writer-friendly feel — not a tech dashboard. Sentence highlighting uses pastel backgrounds that are visible but not jarring (you'll read through them, not be distracted by them).

## Typography
- **Editor Font:** Literata — a beautiful variable serif designed for reading AND writing. Feels literary without being stodgy. Used for the writing area only.
- **UI Font:** Inter — clean, readable, professional. Used for sidebar, buttons, labels.
- **Mono Font:** JetBrains Mono — used for statistics, word counts, metric numbers.
- **Installation:** `npm install @fontsource-variable/literata @fontsource-variable/inter @fontsource/jetbrains-mono`
- **Type Scale:**
  - Editor text: 18px / 1.8 line-height (generous for readability)
  - Sidebar headings: 14px / font-semibold / uppercase tracking-wide
  - Sidebar metrics: 28px / JetBrains Mono / font-bold (big, scannable numbers)
  - Sidebar labels: 12px / font-medium / slate-500
  - Landing page headings: 48px / Literata / font-bold

## Iconography
- **Library:** lucide-react
- **Style:** Outline (consistent, minimal — matches the literary aesthetic)
- **Size conventions:** sm=14px (sidebar labels), md=18px (buttons), lg=24px (landing page)
- **Key icons:**
  - FileText → document
  - BarChart3 → metrics/stats
  - Eye → readability
  - Type → typography/font
  - AlertTriangle → warnings
  - CheckCircle → goals met
  - Download → export
  - Settings → settings
  - Moon/Sun → theme toggle
  - Plus → new document
  - Copy → copy to clipboard

## Visual Elements
- **Logo:** "DraftPilot" wordmark in Literata italic with a subtle pencil/quill SVG icon. Clean, literary.
- **Illustrations:** Minimal line-art style with ink blue accents. Used sparingly — only landing page hero and empty editor state. Not cartoon-ish. Think elegant book illustrations.
- **Border radius:** `rounded-lg` (8px) for sidebar panels, `rounded-md` (6px) for buttons, `rounded-sm` (4px) for inline badges.
- **Shadows:** Almost none. The editor should feel flat and focused. Only subtle shadows on modals and dropdowns.
- **Spacing:** Generous in the editor (wide margins, tall line-height), compact in the sidebar (dense information display).

## Key Screens

1. **Landing Page:** Hero with a live mini-editor demo showing text being typed and metrics updating. Headline: "Write better. See your style in real-time." Below: 3-4 feature cards (readability, passive voice, sentence complexity, privacy). Pricing section. Footer.

2. **Editor (Main Screen):** Full-width editor area (left 65-70% on desktop) with metrics sidebar (right 30-35%). Editor has top toolbar: document title, export button, settings gear. Text area fills the screen. Highlighted sentences have colored backgrounds. Sidebar shows: readability grade (big number), reading ease, passive voice %, adverb count, sentence count, avg sentence length.

3. **Metrics Detail View:** Click any metric in the sidebar to expand it with more detail. E.g., clicking "Passive Voice: 18%" expands to show each passive voice sentence listed, with suggestions.

4. **Empty State:** When editor is empty, show a centered illustration of a quill pen + "Start writing or paste your text." Subtle animated cursor blink.

5. **Error / 404:** Minimal — spilled ink illustration. "This page got lost in the draft. Head back to the editor."
