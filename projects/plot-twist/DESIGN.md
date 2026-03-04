# Visual Design: PlotTwist

## Aesthetic & Mood
- **Personality:** Playful, dramatic, witty — like a comedy show stage meets a storybook
- **Inspiration:** Jackbox Games (bold colors, large type, game-show energy), Duolingo (friendly, approachable gamification), Figma's FigJam (playful collaborative workspace)
- **Target feeling:** Users should feel excited, creative, and amused. The UI should feel like a fun game night, not a utility.

## Color Palette
| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Primary | Electric Violet | #7C3AED | Main CTA buttons, active states, branding accents |
| Primary Light | Soft Violet | #A78BFA | Hover states, selected cards, light backgrounds |
| Primary Dark | Deep Violet | #5B21B6 | Active/pressed states, headings on light backgrounds |
| Secondary | Sunset Orange | #F97316 | Author badge, timer alerts, secondary actions |
| Accent | Hot Pink | #EC4899 | Vote highlights, winner celebrations, notifications |
| Background | Midnight | #0F0D1A | Main page background — dark theme for game-show feel |
| Surface | Charcoal | #1E1B2E | Cards, input fields, modal backgrounds |
| Surface Light | Soft Slate | #2D2A40 | Hover states on cards, subtle borders |
| Text Primary | White | #F8FAFC | Main body text on dark background |
| Text Secondary | Muted Lavender | #A3A0B8 | Supporting text, labels, timestamps |
| Error | Red | #EF4444 | Error messages, invalid inputs |
| Success | Emerald | #10B981 | Success confirmations, submission received |

## Typography
- **Heading Font:** Space Grotesk — Bold, geometric, personality-driven. Perfect for a game that's about creative writing. Feels modern and slightly dramatic.
- **Body Font:** Inter — Clean, highly readable at all sizes. Perfect for game UI, prompts, and player submissions.
- **Monospace (timer/codes):** JetBrains Mono — For room codes and countdown timer. Technical feel that contrasts with the playful headings.
- **Installation:** `npm install @fontsource-variable/space-grotesk @fontsource-variable/inter @fontsource/jetbrains-mono`
- **Type Scale:**
  - Hero: 48px / Space Grotesk Bold
  - H1: 36px / Space Grotesk Bold
  - H2: 28px / Space Grotesk Semibold
  - H3: 22px / Space Grotesk Medium
  - Body: 16px / Inter Regular
  - Body Small: 14px / Inter Regular
  - Caption: 12px / Inter Medium
  - Room Code: 32px / JetBrains Mono Bold

## Iconography
- **Library:** lucide-react
- **Style:** Outline (matches the clean, modern game aesthetic)
- **Size conventions:** sm=16px, md=20px, lg=24px, xl=32px
- **Key icons:** Users (player count), Timer (countdown), Trophy (winner), Shuffle (new prompts), Copy (share code), Sparkles (reveal), Vote (thumb-up), PenLine (write), Crown (MVP)

## Visual Elements
- **Logo:** "PlotTwist" wordmark with a stylized spiral/twist replacing the "o" in "Plot" — represents the unexpected twist. SVG component in Electric Violet gradient.
- **Illustrations:** Abstract, geometric style with gradients. Think floating shapes, speech bubbles, and dramatic lighting effects. Used for:
  - Landing page hero: stylized speech bubbles with "twist" text
  - Waiting states: animated dots or bouncing shapes
  - Winner celebration: confetti particles + trophy illustration
  - Empty lobby: ghost players illustration
- **Border radius:** Rounded (12px for cards, 8px for buttons, 20px for badges/chips)
- **Shadows:** Medium depth on cards (dark theme — subtle glow effect rather than traditional shadows). Use colored glows (violet/pink tinted) for interactive elements.
- **Spacing:** Comfortable — generous padding on mobile for easy tapping. 16px base unit.

## Key Screens

1. **Landing Page:** Dark background with a hero section featuring large "Write the twist." headline in Space Grotesk. Animated example showing a story setup fading in, then a plot twist sliding in below it. "Create a Room" button in Electric Violet, "Join a Room" input field below. How-it-works steps as 3 cards with icons (PenLine, Sparkles, Trophy).

2. **Game Lobby:** Room code displayed huge (32px JetBrains Mono) with copy button. Player list as avatar circles with names. Host sees a glowing "Start Game" button. Settings chips below the player list. Dark surface cards on midnight background.

3. **Submission Phase:** Story setup pinned at top in a styled "storybook" card with a slight paper texture effect (CSS gradient). Large text area with character counter. Timer as a circular progress ring in Sunset Orange. Submit button pulses when typing starts.

4. **Reveal Phase:** Each twist slides in from the right with a dramatic pause. Full-screen dark overlay with the twist text centered in large type. Subtle glow animation on reveal. Background: deep violet gradient.

5. **Voting Phase:** All twists displayed as cards in a 1-column layout (mobile). Selected card gets a Hot Pink border glow. Vote button per card. Timer countdown at the bottom.

6. **Results Phase:** Winner's twist displayed hero-style with confetti animation. Leaderboard as a vertical list with rank numbers, player names, and scores. MVP crown icon on the winner. "Share Results" button with preview thumbnail. "Play Again" as secondary action.

7. **Share Card (generated):** Dark background with violet gradient. PlotTwist logo small at top. Story setup in small text. Winning twist in large text. "Played with [N] friends" and game stats at bottom. URL watermark.

8. **Error/404 Page:** Custom illustration — a book with blank pages and a "?" floating above it. "Plot not found" heading in Space Grotesk. "Back to home" link.
