# WordForge — Visual Design Direction

**Phase 4 completed:** 2026-02-17

---

## Concept & Aesthetic

**WordForge** should feel like a premium, modern word game — not a browser app, not a mobile clone. Think: NYT Games' clean confidence meets the fire and craft metaphor of a forge. The aesthetic is warm, focused, and satisfying — the feeling of letters clicking into place and words catching fire.

**Design references:**
- NYT Wordle — clean minimal typography, monospace letter tiles
- Duolingo (2024 redesign) — friendly, warm, game-feeling without being childish
- Letterboxd — dark mode option with sophisticated type
- Dribbble "word game UI" inspiration — satisfying tile animations

**Overall feel:** Clean, focused, slightly warm. Not sterile (don't copy Wordle's gray monotone). Not childish (not the primary color primary school feel). The forge metaphor allows amber and warm slate tones.

---

## Color Palette

### Primary Colors
| Name | Hex | Usage |
|------|-----|-------|
| Forge Amber | `#F59E0B` | Primary CTA, combo highlight, timer warning |
| Deep Amber | `#D97706` | Hover states, active tiles |
| Forge Orange | `#EA580C` | Timer danger (last 15s), invalid word flash |

### Neutrals
| Name | Hex | Usage |
|------|-----|-------|
| Ink | `#1C1917` | Primary text |
| Slate | `#44403C` | Secondary text |
| Stone | `#78716C` | Placeholder, disabled text |
| Parchment | `#FAFAF9` | Page background (light) |
| Tile White | `#FFFFFF` | Letter tile background |
| Border | `#E7E5E4` | Tile borders, dividers |

### Semantic Colors
| Name | Hex | Usage |
|------|-----|-------|
| Valid Green | `#10B981` | Valid word submission |
| Combo Gold | `#F59E0B` | Combo multiplier (same as Forge Amber) |
| Invalid Red | `#EF4444` | Invalid word flash |
| Streak Fire | `#F97316` | Streak counter background |

### Extended Tailwind Config
```js
amber: {
  forge: '#F59E0B',
  deep: '#D97706',
  orange: '#EA580C',
},
stone: {
  ink: '#1C1917',
  slate: '#44403C',
  mid: '#78716C',
  parchment: '#FAFAF9',
}
```

---

## Typography

### Font Pairing
- **Heading font:** [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) — elegant serif for logo/wordmark and page titles. Conveys heritage, craft, and language depth.
- **Body + UI font:** [DM Sans](https://fonts.google.com/specimen/DM+Sans) — clean, modern, highly legible at small sizes. Used for all labels, buttons, and descriptions.
- **Monospace/Score font:** [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — used exclusively for scores, letter tiles, and timer display. Gives the numeric readout a precision feel.

### Type Hierarchy
| Element | Font | Size | Weight | Color |
|---------|------|------|--------|-------|
| Wordmark | Playfair Display | 28px | Bold | Ink |
| Page title (h1) | Playfair Display | 24px | Semibold | Ink |
| Letter tile | JetBrains Mono | 22px | Bold | Ink |
| Timer | JetBrains Mono | 36px | Bold | Forge Amber → Orange |
| Score display | JetBrains Mono | 48px | Black | Ink |
| Body text | DM Sans | 14px | Regular | Slate |
| Button label | DM Sans | 14px | Semibold | White / Ink |
| Toast / hint | DM Sans | 12px | Medium | Stone |

---

## Logo & Brand Mark

**Wordmark:** "WordForge" in Playfair Display Bold. The "W" gets a subtle anvil-fire visual treatment (inline SVG component).

**Mark concept:** A stylized "W" that suggests both a letter and an anvil's silhouette. Can be used as favicon and share image header.

**Color:** Forge Amber on dark backgrounds, Ink on light backgrounds.

**Logo SVG:** Custom inline React component `<Logo />` — never emoji, never icon fonts.

---

## Iconography

**Icon library:** [Lucide React](https://lucide.dev/) — clean, consistent outline icons

Key icons used:
- `Timer` — countdown timer
- `Flame` — streak counter
- `Share2` — share results
- `Trophy` — leaderboard
- `Info` — tutorial / help
- `X` — dismiss / close
- `CheckCircle2` — valid word confirmation
- `XCircle` — invalid word feedback
- `ChevronRight` — navigation

**No emojis used as UI icons** — emojis only in the share text output (player-facing text content, not UI).

---

## Letter Tile Design

The forge grid is the hero UI element. Tiles must feel:
- **Tactile** — slight shadow, hover lift effect
- **Readable** — large JetBrains Mono characters
- **Reactive** — clear selected/unselected/used states

```
States:
- Default: white bg, stone border, ink text, subtle shadow
- Hovered: amber-50 bg, amber-300 border, slight scale(1.05)
- Selected (in current word): amber-100 bg, amber-400 border, amber text
- Used (submitted in previous word): stone-100 bg, stone-300 border, stone text (dimmed)
- Invalid flash: red-50 bg, red-400 border (200ms then reset)
```

---

## Key Visual Moments

### 1. Combo Animation
When a combo is detected, the score display shows:
- "+N pts" float animation in amber (scales up, fades out)
- "COMBO x1.5" badge slides in from the right in gold/amber
- Subtle screen pulse (2px amber glow on game area for 300ms)

### 2. Timer Urgency
- 90-60s: Timer is amber/normal
- 60-15s: Timer pulses gently, shifts to deep amber
- 15-0s: Timer is forge orange, pulses faster, progress bar animates urgency

### 3. Valid Word Pop
- Word tiles in the "current word" area pop into the "used words" list with a brief scale animation
- Score digit animates (count-up for 300ms)
- Check icon slides in briefly next to added word

### 4. Results Reveal
- Score counts up from 0 to final over 1.5s (Framer Motion staggered count)
- "You beat X%" badge slides in after score settles
- Words in breakdown stagger in from left
- Share button pulses gently to draw attention

---

## Illustrations & Custom SVGs

| Usage | Description |
|-------|-------------|
| Logo | Playfair wordmark + stylized anvil W mark |
| EmptyLeaderboard | Anvil with "No scores yet — play today's puzzle!" |
| GameComplete | Letter tiles forming "GREAT!" with sparkles |
| ErrorState | Broken anvil / "Something went wrong" |
| 404 Page | Letters FORGE falling apart → 404 wordplay |
| Share card | Generated image: score, word count, grid art |

---

## Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| Mobile (375px) | 3×4 forge grid (3 tiles per row), stacked timer + score above |
| Tablet (768px) | 4×3 forge grid, score and used words side by side |
| Desktop (1280px) | 4×3 grid centered, used words panel to the right |

Mobile is the primary experience — 60%+ of players will be on phone.

---

## Motion & Micro-interactions

- **Framer Motion** for: tile tap feedback, score animations, results reveal, page transitions
- **CSS transitions** for: hover states, button hover, toast appearance
- **`prefers-reduced-motion`** respected — all animations fall back to instant or simple opacity fades
