# Persona Testing: ColorCraft

## Persona 1: Jordan — The Indie Developer

**Demographics:** 27, male, freelance web developer, Portland OR, $70K/year
**Tech comfort:** Expert

**Goals & Frustrations:**
- Builds 4-6 client projects per year, each needs a unique color palette
- Currently uses Coolors but frustrated by the 5-palette save limit on free tier
- Wastes 30+ minutes per project choosing colors that "feel right"
- Needs Tailwind config output — manually converts hex codes every time

**Current Solutions:** Coolors (free), occasionally Tailwind UI color examples, screenshots from Dribbble

**What would make them switch:** Free palette saves (no 5-limit), one-click Tailwind config export, community palettes to browse for inspiration

**Spending:** Would pay $4.99/month if it saves him the 30-min-per-project color selection time. Currently pays $0 (refuses Coolors Pro out of principle).

**Simulated Journey:**
1. Finds via r/tailwindcss post "I built a color palette tool with Tailwind config export"
2. Tries generation → immediately exports Tailwind config → "this saves me 20 minutes"
3. Browses community feed → saves 5 palettes to a "Client Projects" collection
4. Creates account on day 1 (wants to save palettes)
5. Hits 20-palette free limit after 3 months → subscribes to Pro

**Verdict:** STRONG YES. Core target user. Will convert to paid.

---

## Persona 2: Mei — The Design Student

**Demographics:** 21, female, graphic design student, NYC, $12K/year (part-time)
**Tech comfort:** Moderate (design tools, not code)

**Goals & Frustrations:**
- Needs color palettes for school projects and portfolio
- Currently uses Adobe Color (has student CC license) but finds it complex
- Loves browsing palettes for inspiration on Pinterest and Color Hunt
- Wants to build a portfolio of her own curated palettes

**Current Solutions:** Adobe Color, Color Hunt (browsing), Pinterest color boards

**What would make them switch:** Better browsing/discovery experience, ability to save and organize palettes into collections, photo-to-palette for her photography work

**Spending:** Cannot afford Pro ($0 budget). Will use free tier only. Her value is in creating community content (palettes) and sharing on social media.

**Simulated Journey:**
1. Discovers via Instagram story or design Twitter post showing a palette card
2. Uploads a photo from her photography class → palette extraction → "this is so cool"
3. Creates account to save palettes and build collections
4. Starts creating and publishing palettes → gets likes and saves from the community
5. Shares her daily palette finds on Instagram → brings more design students

**Verdict:** YES (growth engine). Won't pay but creates content and brings users via social sharing.

---

## Persona 3: Sarah — The Product Manager

**Demographics:** 33, female, PM at a B2B SaaS company, San Francisco, $140K/year
**Tech comfort:** Moderate (uses dev tools, not a coder)

**Goals & Frustrations:**
- Responsible for the design system at her company — needs to define brand colors
- Accessibility is mandatory (enterprise clients require WCAG AA compliance)
- Currently uses a combination of Coolors + manual contrast checking tools
- Frustrated that no single tool does both palette generation AND contrast checking

**Current Solutions:** Coolors (generation), WebAIM Contrast Checker (accessibility), Notion (documenting color system)

**What would make them switch:** Built-in WCAG contrast checking on every palette, export as design tokens (JSON), the ability to share a palette link with developers

**Spending:** Would expense $4.99/month to her company without blinking — it's a productivity tool. Would push for API access ($9.99/month) if engineering team adopts it.

**Simulated Journey:**
1. Finds via Google search "color palette generator with contrast checker"
2. Generates a palette → sees WCAG contrast ratios inline → "finally, one tool"
3. Exports design tokens JSON → sends to dev team → they integrate into Tailwind config
4. Subscribes to Pro on day 1 for batch export and unlimited saves
5. Recommends to 3 other PMs at the company → team adoption

**Verdict:** STRONG YES. High-value B2B user. Will pay Pro and drive team adoption.

---

## Persona 4: Diego — The Hobbyist Blogger

**Demographics:** 45, male, runs a cooking blog as a hobby, Miami, $85K (day job)
**Tech comfort:** Low (uses WordPress with a visual theme builder)

**Goals & Frustrations:**
- Wants to redesign his blog and pick better colors
- Has no design training — doesn't know what "complementary colors" means
- Tried Coolors but the random generator felt overwhelming — too many options
- Just wants someone to tell him "these colors look good for a food blog"

**Current Solutions:** Whatever colors his WordPress theme comes with. Has never changed them.

**What would make them switch:** A tool that lets him search "warm food blog colors" and get curated palettes. Photo upload of his food photography → matching palette.

**Spending:** Would not pay $4.99/month for a color tool. Might watch an ad. His total monthly tool budget is $0 beyond WordPress hosting.

**Simulated Journey:**
1. Discovers via Google search "color palette for food blog"
2. Searches community feed for "food" → finds curated palettes → "perfect!"
3. Picks a palette → copies hex codes → pastes into WordPress theme settings
4. Never creates an account — uses it once for the color codes
5. Might return in 6 months if he redesigns again

**Verdict:** WEAK YES. Will use it once, won't pay, won't return frequently. But represents a large long-tail audience that finds the tool via SEO.

---

## Persona 5: Raj — The Open Source Maintainer

**Demographics:** 30, male, staff engineer at a tech company, open source project maintainer, Bangalore, $45K (local purchasing power: high)
**Tech comfort:** Expert

**Goals & Frustrations:**
- Maintains a popular open-source component library
- Needs to define a theming system with named color tokens
- Wants dark mode + light mode palette generation
- Currently manually calculates color scales (50-950 shades) for each primary color

**Current Solutions:** Custom scripts to generate color scales, Tailwind's default palette as reference, trial and error

**What would make them switch:** Generate full color scales (50-950) from a single color, export as CSS variables or Tailwind config, preview in both light and dark mode contexts

**Spending:** Would pay $4.99/month if it generates proper color scales. Might recommend in the project's docs (free marketing to thousands of users).

**Simulated Journey:**
1. Finds via Hacker News or dev.to post about the tool
2. Tries generating a full color scale from brand primary → "this is exactly what I needed"
3. Exports Tailwind config → integrates into component library theme
4. Publishes blog post "How I designed my library's color system with ColorCraft" → drives thousands of visits
5. Subscribes to Pro for API access to programmatically generate themes

**Verdict:** STRONG YES. Power user, will pay, will generate organic marketing through open-source community.

---

## Top 5 Objections

| # | Objection | Addressable in MVP? | How? |
|---|-----------|-------------------|------|
| 1 | "Coolors already does this" | Yes | Coolors doesn't have community feed, remixing, Tailwind export, or contrast checking. Side-by-side comparison makes the gap obvious. |
| 2 | "I can just use my design tool's built-in color picker" | Partially | Design tool pickers don't offer community inspiration, accessibility checking, or dev export. ColorCraft complements design tools. |
| 3 | "AI can generate colors for me now" | Yes | AI generation is one mode. The real value is community curation, accessibility checking, and developer-specific exports. |
| 4 | "I don't need another account" | Yes | Guest mode — generate and export without an account. Account only needed for saving and community features. |
| 5 | "Color palette tools are commoditized" | Partially | Generation is commoditized. The community + accessibility + dev export combination is not. The moat is community content, not the algorithm. |

## Pricing Sensitivity

| Persona | Would Pay? | Max Monthly | What For? |
|---------|-----------|-------------|-----------|
| Jordan (indie dev) | Yes | $4.99 | Unlimited saves + Tailwind export |
| Mei (student) | No | $0 | N/A |
| Sarah (PM) | Yes | $9.99 | Contrast checking + design tokens + API |
| Diego (blogger) | No | $0 | N/A |
| Raj (OSS maintainer) | Yes | $4.99 | Color scales + API access |

**3/5 would pay. $4.99 is validated. API tier at $9.99 has demand.**

## Phase 3 Gate Check

- [x] At least 3 of 5 personas would realistically try — **All 5 would try**
- [x] At least 2 would pay or become regular users — **3 would pay (Jordan, Sarah, Raj), 4 become regular users**
- [x] No showstopper objections — **All 5 addressable**
- [x] Value proposition in one sentence — **"Generate, discover, and export beautiful color palettes with built-in accessibility checking and developer-ready formats."**

**ColorCraft PASSES Phase 3.**
