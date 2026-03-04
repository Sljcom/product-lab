# Features: ColorCraft

## MoSCoW Feature Prioritization

### Must Have (MVP Core)

1. **Palette Generation — Color Theory**
   - Color wheel picker with harmony rules (complementary, analogous, triadic, split-complementary, tetradic, monochromatic)
   - Adjust hue, saturation, lightness per color individually
   - Lock colors and regenerate the rest
   - Undo/redo history

2. **Palette Generation — Photo Extraction**
   - Upload a photo → extract dominant colors using Canvas API
   - Adjustable extraction count (3-8 colors)
   - Client-side processing (no server upload needed)

3. **Palette Generation — Keyword/Mood**
   - Type a keyword (e.g., "sunset," "ocean," "cozy," "corporate") → generate matching palette
   - Pre-built mood mappings (warm, cool, earthy, vibrant, pastel, dark, neon)
   - Seed-based so the same keyword generates consistent results

4. **Color Details Panel**
   - Show each color in HEX, RGB, HSL, and OKLCH formats
   - Color name (nearest named CSS color)
   - Copy any format to clipboard with one click

5. **WCAG Contrast Checker**
   - Auto-calculate contrast ratio between all color pairs in a palette
   - Visual matrix showing which pairs pass AA, AAA, or fail
   - Color-coded indicators (green = AAA, yellow = AA, red = fail)
   - Suggest accessible alternatives for failing pairs

6. **Developer Export**
   - CSS custom properties (variables)
   - Tailwind CSS config object (`colors: { ... }`)
   - SCSS variables
   - JSON (raw values)
   - Copy to clipboard or download as file

7. **Community Feed**
   - Browse palettes: trending, newest, popular, random
   - Filter by tag/mood (warm, cool, dark, vibrant, etc.)
   - Like and save palettes to personal collections
   - View palette creator's profile
   - Infinite scroll with lazy loading

8. **User Accounts & Collections**
   - Sign up / login (Supabase Auth — email + GitHub OAuth)
   - Save palettes to named collections (e.g., "Client Projects," "Inspiration")
   - Publish palettes to community feed
   - Profile page showing published palettes and collections
   - Free tier: 20 saved palettes, unlimited published

9. **Daily Palette**
   - One curated palette each day (seed-based generation)
   - Shareable card with the day's palette and hex codes
   - Browse past daily palettes

10. **Responsive Design**
    - Desktop: full-width generator with side panels
    - Mobile: stacked layout, touch-friendly color pickers
    - Works on phone, tablet, and desktop

11. **Cookie Consent & Privacy**
    - GDPR-compliant consent banner
    - Privacy policy page
    - Account deletion + data export

### Should Have (Post-Launch)

12. **Palette Remixing**
    - Fork any community palette, modify it, publish as remix
    - Attribution chain (shows original + remix history)

13. **Color Scale Generation**
    - From one color, generate full 50-950 shade scale (like Tailwind's color scales)
    - Preview light/dark mode with the scale

14. **Search**
    - Search community palettes by color (click a color → find palettes containing similar hues)
    - Search by tag, keyword, creator name

15. **Social Sharing**
    - Share palette as a beautiful card image (OG meta tags for Twitter/LinkedIn previews)
    - Share daily palette on social media

16. **Sound Feedback**
    - Subtle click/pop sounds on color interactions (optional, off by default)

### Could Have (Future)

17. **Pro Features** ($4.99/month)
    - Unlimited saved palettes
    - Figma design token export
    - Batch export collections
    - Palette analytics

18. **API Access** ($9.99/month)
    - Programmatic palette generation
    - Integration for SaaS theming

19. **Browser Extension**
    - Extract colors from any web page
    - Save to ColorCraft collections

20. **Figma Plugin**
    - Import ColorCraft palettes directly into Figma

### Won't Have (Yet)
- Real-time collaboration on palettes
- AI chatbot for color advice
- Physical color swatch ordering
- Video tutorials inside the app
