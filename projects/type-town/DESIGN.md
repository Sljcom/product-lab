# Design Direction: TypeTown

## Visual Identity

TypeTown should feel like a **premium gaming product built for adults who take their craft seriously** — not a kid's learning game, not a corporate productivity tool. The aesthetic bridges:
- The clean, focused design of **Monkeytype** (dark mode, minimal, stats-forward)
- The social energy of **chess.com** (competitive, leaderboards, profile badges)
- The visual polish of **Vercel** and **Linear** (modern SaaS, thoughtful typography, dark/neutral palettes)

**Personality:** Precise, competitive, satisfying, slightly competitive. Like a mechanical keyboard — purposeful, premium, tactile.

---

## Color Palette

### Primary Dark Theme (default)
TypeTown is dark-mode first. The race environment needs to be distraction-free with strong contrast on the text.

```
Background:        #0F0F13  (near-black with subtle blue tint)
Surface:           #1A1A24  (card backgrounds, panels)
Surface elevated:  #242432  (modals, dropdowns, hover states)
Border:            #2E2E42  (subtle borders)
```

### Typography Colors
```
Text primary:      #F2F2F7  (off-white — easier on eyes than pure white)
Text secondary:    #8A8AA8  (muted — labels, captions, timestamps)
Text muted:        #55556A  (very muted — disabled states, placeholders)
```

### Accent Colors
```
Primary accent:    #7C6DFA  (vibrant indigo-purple — brand color, CTAs, active states)
Accent hover:      #9584FB  (lighter on hover)
Accent muted:      #2D2660  (subtle tinted backgrounds)

Success green:     #22D3A0  (correct typed text, accuracy %, winner highlight)
Error red:         #F06292  (incorrect typed text — soft pink-red, not harsh)
Warning amber:     #F5A623  (30s left in timed mode, streak warnings)
```

### Player Colors (race progress bars — each racer gets a unique color)
```
Player 1: #7C6DFA  (indigo — usually the current user)
Player 2: #22D3A0  (teal-green)
Player 3: #F06292  (rose)
Player 4: #F5A623  (amber)
Player 5: #60A5FA  (sky blue)
Player 6: #C084FC  (purple)
Player 7: #34D399  (emerald)
Player 8: #FB923C  (orange)
```

### Light Mode (optional toggle — less important, dark is primary)
```
Background:        #FAFAFA
Surface:           #FFFFFF
Border:            #E5E7EB
Text primary:      #111827
Text secondary:    #6B7280
Primary accent:    #6C5CE7
```

---

## Typography

### Heading Font: **Space Grotesk**
- `@fontsource/space-grotesk`
- Modern, geometric, slightly technical feel — perfect for a precision-focused product
- Used for: page titles, WPM display, player names, race results
- Weights: 500 (medium), 600 (semibold), 700 (bold)

### Body Font: **Inter**
- `@fontsource/inter`
- The industry standard for clean readable UI — also what Monkeytype and Linear use
- Used for: paragraphs, labels, metadata, settings text
- Weights: 400 (regular), 500 (medium)

### Monospace Font: **JetBrains Mono**
- `@fontsource/jetbrains-mono`
- Used exclusively for: the typing race text (the text users type), code snippet passages, WPM/accuracy numbers
- The racing text MUST be monospace — each character takes the same width, making error position predictable
- Weights: 400 (regular), 700 (bold)

### Type Scale (Tailwind extensions)
```
text-4xl+  → 3rem / 48px  → WPM display on results screen
text-3xl   → 1.875rem / 30px → Page hero titles
text-2xl   → 1.5rem / 24px → Section headers
text-xl    → 1.25rem / 20px → Card titles, race text size
text-base  → 1rem / 16px → Body text, labels
text-sm    → 0.875rem / 14px → Captions, metadata
text-xs    → 0.75rem / 12px → Timestamps, micro-labels
```

---

## Overall Aesthetic

### References
1. **Monkeytype.com** — The gold standard for modern typing game aesthetics. Dark mode, minimal chrome, smooth animations. We match this quality bar.
2. **Linear.app** — The precision and polish of a well-funded B2B tool but applied to consumer product design. Subtle gradients, confident typography.
3. **Chess.com (Dark theme)** — How to make competitive data (ratings, streaks, leaderboards) feel exciting rather than clinical.

### Key Visual Principles
- **Dark mode first** — the race environment is the hero; everything else is supporting chrome
- **Typography IS the design** — in a typing game, the text is the product. JetBrains Mono for race text must be pristine.
- **Speed motifs without cliché** — avoid racecar/car imagery (that's Nitro Type for kids). Instead: precision, trajectory, momentum.
- **Indigo-purple as brand color** — distinctive from blue (TypeRacer) and green (Monkeytype)
- **Micro-interactions everywhere** — progress bars animate smoothly, correct keystrokes pulse green, race start countdown has weight
- **Performance-first design** — no heavy images in the race interface; keep the race screen loading near-instantly

---

## Logo & Wordmark

**Concept:** "TT" monogram as a simple, geometric logomark — two bold Ts that form a subtle racing lane or side-by-side typing motion.

**Wordmark:** "TypeTown" in Space Grotesk 700 — the `Type` portion in `text-primary` (#F2F2F7), the `Town` portion in accent indigo (#7C6DFA). Subtle gradient on the wordmark is acceptable.

**Favicon:** The "TT" monogram on a dark #0F0F13 background.

**Implementation:** React SVG component `<TypeTownLogo />` with size prop.

---

## Iconography

**Primary library:** Lucide React (`lucide-react`)
- Consistent line icons throughout the UI
- Stroke width: 1.5 (default Lucide)
- Size: 20px (ui), 16px (inline), 24px (featured)

**Key icons to use:**
- `Zap` — speed/WPM
- `Trophy` — leaderboard, results
- `Users` — multiplayer rooms
- `Clock` — timer, daily challenge
- `Share2` — speed card sharing
- `Lock` — Pro features
- `BarChart2` — stats dashboard
- `Target` — accuracy
- `ChevronRight` — progress arrows
- `Copy` — copy to clipboard

**Never use emoji as icons.** If Lucide doesn't have what we need, create a custom SVG component.

---

## Custom SVG Illustrations

These must be built as inline React SVG components (not images):

1. **RaceFinishIllustration** — used on race results screen for 1st place finish; abstract finish line with motion lines; indigo-purple palette
2. **EmptyRoomIllustration** — used when a room has 0 players and user is waiting; a simple chair + keyboard graphic; muted surface colors
3. **DailyChallengeBadge** — circular badge SVG for completing the daily challenge; fire/streak motif
4. **SpeedCardBackground** — decorative SVG pattern used as background in the shareable speed card; subtle grid/circuit pattern in brand colors
5. **404Illustration** — keyboard with a missing key; text: "You're in the wrong room."

---

## Race Interface Design

The race screen is the core product. Design principles:

### Text Display
- JetBrains Mono, text-xl (20px), line-height 1.8
- Neutral #8A8AA8 for untyped text
- Success green #22D3A0 for correctly typed characters
- Error red #F06292 for incorrectly typed characters (with subtle shake animation on error)
- Current character: white #F2F2F7 with blinking cursor SVG

### Progress Bars
- One bar per racer, full width of the race container
- Animated with `framer-motion` spring physics (not CSS transition — feels alive)
- Each bar is a thin 8px-height bar with the player's color
- Player avatar (colored circle + initial) on the right side of the bar, moves with progress
- Bar fills from left to right as player progresses through the text

### Race Results Card (Shareable Speed Card)
Dimensions: 1200×630px (Open Graph / Twitter Card standard)
- Dark background with subtle `SpeedCardBackground` SVG pattern
- Large WPM number centered in Space Grotesk 700, accent indigo
- "TypeTown" wordmark in top-left
- Player username, accuracy, time, rank
- Bottom strip: TypeTown brand color gradient
- "Try it yourself" CTA text

---

## Animation & Motion

**Library:** `framer-motion` for significant animations, CSS transitions for micro-interactions

Key animations:
- **Race start countdown:** 3-2-1-GO with scale + fade animations (full-screen overlay)
- **Progress bars:** Spring-physics animation on each character typed (`framer-motion`)
- **Results reveal:** WPM number counts up from 0 → final WPM (satisfying)
- **Speed card:** Subtle parallax tilt on hover (CSS transform)
- **Keypress feedback:** Correct key → brief green pulse; error → red shake (CSS)
- **Page transitions:** Subtle fade between pages (framer-motion AnimatePresence)

---

## Tailwind Config Extensions

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      brand: {
        bg:       '#0F0F13',
        surface:  '#1A1A24',
        elevated: '#242432',
        border:   '#2E2E42',
        accent:   '#7C6DFA',
        'accent-hover': '#9584FB',
        'accent-muted': '#2D2660',
        success:  '#22D3A0',
        error:    '#F06292',
        warning:  '#F5A623',
        text:     '#F2F2F7',
        'text-secondary': '#8A8AA8',
        'text-muted': '#55556A',
      }
    },
    fontFamily: {
      sans:  ['Inter', 'system-ui', 'sans-serif'],
      heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
      mono:  ['JetBrains Mono', 'monospace'],
    },
    borderRadius: {
      'xl2': '1rem',
      '2xl2': '1.25rem',
    },
    boxShadow: {
      'glow': '0 0 20px rgba(124, 109, 250, 0.3)',
      'glow-success': '0 0 20px rgba(34, 211, 160, 0.3)',
    }
  }
}
```
