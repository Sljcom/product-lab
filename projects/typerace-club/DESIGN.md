# TypeRace.club — Visual Design Direction

> Phase 4 Output | Date: 2026-02-17

---

## Design Philosophy

TypeRace.club should feel like the product that Monkeytype would build if it added social features — beautiful, minimalist, typographic-first. The aesthetic is **dark, focused, and premium** — like a high-end mechanical keyboard product page crossed with a competitive eSports platform. Every design choice should reinforce the feeling of speed, precision, and community.

**Reference products for design direction:**
- Monkeytype (monkeytype.com) — clean typographic focus, dark mode default, minimal chrome
- Linear (linear.app) — dark interface, perfect spacing, premium B2B feel
- Chess.com Dark Mode — competitive game with a mature, serious aesthetic
- Vercel Dashboard — information density done right, clean data presentation

---

## Color Palette

### Primary — Ink Dark (Background & Surfaces)
The app is dark-first. Dark backgrounds reduce eye strain during long typing sessions and feel premium.

```
Background:     #0E0F13   (near-black with a blue-gray warmth)
Surface:        #161820   (cards, panels)
Surface Raised: #1E2029   (elevated elements, modals)
Border:         #2A2D3A   (subtle dividers, card borders)
Border Light:   #363A4F   (interactive element borders, hover states)
```

### Accent — Electric Violet (Brand Color)
Violet reads as fast, precise, and slightly unconventional — not a generic blue or green. It stands out in the competitive gaming space without feeling childish.

```
Accent:         #7C3AED   (primary CTA buttons, active states, links)
Accent Bright:  #8B5CF6   (hover state on accent, highlights)
Accent Muted:   #4C1D95   (subtle backgrounds behind accent text)
Accent Glow:    rgba(124, 58, 237, 0.15)  (glow/shadow effects on accent elements)
```

### Semantic Colors
```
Success:        #10B981   (correct characters, race completion, streak maintained)
Error:          #EF4444   (incorrect characters, error states)
Warning:        #F59E0B   (streak at risk, approaching limits)
Info:           #3B82F6   (informational tooltips, neutral badges)
```

### Text
```
Text Primary:   #F1F2F6   (headings, body, primary labels)
Text Secondary: #9CA3AF   (secondary labels, metadata, captions)
Text Muted:     #6B7280   (placeholders, disabled states)
```

### Race-Specific Colors
Critical to the typing experience:
```
Text Correct:    #10B981   (correctly typed characters — green, satisfying)
Text Error:      #EF4444   (incorrectly typed — must be fixed, red)
Text Current:    #7C3AED   (current cursor position — accent color underline)
Text Ahead:      #4B5563   (text not yet reached — slightly dimmer)
```

---

## Typography

### Font Pairing

**Headings — Space Grotesk**
- Package: `@fontsource/space-grotesk`
- Weights: 400, 500, 600, 700
- Characteristics: Modern geometric sans-serif with slight quirk. Feels techy and fresh.
- Use for: h1–h4, navigation labels, score displays, leaderboard ranks

**Body — Inter**
- Package: `@fontsource/inter`
- Weights: 400, 500
- Use for: body text, descriptions, labels, form fields

**Racing Text — JetBrains Mono**
- Package: `@fontsource/jetbrains-mono`
- Weights: 400, 500
- Characteristics: Monospaced with excellent character disambiguation — critical for accurate typing.
- Use for: the actual race text, code snippets in Dev Mode

### Race Text Specs
JetBrains Mono at 22px, line-height 1.8. Large enough to read clearly, monospaced so cursor position is predictable.

---

## Overall Aesthetic

**"Dark Precision"** — A minimal, information-dense dark UI that celebrates typography and speed. Think: a premium keyboard brand's website meets a competitive gaming platform. No clutter. Every element earns its place.

### Key Principles
1. **Typography is the product** — the race text is the visual centerpiece
2. **Dark by default** — dark mode is the primary experience
3. **Precision over decoration** — subtle state-change animations, not distracting flourishes
4. **Status is prominent** — WPM, streak count, rank always visible at a glance
5. **Data density done right** — leaderboards feel like a Bloomberg terminal, not a toy

### Borders & Radius
```
radius-sm:   4px   (badges, small tags)
radius-md:   8px   (buttons, cards, inputs)
radius-lg:   12px  (panels, modals)
radius-xl:   16px  (large cards)
radius-full: 9999px (pills, progress bars, avatars)
```

### Shadows
```
shadow-sm:     0 1px 3px rgba(0,0,0,0.5)
shadow-md:     0 4px 12px rgba(0,0,0,0.4)
shadow-lg:     0 8px 24px rgba(0,0,0,0.5)
shadow-accent: 0 0 20px rgba(124, 58, 237, 0.25)   (glow for focused race elements)
```

---

## Logo & Wordmark

### Concept
Purely typographic — no icon. The product IS about typing, so the logo should be text itself.

- "TypeRace" in Space Grotesk Bold (700), color `#F1F2F6`
- ".club" in Space Grotesk Medium (500), accent color `#7C3AED`
- The `.club` TLD is a visual differentiator — lean into it

### Favicon
"TR" lettermark — Space Grotesk Bold, accent violet on dark `#0E0F13` background.

---

## Icon Style

**Library:** Lucide React (`lucide-react`)
- Stroke width: 1.5px (refined, not chunky)
- Sizes: 16px (inline), 20px (button), 24px (nav)

Key icon mappings:
- Race start: `<Play />`
- Streak: `<Flame />`
- WPM/speed: `<Zap />`
- Club/team: `<Users />`
- Leaderboard/rank: `<Trophy />`
- Share: `<Share2 />`
- Timer: `<Timer />`
- Settings: `<Settings />`
- Keyboard: `<Keyboard />`

**Never use emoji as icons — hard rule.**

---

## Custom SVG Illustrations

All in `src/components/illustrations/` as React components:

1. **EmptyClub.tsx** — lone figure at keyboard, empty podium. Used: Club Hub when no clubs joined.
2. **EmptyRaces.tsx** — starting line graphic. Used: Profile before first race.
3. **ResultCardBg.tsx** — abstract speed-lines/motion trails in violet. Used: share card background.
4. **WelcomeKeyboard.tsx** — glowing keyboard with violet keys. Used: post-signup onboarding.
5. **ErrorKeyboard.tsx** — broken floating key. Used: 404 and error pages.

---

## Key Component Specs

### Race Text Field
```
Font:          JetBrains Mono, 22px, line-height 1.8
Typed correct: color #10B981
Typed error:   color #EF4444 + underline
Current char:  2px accent underline (#7C3AED), subtle blink
Untyped:       #9CA3AF (dimmer)
```

### Live WPM Counter
```
Font:  Space Grotesk Bold, 48px, color #F1F2F6
Label: Space Grotesk, 14px, color #6B7280
Updates with smooth number transition
```

### Progress Bar (Race)
```
Track:   #2A2D3A
Fill:    gradient #7C3AED → #8B5CF6
Height:  8px, border-radius: full
Animate: 150ms ease-out on advance
```

### Racer Lanes (Multiplayer)
```
Your bar:  accent violet (#7C3AED) with username
Others:    #4B5563 gray with username
Bots:      #374151 with "Bot" label
Transition: 250ms ease-out per position update
```

### Buttons
```
Primary:   bg #7C3AED, text white, hover bg #8B5CF6
           radius 8px, padding 12px 24px, Space Grotesk Medium 15px
Secondary: bg #1E2029, text #F1F2F6, border #363A4F
Ghost:     transparent, text #9CA3AF, hover bg #1E2029
All:       150ms transition, 2px accent focus ring
```

### Result Share Card
```
Size: 1200x630px (OG image standard)
Background: #0E0F13 + speed-line illustration
Left:  Logo + text title + category badge + "Today's Daily Race"
Right: WPM in 96px Space Grotesk Bold (accent color)
       Accuracy + Daily rank "#512 of 1,847"
       Streak badge
Footer: typerace.club + date
```

---

## Animations & Interactions

### Micro-Interactions
- Button hover: 150ms color + scale(1.01)
- Focus ring: 2px accent outline, 2px offset
- Card hover: border lightens + shadow lift (200ms)

### Race Feedback
- Correct key: character fades to green (80ms)
- Error key: character flashes red + 150ms horizontal shake
- Race finish: progress bar pulse + result overlay fades in (Framer Motion)

### Page Transitions (Framer Motion)
```
Entry: opacity 0 + translateY(8px) → opacity 1 + translateY(0)
Duration: 200ms ease-out
```

### Loading Skeletons
- Shimmer: #2A2D3A → #363A4F → #2A2D3A sweep
- All leaderboard rows, profile stats, and club member lists use skeleton loaders (not spinners)

---

## Tailwind Config Extensions

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        background: '#0E0F13',
        surface: '#161820',
        'surface-raised': '#1E2029',
        border: '#2A2D3A',
        'border-light': '#363A4F',
        accent: {
          DEFAULT: '#7C3AED',
          bright: '#8B5CF6',
          muted: '#4C1D95',
        },
        race: {
          correct: '#10B981',
          error: '#EF4444',
          current: '#7C3AED',
          ahead: '#4B5563',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        accent: '0 0 20px rgba(124, 58, 237, 0.25)',
      },
    },
  },
}
```

---

## Accessibility & GDPR

- Cookie consent: dark (#1E2029) with "Accept" (accent filled) and "Reject" (secondary outlined) — equal size, side by side
- All interactive elements: minimum 44px touch target (48px on mobile)
- Contrast: Text Primary (#F1F2F6) on Background (#0E0F13) — ~15:1 (WCAG AAA)
- Focus: never hidden — 2px accent ring always visible
- Icon-only buttons: `aria-label` required
- Race field: `role="textbox"`, `aria-live="polite"` for error feedback
