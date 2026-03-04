# Visual Design Direction: PaletteSnap

## Brand Personality

**In one word:** Confident.

PaletteSnap is for people who don't know design but need to look like they do. The app itself must feel like proof that it works — beautiful, intentional, professional. It should feel like a design-savvy friend helping you, not a SaaS tool overwhelming you with options.

**Personality traits:**
- Warm (not cold tech)
- Approachable (not designer-gatekeeping)
- Confident (not playful/childlike)
- Elegant simplicity (not minimal to the point of boring)

---

## Color Palette

The app's own color system must model good branding — it IS the product demo.

### Core Palette

```
Primary:   Ink Plum      #2D1B69   (deep purple-indigo — confidence, creativity)
Secondary: Coral Bloom   #F06449   (warm coral-orange — energy, approachability)
Accent:    Golden Hour   #F5C842   (warm yellow — highlight, aha moment)
Neutral 1: Canvas        #FAF8F5   (warm off-white — background)
Neutral 2: Ash           #6B6B6B   (medium grey — body text, secondary UI)
Neutral 3: Obsidian      #1A1A2E   (deep navy-black — headings, primary text)
Surface:   White Paper   #FFFFFF   (card/panel background)
Border:    Fog           #E8E4DF   (subtle warm-tinted border)
```

### Usage Rules
- **Ink Plum** — primary CTA buttons, active states, brand logo accent
- **Coral Bloom** — secondary CTAs, hover accents, pricing highlights
- **Golden Hour** — the "aha moment" accent: extracted palette success state, Pro badge, free tier highlight strip
- **Canvas** — page background (not pure white — too stark for a design tool)
- **Obsidian** — headings, primary text (not pure black — too harsh)
- **Ash** — body text, descriptions, labels
- **Fog** — card borders, dividers, input borders

### Tailwind Config Extensions
```js
// tailwind.config.js
colors: {
  plum: {
    50: '#F0EDF9',
    100: '#D9D0F0',
    500: '#5B3FB5',
    600: '#4A2FA3',
    700: '#3A2390',
    900: '#2D1B69', // PRIMARY
  },
  coral: {
    400: '#F07B65',
    500: '#F06449', // SECONDARY
    600: '#D94F35',
  },
  golden: {
    400: '#F7D460',
    500: '#F5C842', // ACCENT
    600: '#D9AE2A',
  },
  canvas: '#FAF8F5',
  obsidian: '#1A1A2E',
  ash: '#6B6B6B',
  fog: '#E8E4DF',
}
```

---

## Typography

### Font Pairing

**Heading Font: DM Serif Display** (`@fontsource/dm-serif-display`)
- Elegant, warm serif — connotes quality and craft without being stuffy
- Used for: hero headline, section headers, feature names, brand card title
- Weight: 400 (the only weight available — use size for hierarchy)
- Style: Italic variant available for emphasis

**Body Font: DM Sans** (`@fontsource/dm-sans`)
- Clean, geometric sans-serif — modern and highly readable
- Used for: body text, UI labels, descriptions, button text, input fields
- Weights: 300 (light body), 400 (regular), 500 (medium/UI labels), 700 (bold/headings)

**Mono Font: JetBrains Mono** (`@fontsource/jetbrains-mono`)
- Used exclusively for: CSS code snippets, hex codes in exports, code preview
- Weight: 400, 700
- Styled with `bg-plum-50 text-plum-900 rounded px-1 py-0.5`

### Type Scale (Tailwind)
```
text-5xl (3rem/48px) — Hero headline (DM Serif Display)
text-3xl (1.875rem/30px) — Section headers (DM Serif Display)
text-xl (1.25rem/20px) — Card titles, feature headers (DM Sans 500)
text-base (1rem/16px) — Body text (DM Sans 400)
text-sm (0.875rem/14px) — Labels, captions (DM Sans 400)
text-xs (0.75rem/12px) — Metadata, tiny labels (DM Sans 300)
```

### Leading & Spacing
- Hero headline: `leading-tight` (1.25)
- Body: `leading-relaxed` (1.625)
- UI labels: `leading-none` (1)

---

## Overall Aesthetic

### Reference Inspirations
1. **Stripe** — confidence through simplicity; generous white space; text-first hierarchy
2. **Loom** — warm landing page energy; approachable without being childlike
3. **Typewolf** — typography-forward; the fonts ARE the design statement
4. **Linear** — subtle gradients, shadow depth, precision without coldness

### Aesthetic Principles

**1. The palette IS the hero.**
The brand card preview (right panel on the results page) must look like something you'd want to frame. The output must visually demonstrate "this is what good branding looks like." Use generous shadows, clean borders, and real font rendering.

**2. Warm white space.**
Use `canvas` (#FAF8F5) instead of pure white for backgrounds. This creates a paper-like warmth that's appropriate for a design tool.

**3. Depth through shadow, not borders.**
Prefer `shadow-md` and `shadow-lg` over thick border outlines. Cards should lift off the page.
```css
/* Card shadow */
box-shadow: 0 4px 24px rgba(45, 27, 105, 0.08), 0 1px 4px rgba(0,0,0,0.04);

/* Hover shadow */
box-shadow: 0 8px 32px rgba(45, 27, 105, 0.14), 0 2px 8px rgba(0,0,0,0.06);
```

**4. The gradient accent.**
The hero section has a very subtle radial gradient using Ink Plum behind the upload zone — just enough to signal "this is where the magic happens" without being garish.
```css
background: radial-gradient(ellipse 80% 60% at 50% -20%, rgba(45,27,105,0.06) 0%, transparent 70%);
```

**5. Coral CTAs stand out.**
Primary action buttons use Coral Bloom — it pops against the warm canvas background. Ink Plum is used for links and secondary actions. Golden Hour is used for "FREE" badges and highlights.

---

## Logo Concept

**Name:** PaletteSnap

**Wordmark:** "PaletteSnap" set in DM Serif Display italic + DM Sans bold combo
- "Palette" in DM Serif Display, regular, Obsidian
- "Snap" in DM Sans, 700, Ink Plum (or Coral Bloom)

**Icon Mark (inline SVG component):**
- A minimalist camera aperture icon with 4 color dot accents (coral, plum, golden, sage)
- Represents both "photo upload" and "color extraction" in one symbol
- 4 small circles arranged in a 2×2 grid inside a rounded square — like a color palette grid + a viewfinder
- Used as favicon, OG image, loading state, and in the nav

**SVG Logo component location:** `src/components/Logo.tsx`

---

## Iconography

**Library: Lucide React** (`lucide-react`)
- Default for all UI icons (upload, download, copy, settings, close, check, etc.)
- Use `size={20}` or `size={16}` — never larger than 24px in UI; only hero illustrations use larger
- Stroke width: 1.5 (default Lucide) — feels lighter and more elegant than 2.0

**Never use emojis** as icons or decorative elements.

**Common icons:**
- Upload: `Upload` or `ImagePlus`
- Download: `Download`
- Copy: `Copy`
- Settings: `Settings2`
- Color swatch: custom SVG component (not in Lucide)
- Font preview: `Type` or `ALargeSmall`
- Save: `Bookmark`
- Delete: `Trash2`
- Check/success: `CheckCircle2` in Golden Hour
- Error: `AlertCircle` in Coral

---

## Illustration Style

**Approach: Minimal geometric SVG compositions**
- Flat, layered shapes using the brand palette
- No outlines/strokes on illustration shapes (filled only)
- Subtle use of opacity to create depth: 20%, 40%, 60%, 80% fills stacked
- Think: abstract color blocks + a small representational element (camera, brush, swatches)

**Illustrations needed:**
1. **Hero image** — abstract shapes suggesting a photo → color extraction → brand card flow (arrows made of gradient dots)
2. **Empty state (no kits saved)** — gentle illustration of a blank canvas with color dots floating nearby
3. **404 error** — colorful abstract "404" with scattered color swatches
4. **Success state (kit downloaded)** — small checkmark with color burst

**All illustrations:** inline SVG React components in `src/components/illustrations/`

---

## Component Design Patterns

### Buttons
```tsx
// Primary CTA
className="bg-coral-500 hover:bg-coral-600 text-white font-medium px-6 py-3 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"

// Secondary
className="bg-white hover:bg-gray-50 text-obsidian border border-fog font-medium px-6 py-3 rounded-xl transition-all duration-200"

// Ghost / link style
className="text-plum-700 hover:text-plum-900 font-medium underline-offset-4 hover:underline"
```

### Cards
```tsx
className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(45,27,105,0.08)] border border-fog p-6 hover:shadow-[0_8px_32px_rgba(45,27,105,0.12)] transition-shadow duration-300"
```

### Upload Zone
```tsx
className="border-2 border-dashed border-plum-100 hover:border-plum-300 bg-plum-50/30 rounded-3xl p-12 text-center transition-all duration-300 cursor-pointer hover:bg-plum-50/60"
// On drag over: border-coral-400 bg-coral-50/40
```

### Color Swatch Components
- Custom component (not Lucide icon)
- Rounded square with hex code below in JetBrains Mono
- Role label above in DM Sans text-xs uppercase tracking-wider
- Click to copy hex code → shows `CheckCircle2` briefly

### Input Fields
```tsx
className="w-full border border-fog bg-white rounded-xl px-4 py-3 text-obsidian placeholder:text-ash focus:outline-none focus:ring-2 focus:ring-plum-200 focus:border-plum-400 transition-all"
```

### Brand Card (the output)
- 1200×900px canvas (16:9-ish)
- Background: Canvas (#FAF8F5)
- Top section: Brand name in DM Serif Display 48px
- Middle: 5 color swatches with hex codes in JetBrains Mono
- Bottom: Typography sample ("Aa Bb Cc" + sample sentence in heading/body fonts)
- Logo mark in top-left corner (small PaletteSnap icon)
- Footer: "Created with PaletteSnap" in Ash color, DM Sans 12px
- Shadow treatment: very subtle drop shadow for "card on table" effect

---

## Animation & Motion

**Library: CSS transitions + Framer Motion** (for page-level transitions only)

**Rules:**
- Page transitions: 200ms ease-out fade + subtle slide up (8px)
- Upload zone: on drag hover, border color + background animates (300ms ease)
- Processing state: color swatches fill in left-to-right (staggered, 100ms per swatch)
- Brand card: fades in over 400ms when results render (feels like polaroid developing)
- Button hover: 200ms shadow + bg color transition
- Swatch hover: 150ms scale(1.05) — subtle "pop"
- Copy success: `CheckCircle2` replaces `Copy` icon for 1.5 seconds, then reverts

**No** excessive animations, bouncing, or attention-grabbing effects.

---

## Dark Mode

**Decision: No dark mode at launch.** The brand card preview must look its best, and managing dark mode for the canvas-rendered brand card adds significant complexity. The warm Canvas (#FAF8F5) background is intentional and the baseline experience. Can be added post-launch.

---

## Responsive Breakpoints

- Mobile first (375px+)
- sm: 640px — 2-column preset tags
- md: 768px — split panel layout on results screen (controls left, preview right)
- lg: 1024px — full desktop layout with generous white space
- xl: 1280px — max-width container constraint kicks in, content stays centered

**Max content width:** 1280px with `mx-auto px-4 sm:px-6 lg:px-8`
