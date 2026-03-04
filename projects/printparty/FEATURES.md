# PrintParty — Feature Planning (MoSCoW)

## Must Have (MVP Core — Launch Blockers)

These features deliver the core value proposition. Without them, the product doesn't work.

### 1. Theme Input & Instant Preview
- Free-text theme input ("Minecraft," "dinosaur," "princess," "solar system")
- Instant rendered preview of all generated printables before downloading
- Theme suggestion chips for common themes (to reduce blank-screen anxiety)
- No account required to preview

### 2. Bingo Card Generator
- 5x5 grid by default, optionally 4x4 for younger kids
- Auto-populate bingo squares from theme keywords (pre-loaded word banks per theme)
- Custom word input: enter your own 24-25 squares manually
- FREE SPACE option in center (toggle)
- Download as print-ready PDF (Letter size, 300dpi)
- 5 card limit per month on free tier (different square layouts per generation)

### 3. Word Search Generator
- Enter custom word list (up to 20 words) OR use auto-generated theme words
- Grid size options: 10x10, 15x15, 20x20
- Difficulty: easy (horizontal/vertical only), medium (+ diagonal), hard (+ backward)
- Word list printed below grid (for kids) or answer key on second page
- Download as PDF

### 4. Matching Visual Theme
- All printables share the same visual theme: same fonts, color palette, decorative elements
- When you generate "Minecraft Birthday Party" — the bingo card and word search look like they belong together
- Themed headers: "[Theme] Bingo!" and "[Theme] Word Search"
- Subtle themed decorative border/accent elements (clean, not clipart)

### 5. Print-Ready PDF Export
- Print from browser OR download PDF
- Letter size (8.5" x 11") — optimized for home printing
- Black-and-white mode option (for ink conservation)
- Clear print margins and bleed zones

### 6. Free Tier (No Account)
- 5 bingo cards + 5 word searches per month per browser (localStorage session)
- PrintParty watermark in corner of each printable
- Instant access — no email required to try

### 7. Account System (Email or Google SSO)
- Create account to save word lists and themes
- Required for purchasing Teacher Pro
- Session persistence across devices for saved lists
- Supabase Auth + Google OAuth

### 8. Save Word Lists (Requires Free Account)
- Name and save custom word lists ("Solar System Vocab," "Spelling Week 3")
- Reload saved list to generate new layouts instantly
- Up to 5 saved lists on free tier; unlimited on Teacher Pro

### 9. Teacher Pro Subscription
- $4.99/month or $39.99/year (via Stripe)
- Unlimited generations
- No watermark on output
- Unlimited saved word lists
- Classroom license notation in PDF footer

### 10. Premium Pack Purchase (One-Time)
- Pre-made curated packs: 8-10 hand-crafted themes at launch (unicorn, Minecraft, dinosaur, rainbow, ocean, space, princess, superhero)
- Each pack: bingo card + word search + coloring page + invitation template = 4 files
- $2.99 per pack (no account required — email delivery)
- Higher visual quality than auto-generated: custom illustrations, premium layout

### 11. Privacy Policy & Cookie Consent (GDPR)
- Cookie consent banner with equal Accept / Reject options
- Privacy policy page (/privacy)
- Minimal data collection: account email only, no behavioral tracking on free tier
- Analytics (Plausible or Fathom) loaded only after cookie consent

---

## Should Have (Important — Include if Time Allows)

### 12. Coloring Page Generator (Basic)
- Simple outlined illustrations themed to the party (outline style suitable for coloring)
- 3-4 different scene types per theme (character, object, pattern)
- SVG-based so it scales to any print size
- Free: 2/month with watermark; Teacher Pro: unlimited

### 13. Scavenger Hunt Generator
- Auto-generate 10-15 themed clues for a scavenger hunt activity
- Each clue is text-based (no images) — simple to implement
- Print as a card per player or one master list

### 14. Invitation Template
- Basic fillable party invitation: "[Name]'s Party," date, time, location
- Themed to match bingo/word search visual identity
- Download as PDF — user fills in by hand or edits text before printing
- Premium pack exclusive at MVP (not auto-generated)

### 15. Mobile-First Responsive Design
- Full usability on phone (many parents plan on mobile)
- Touch-friendly inputs and print flow
- "Email to yourself" option on mobile (can't print directly from most phones)

---

## Could Have (Post-Launch — Nice to Have)

### 16. Public Theme Gallery
- Browse themes other users have created (anonymized, opt-in)
- "Use this theme" button to copy someone else's word list as starting point
- Community-driven word list curation

### 17. Custom Color Palette Selection
- Choose from 5-6 curated color palettes per theme (e.g., "Pastel," "Bold," "Monochrome")
- Affects the generated printable's color scheme

### 18. Classroom Pack (Bulk Print Mode)
- Generate 30 unique bingo cards from the same word list (each card has different square arrangement)
- Download as single PDF with all 30 cards, or separate files
- Teacher Pro exclusive

### 19. Crossword Puzzle Generator
- More complex than word search — requires intersection algorithm
- Lower priority: word search satisfies most educational needs at MVP

### 20. Share Results on Social
- "I made this with PrintParty" share card
- Pinterest-optimized image with party theme name
- Drives organic discovery

---

## Won't Have (Explicitly Out of Scope for MVP)

- **AI theme generation** (ChatGPT API to suggest words) — cost + complexity. Pre-loaded word banks cover 90% of use cases.
- **Animated/interactive digital versions** — we're a print tool. Digital games are out of scope.
- **Video content generation** — not our market.
- **Real-time collaboration** — not needed for solo party planning.
- **Mobile app (Flutter)** — web-first is correct for this use case (SEO-driven discovery, printing from desktop).
- **White-label/reseller program** — Event Pro feature, post-MVP.
- **Custom artwork upload** — Copyright and quality control issues. We use original SVG illustrations only.
- **Subscription marketplace for user-created packs** — Year 2 feature; too complex for MVP.
- **Physical product ordering** — Scope creep. We are a digital download tool.
- **Multilingual support** — MVP is English only.
