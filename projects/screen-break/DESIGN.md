# ScreenBreak — Visual Design Direction

## Design Philosophy

ScreenBreak should feel like a calm, supportive companion — never a judgmental tracking tool. Think "a gentle tap on the shoulder from a friend who cares about your wellbeing." The design should be warm, approachable, and non-clinical. Data is presented as **insights**, never criticism. Colors are soft but confident. Animations are subtle and soothing.

## Inspiration References

1. **Headspace** — Warm, illustrated, approachable wellness design. Soft colors, rounded shapes, gentle animations. We borrow the "friendly wellness" tone without the meditation-specific aesthetic.
2. **Arc Browser** — Modern, bold sidebar UI with clean information hierarchy. We borrow the compact yet readable popup design language.
3. **Linear** — Clean data presentation, crisp typography, subtle gradients. We borrow the clarity of their analytics and dashboard patterns.

## Color Palette

### Light Mode
| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| Background | Warm White | `#FAFBF9` | Popup background, options page |
| Surface | Clean White | `#FFFFFF` | Cards, panels, inputs |
| Surface Hover | Soft Sage | `#F0F4EE` | Hovered cards and buttons |
| Primary | Deep Sage | `#3D7A5F` | CTA buttons, active states, focus mode indicator |
| Primary Hover | Forest Sage | `#2E6349` | Button hover states |
| Secondary | Warm Coral | `#E07A5F` | Break reminders, exercise highlights, warnings |
| Accent | Soft Blue | `#5B8DB8` | Focus mode elements, streak badges |
| Text Primary | Deep Charcoal | `#1F2937` | Headings, body text |
| Text Secondary | Warm Gray | `#6B7280` | Labels, descriptions, secondary info |
| Text Muted | Light Slate | `#9CA3AF` | Placeholders, disabled states |
| Border | Sage Border | `#E2E8E4` | Dividers, card borders |
| Success | Fresh Green | `#22C55E` | Completed sessions, streaks, positive feedback |
| Warning | Warm Amber | `#F59E0B` | Approaching limits, nudges |
| Error | Soft Red | `#EF4444` | Blocked site indicator, errors |

### Dark Mode
| Role | Color | Hex |
|------|-------|-----|
| Background | Deep Forest | `#0F1613` |
| Surface | Dark Card | `#1A2420` |
| Surface Hover | Medium Forest | `#243530` |
| Primary | Bright Sage | `#4ADE80` |
| Secondary | Light Coral | `#F4A98A` |
| Accent | Sky Blue | `#7DC4E4` |
| Text Primary | Off White | `#F0F2EE` |
| Text Secondary | Cool Sage | `#94A3A0` |
| Border | Forest Border | `#2D3D37` |

### Category Colors
| Category | Light | Dark | Meaning |
|----------|-------|------|---------|
| Work | `#3D7A5F` | `#4ADE80` | Productive, focused (sage/green) |
| Social | `#8B5CF6` | `#A78BFA` | Connected, social (purple) |
| Entertainment | `#E07A5F` | `#F4A98A` | Leisure, fun (coral) |
| News | `#F59E0B` | `#FBBF24` | Information, current events (amber) |
| Shopping | `#EC4899` | `#F472B6` | Commerce, browsing (pink) |
| Other | `#6B7280` | `#9CA3AF` | Uncategorized (gray) |

## Typography

### Font Pairing
- **Heading Font:** **Plus Jakarta Sans** — Friendly, modern geometric sans-serif. Warmer than Inter, more approachable than system fonts. Used for headers, stat numbers, and the logo wordmark.
- **Body Font:** **Inter** — Highly legible at small sizes (critical for extension popup). Used for labels, descriptions, and all body text.
- **Mono Font:** **JetBrains Mono** — For time displays and data values.

### Type Scale
| Element | Font | Weight | Size | Usage |
|---------|------|--------|------|-------|
| Stat Number | Plus Jakarta Sans | 700 | 28px | "3h 42m" in daily summary |
| Section Header | Plus Jakarta Sans | 600 | 16px | "Today's Screen Time", "Focus Mode" |
| Card Title | Plus Jakarta Sans | 600 | 14px | Site names, category labels |
| Body | Inter | 400 | 13px | Descriptions, settings text |
| Small Text | Inter | 400 | 12px | Timestamps, secondary labels |
| Caption | Inter | 500 | 11px | Chart labels, footnotes |
| Timer Display | JetBrains Mono | 600 | 24px | Focus mode countdown |

## Icon Style

- **Library:** Lucide React (`lucide-react`)
- **Style:** Outline (1.5px stroke), 18px base size for popup, 20px for dashboard
- **Key icons:** Timer, Eye, Dumbbell (exercise), Shield (focus mode), BarChart3 (stats), Settings, Moon/Sun (theme), TrendingUp (streaks), Clock, Pause, Play, Lock, Unlock

## Logo Concept

- **Wordmark:** "ScreenBreak" in Plus Jakarta Sans Bold — "Screen" in Deep Sage, "Break" in Warm Coral. The visual contrast between the two words communicates the product's dual nature: screen tracking + break wellness.
- **Icon:** A rounded square (like a browser tab) with a subtle crack/break line through the center and a small leaf/sprout growing from the crack — representing taking a healthy break from screens. Colors: Deep Sage background with white leaf.
- **Variants:** Full wordmark (landing page), Icon-only (extension icon, favicon), Icon + "SB" (compact badge)

## Key Visual Elements

### Extension Popup (400x500px)
- **Header bar:** Logo (small) + theme toggle + settings gear
- **Today's Stats Card:** Large stat number ("3h 42m"), mini donut chart of categories, comparison to yesterday ("12% less than yesterday" in green or "18% more" in amber)
- **Top Sites List:** 5 sites with time bars (colored by category), domain favicon + name + time
- **Quick Actions Row:** "Start Focus" button (primary sage), next break countdown timer
- **Bottom Nav:** Daily | Focus | Exercises | Settings (icon tabs)

### Focus Mode Interstitial (Full Page)
- Centered card on a soft, blurred sage background
- Custom SVG illustration: a person sitting peacefully on a park bench, reading (line art, sage/coral colors)
- "You're in focus mode" heading
- Circular countdown ring (sage stroke on sage/white background)
- "X minutes remaining" in JetBrains Mono
- Small "End session" link (not a big button — friction against quitting)
- Override: "Type 'break focus' to override" — subtle, small text

### Break Reminder Notification
- Chrome notification with: exercise name, brief instruction, "Take a break" button
- Extension badge shows a small pulse animation on the icon

### Dashboard Page (Options/Tab)
- Full-width layout in a new tab
- Daily/weekly toggle at top
- Time breakdown: horizontal stacked bar chart (each category a color)
- Site rankings: sortable table with time bars
- Break compliance: "You took X of Y suggested breaks" with a small progress ring
- Focus sessions: calendar heatmap (like GitHub contribution graph) showing session days

## Illustrations & Empty States

### Custom SVGs to Create
1. **Focus Interstitial Illustration** — Person on a park bench reading a book, line art style, sage/coral accent colors. Conveys calm and intentionality.
2. **First Install Welcome** — Open browser window with a small sprout growing from it. "Welcome to ScreenBreak. Your browsing data stays right here."
3. **No Data Yet** — Empty chart frame with a smiling clock icon. "Check back after browsing for a bit. We'll have insights for you soon."
4. **Focus Streak Achievement** — Trophy/medal with a leaf motif. "7 days of focus! Keep going."
5. **Break Exercise Illustration** — Simple line-art figure doing a neck roll, reusable for other exercises.
6. **Landing Page Hero** — Split screen: left side shows a stressed person at a cluttered screen, right side shows the same person relaxed with ScreenBreak's popup visible. Transformation metaphor.

## Layout & Spacing

### Extension Popup
- **Width:** 400px fixed
- **Height:** 500px max (scrollable content area)
- **Padding:** 16px horizontal, 12px vertical
- **Card spacing:** 8px gap between cards
- **Border radius:** `rounded-lg` (8px) for cards, `rounded-md` (6px) for buttons, `rounded-full` for badges
- **Shadows:** `shadow-sm` for cards, no shadow in dark mode (use border instead)

### Dashboard (New Tab)
- **Container:** Max 960px, centered
- **Grid:** 12-column with 24px gutters
- **Card padding:** 20px
- **Section spacing:** 32px between major sections

## Micro-Interactions

- **Focus mode toggle:** Smooth 300ms color fill transition from sage to a deeper green, icon rotates from Play to Shield
- **Break countdown:** Subtle tick animation on the clock icon every 60 seconds
- **Stat number update:** Animated counter (number rolls up when popup opens)
- **Category donut chart:** Segments animate in on popup open (150ms stagger)
- **Focus interstitial ring:** Smooth stroke-dashoffset animation (CSS, no JS needed)
- **Streak badge unlock:** Brief scale+glow animation (200ms)
- **Theme toggle:** Smooth 200ms crossfade between light and dark
- **Site list hover:** Subtle row highlight with category color at 5% opacity
- **Exercise card:** Gentle breathing animation (scale 1.0 to 1.02 and back, 3s loop) to suggest calm movement
