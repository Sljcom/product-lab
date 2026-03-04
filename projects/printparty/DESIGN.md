# PrintParty — Design Direction

## Visual Identity Summary

PrintParty should feel like a **modern, joyful craft brand** — not a utility tool, not a generic SaaS. Think: the aesthetic of a beautifully designed greeting card company meets a clean web app. It's warm, playful without being childish, and clearly for grown-ups who are planning things for kids.

**Mood words:** Celebratory. Warm. Clean. Modern. Approachable. Trustworthy.

---

## Design Inspiration

1. **Rifle Paper Co.** — Warm, illustrated, premium-feeling yet accessible. How they use color and typography is aspirational for PrintParty's printed output quality.
2. **Framer.com landing page** — Clean, whitespace-heavy, confident. Shows that a tool can look premium without being sterile.
3. **Linear.app** — Crisp, intentional UI design. No visual clutter. Every element earns its place.
4. **Hey.com** — Warm product personality. Not cold SaaS. The brand has a point of view.

**What we're NOT:** BingoBaker (cluttered, cheap, 2010-era), Canva (corporate, template-y, impersonal).

---

## Color Palette

### Primary Brand Colors

```
Coral Punch (primary action color):
  #F4623A — buttons, CTAs, highlights, active states

Warm Ivory (background):
  #FEFAF5 — page background (warm white, not pure #FFFFFF)

Deep Charcoal (text/headings):
  #1C1917 — primary text, headings (warm dark, not pure black)
```

### Supporting Palette

```
Petal Pink (accent):
  #F9A8C9 — decorative accents, tags, badges (party vibes without being garish)

Sage Green (secondary):
  #7CAE8F — secondary buttons, success states, teacher-adjacent contexts

Sunshine Yellow (highlight):
  #FCD34D — star ratings, featured content, highlights

Sky Blue (info):
  #93C5FD — info states, educator-specific UI accents

Soft Peach (subtle backgrounds):
  #FDE8D8 — card backgrounds, subtle section separators
```

### Tailwind Config Extensions

```js
colors: {
  brand: {
    coral: '#F4623A',       // Primary CTA
    ivory: '#FEFAF5',       // Background
    charcoal: '#1C1917',    // Text
    pink: '#F9A8C9',        // Accent
    sage: '#7CAE8F',        // Secondary
    yellow: '#FCD34D',      // Highlight
    blue: '#93C5FD',        // Info
    peach: '#FDE8D8',       // Card bg
  }
}
```

**Palette reasoning:** Coral is energetic and celebratory — right for a party brand. The ivory background is warmer than white, which makes the overall feeling less clinical. The supporting palette gives us enough range for themed contexts (sage for teacher-focused UI, pink for party-focused UI).

---

## Typography

### Font Pairing

**Heading Font: Fraunces** (Google Fonts)
- A variable font with personality — slightly quirky, warmly editorial
- Used for: hero headline, section titles, printable headers
- Weight: 700 for display, 600 for subheadings
- Install: `@fontsource/fraunces`

**Body Font: DM Sans** (Google Fonts)
- Clean, modern, highly legible at small sizes
- Used for: body copy, UI labels, navigation, form inputs
- Weight: 400 (body), 500 (labels), 600 (UI emphasis)
- Install: `@fontsource/dm-sans`

**Mono Font: DM Mono** (Google Fonts)
- Used for: word lists, custom input display, the generated printable word lists
- Install: `@fontsource/dm-mono`

### Type Scale (Tailwind)

```
text-5xl (48px): Hero heading — "Beautiful party printables in seconds"
text-3xl (30px): Section headings
text-xl (20px): Card titles, feature names
text-base (16px): Body text
text-sm (14px): Labels, captions, secondary info
text-xs (12px): Footer, legal, watermark text
```

---

## Overall Aesthetic

### Web App Feel
- **Whitespace-forward** — let the printable previews breathe. The main canvas area should feel like a clean workspace.
- **Soft depth** — use subtle shadows on cards (`shadow-sm`, `shadow-md`). Avoid heavy box shadows.
- **Rounded corners** — `rounded-2xl` for cards, `rounded-xl` for inputs and buttons. Avoid sharp corners.
- **Warm neutrals** — never use pure white or pure black. Always use the brand ivory and charcoal.

### Micro-interactions
- Button hover: scale to 102% + coral gets 10% darker (`hover:bg-[#E0522A]`)
- Card hover: subtle lift (`hover:shadow-lg`, `transition-shadow duration-200`)
- Generator preview: fade-in on new render (`animate-fadeIn 0.3s ease`)
- Download button: success state shows a check icon for 2 seconds before resetting
- Input focus: coral ring (`focus:ring-2 focus:ring-brand-coral/50`)

### Loading States
- Preview loading: skeleton that matches the printable's grid shape (not a generic spinner)
- Bingo card skeleton: 5x5 grid of gray rounded squares
- Word search skeleton: rectangular grid of lighter gray
- Pack purchase: overlay on button with spinning icon + "Generating your pack..."

---

## Logo & Wordmark

### Concept
A wordmark logo: **"PrintParty"** in Fraunces (heading font) with a small SVG icon.

### Icon
A simple confetti-burst SVG — 5-6 scattered rectangles/dots at different angles, in the brand coral color, placed to the left of the wordmark. Feels celebratory, instantly communicates "party" without being childish.

```
[confetti SVG][PrintParty wordmark]
```

### Sizes
- Full logo: icon + wordmark (navbar, marketing pages)
- Icon only: favicon, loading indicator
- Wordmark only: printable footer watermark

### Logo SVG Component
Will be a React component: `<PrintPartyLogo size="md" variant="full" />`

---

## Icon Style

**Library:** Lucide React (`lucide-react`)
- Style: Outline (2px stroke)
- All icons at 20px (UI) or 24px (feature callouts)
- Consistent stroke-width: 1.5

**Never use emoji.** Icons only.

---

## Printable Visual Design (The Output)

The printables themselves must be as high-quality as the web UI. This is the core product experience.

### Typography on Printables
- Title: Fraunces Bold, 24-28pt
- Grid labels: DM Mono Regular, 10-12pt
- Footer watermark: DM Sans Light, 8pt (gray, bottom right)

### Theme Implementation (For Each Theme)
Each theme has:
1. **Accent color set** — primary + secondary (e.g., Minecraft: #5A7C3E + #8B6914)
2. **Header illustration** — a small SVG banner or motif (keep it clean, not clipart)
3. **Border pattern** — subtle repeating SVG pattern around the edge of the printable

### Auto-Generated vs. Premium Pack Difference
- **Auto-generated:** Clean typography-only design. Themed colors. Minimal decorative elements.
- **Premium pack:** Custom SVG illustrations at the header, richer decorative borders, "hand-crafted" feel. This is the quality gap that justifies $2.99.

---

## Empty States & Illustrations

### Landing Page Hero Illustration
- An isometric-style flat SVG showing a printed bingo card, word search sheet, and invitation floating in space with small confetti elements
- Colors: brand coral, ivory, peach, sage
- No photography — illustration only

### Generator Empty State (No Theme Yet)
- Friendly dotted outline where the preview will appear
- Simple SVG: a blank paper with a sparkle on it and a small arrow pointing to the input
- Caption: "Your printable will appear here"

### 404 Page
- SVG of a lost balloon floating up, with a crumpled printable on the ground below
- "Looks like this page floated away"
- Button: "Back to the generator"

### Dashboard Empty State (No Saved Lists)
- SVG of an empty clipboard with a plus icon
- "No saved word lists yet"
- Button: "Create your first list"

---

## GDPR / Cookie Consent Design

- **Cookie banner:** Fixed bottom bar (not a modal)
  - Background: `brand-charcoal`
  - Text: warm white
  - Two buttons — equally sized, side by side: [Accept Cookies] (coral) and [Reject Non-Essential] (outline, white text)
  - Both buttons must be visually equivalent in prominence
  - No pre-checked checkboxes, no dark patterns

---

## Design System Checklist

- [ ] Color palette defined in tailwind.config.ts
- [ ] @fontsource/fraunces installed
- [ ] @fontsource/dm-sans installed  
- [ ] @fontsource/dm-mono installed
- [ ] lucide-react installed
- [ ] framer-motion installed (page transitions + generator animations)
- [ ] Logo SVG component created
- [ ] Hero illustration SVG created
- [ ] Empty state SVG for generator
- [ ] 404 page SVG created
- [ ] Cookie consent component
- [ ] Tailwind roundness and shadow tokens defined
