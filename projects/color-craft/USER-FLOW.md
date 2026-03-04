# User Flow: ColorCraft

## Critical Path: Landing → First Exported Palette (< 2 minutes)

### Screen 1: Landing Page
- Hero: large color palette visual (animated color swatch cards floating), gradient background
- Headline: "Beautiful Color Palettes. Made Together."
- Subheadline: "Generate, discover, and export palettes with built-in accessibility checking."
- CTAs:
  - **"Create a Palette"** (primary) → Generator page
  - **"Explore Palettes"** (secondary) → Community feed
- Quick preview: 3 recent trending palettes displayed as clickable cards
- "How It Works" section: Generate → Check Accessibility → Export
- "Trusted by X,XXX developers and designers"
- Footer: Privacy, About, Daily Palette

### Screen 2: Palette Generator
- **Top bar:** Mode toggle (Theory | Photo | Mood)
- **Center:** 5 color swatches (large, side-by-side)
  - Click swatch to open color picker (hue/saturation/lightness sliders)
  - Lock icon on each swatch (lock to preserve on regenerate)
  - Drag to reorder
- **Below swatches:** Color detail row per color (hex, RGB, HSL, copy buttons)
- **Controls bar:**
  - "Generate" button (randomize unlocked colors based on selected harmony)
  - Harmony dropdown (complementary, analogous, triadic, etc.)
  - Color count selector (3-8)
- **Right sidebar (desktop) / bottom sheet (mobile):**
  - **Accessibility tab:** Contrast matrix grid showing WCAG ratios for all pairs
  - **Export tab:** CSS vars, Tailwind, SCSS, JSON — copy or download
  - **Save tab:** Save to collection, publish to community

### Photo Mode
- Upload button → select image → preview with extracted color dots overlaid
- Extracted colors fill the swatches
- Adjust extraction (number of colors, vibrance, contrast)

### Mood Mode
- Text input: "Type a mood or keyword..."
- Tag suggestions: warm, cool, ocean, sunset, forest, minimal, retro, neon
- Results fill swatches based on mood-color mapping

### Screen 3: Community Feed
- **Header:** "Discover Palettes" + search bar
- **Filter bar:** Trending | New | Popular | Daily Palette
- **Tag filters:** Chips for moods/categories (warm, dark, pastel, etc.)
- **Palette cards:** Grid layout, each card shows:
  - 5 color bars with hex codes
  - Creator name + avatar
  - Like count + save count
  - Click → Palette detail page
- Infinite scroll

### Screen 4: Palette Detail
- Large palette display (full-width swatches)
- Color details for each color (all formats)
- Contrast matrix
- Export buttons
- Creator info
- "Remix" button → opens generator with these colors pre-loaded
- Like / Save to collection buttons
- Related palettes

### Screen 5: Profile / Collections
- User's published palettes
- User's saved collections (tabs/folders)
- Profile settings (display name, avatar, bio)
- Account management (delete account, export data)

### Screen 6: Daily Palette
- Today's palette (large display)
- "Share" button (copies image card to clipboard)
- Past daily palettes (calendar view)
- Try it → opens generator with daily palette loaded

### Screen 7: Privacy Policy
- Standard GDPR privacy policy

## Flow Diagram

```
Landing
├── "Create a Palette" → Generator
│   ├── Theory mode → Color wheel + harmony
│   ├── Photo mode → Upload → Extract
│   └── Mood mode → Keyword → Generate
│   ├── Check Accessibility → Contrast matrix
│   ├── Export → CSS/Tailwind/SCSS/JSON
│   └── Save → Collection / Publish to Community
├── "Explore Palettes" → Community Feed
│   └── Click palette → Detail → Remix / Export / Save
├── Daily Palette → View / Share
└── Auth → Profile → Collections
```

## Key UX Principles
- **Zero-friction start:** Generate a palette in one click, no account needed
- **Accessibility-first:** Contrast ratios visible by default, not hidden behind a menu
- **Copy-paste workflow:** One click to copy any color format or export block
- **Visual richness:** Large swatches, beautiful typography, smooth interactions
- **Progressive engagement:** Use → save → publish → build community
