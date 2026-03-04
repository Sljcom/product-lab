# Design Direction: LoopNote

## Visual Identity

### Brand Personality
LoopNote should feel like **a trusted private space** — warm, calm, and slightly analog. Like the inside of a favorite journal, but with the intelligence of a mood tracker. NOT clinical/medical. NOT gamified. **Calm, personal, slightly warm.**

### Design Inspiration References
- **Notion (dark mode)** — calm, minimal, focused writing environment
- **Oak (meditation app)** — earthy warm tones, breathe-in design
- **Bear (note app)** — minimal sidebar, warm typography, no distractions
- **Daylio** — mood calendar visualization done right (we'll do similar but more beautiful)

### Color Palette

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Background | **Deep Dusk** | `#1A1B2E` | Dark purple-tinted background |
| Surface | **Twilight** | `#222338` | Cards, panels |
| Surface Elevated | **Haze** | `#2A2C45` | Hover states, elevated |
| Border | **Mist** | `#383A58` | Dividers, input borders |
| Primary | **Warm Violet** | `#8B5CF6` | CTAs, active states, recording button ring |
| Secondary | **Lavender** | `#C4B5FD` | Secondary accents, pro features |
| Recording | **Coral** | `#F87171` | Active recording indicator |
| Mood 1 | **Storm** | `#4B5563` | Lowest mood (1/5) |
| Mood 2 | **Amber Dim** | `#B45309` | 2/5 |
| Mood 3 | **Sage** | `#6B7280` | Neutral (3/5) |
| Mood 4 | **Teal** | `#0891B2` | 4/5 |
| Mood 5 | **Jade** | `#10B981` | Highest mood (5/5) |
| Text Primary | **Cream** | `#F5F0E8` | Primary text |
| Text Secondary | **Pewter** | `#9CA3AF` | Captions, metadata |

**Rationale:** Deep purple-tinted dark theme feels like journaling at night — intimate, private. Warm violet for primary actions feels creative rather than corporate. The mood color system uses a cool-to-warm gradient that's intuitive (gray/amber = low, teal/green = high).

### Typography

**Heading Font:** [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif)
Elegant serif — feels like a printed journal. Used for page titles, entry headers, date displays.

**Body Font:** [Inter](https://fonts.google.com/specimen/Inter)
Clean, readable at all sizes. Used for entries, UI text, metadata.

**@fontsource packages:**
```
@fontsource/instrument-serif (or Fraunces as fallback)
@fontsource/inter
```

---

## Icon Style
**Library:** Lucide React (`lucide-react`)
**Style:** Outline, `strokeWidth={1.5}`, 20px standard
**Key icons:** `Mic`, `MicOff`, `Type`, `Calendar`, `BarChart2`, `Heart`, `Download`, `Trash2`, `ChevronLeft`

---

## Custom SVG Illustrations

### 1. LoopNote Logo
- Stylized waveform inside a circle — represents voice + loop (continuous journaling)
- Warm violet on deep dusk

### 2. Hero Illustration (landing page)
- Abstract voice waveform rising from an open book
- Mood color gradient flowing through the waveform (gray → violet → green)
- Minimal, flowing, peaceful

### 3. Empty Journal
- A blank notebook page with a small microphone icon floating above it
- "Start your first entry"

### 4. Mood Calendar Empty State
- A calendar with all squares in neutral gray
- "Record your first entry to start tracking your mood"

### 5. Streak Milestone
- Small animated fire + number for streak count
- Only shown when streak is active

---

## Key UI Patterns

### Recording Button
```
         ┌────────────────────────┐
         │     ● REC 0:23         │
         │  ┌──────────────────┐  │
         │  │                  │  │
         │  │  [ Mic icon ]    │  │  ← large centered button, pulsing ring
         │  │                  │  │
         │  └──────────────────┘  │
         │  Tap to start speaking │
         └────────────────────────┘
```
- Button: 80px circle, Warm Violet background
- Active recording: Coral outer ring pulse animation
- Transcript: appears below button in real-time as words are recognized

### Mood Picker (after recording)
```
How are you feeling?
  [😞1]  [😐2]  [😊3]  [😄4]  [🤩5]
                              ↑ each mood rating styled as colored circle, not emoji
```
(Note: colored circles with numbers, NOT emojis per design standards)

### Mood Calendar
```
   Feb 2026
Mo Tu We Th Fr Sa Su
 2  3  4  5  6  7  8
 9 10 11 12 13 14 15
```
Each day square: colored based on mood rating (neutral if no entry)

---

## Responsive Design
- Mobile-first: recording button prominent on center screen
- Desktop: sidebar with entry list (left) + main writing area (right)
- Breakpoints: sm 640px, md 768px, lg 1024px
