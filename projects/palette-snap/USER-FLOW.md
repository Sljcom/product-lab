# User Flow: PaletteSnap

## Critical User Journey: Anonymous Visitor → Brand Kit Created → Conversion

The "aha moment" must happen BEFORE any signup prompt. Every step should reduce friction.

---

## Primary Flow: First-Time Visitor (Zero Friction)

### Screen 1: Landing Page (`/`)

**Layout:**
- Hero headline: "Your brand colors, fonts, and style guide in 30 seconds."
- Sub-headline: "Upload a logo or photo — get a complete brand kit. Free, instant, no signup."
- Giant upload zone (center of page) — dashed border, icon, "Drop your logo or photo here" text
- Below upload zone: example brand cards (3 mini previews showing before → brand kit)
- "How it works" section: 3 steps (Upload → Extract → Download)
- Pricing section (simple: Free vs One-time $4.99 vs Pro $3.99/mo)
- Footer: Privacy, About, Contact

**User Actions:**
- Drag image onto upload zone → triggers Step 2
- Click upload zone → opens file picker → user selects image → triggers Step 2
- Click "Try an example" → auto-loads a sample photo → triggers Step 2

---

### Screen 2: Processing (instant, <3 seconds)

**Layout:**
- Same page, upload zone replaced by subtle progress indicator
- "Extracting your palette..." with an animated color swatch fill effect
- Happens so fast most users won't notice — transition directly to Screen 3

**What happens behind the scenes:**
1. color-thief.js extracts 7 colors from the image
2. Color role assignment algorithm runs (primary/secondary/accent/neutrals)
3. Font pairing engine selects top 3 pairings based on color temperature
4. Brand card renders in the preview component

---

### Screen 3: Results Page (`/kit` or inline on homepage)

This is the core experience — the "aha moment."

**Layout (split view):**
- **Left panel: Controls**
  - Uploaded image thumbnail (small, tap to replace)
  - Color swatches (5 colors) with hex codes — click to edit any color
  - Aesthetic preset tags (Warm Artisan / Minimal Tech / Bold Playful / Professional Clean / Natural Organic) — one selectable at a time
  - Font pairings: 3 options shown as cards with font preview; click to select
  - Brand name input field (optional): "Enter your brand or business name..."
  - "Randomize palette" button (re-runs extraction with variations)

- **Right panel: Live Brand Card Preview**
  - Real-time rendering of the brand card using selected palette + fonts
  - Color swatches with hex codes + role labels
  - Typography sample ("Your Brand Name" in heading font, body copy sample in body font)
  - Font names listed

- **Bottom action bar:**
  - Free: "Download PNG" button (1200×900 brand card image — free, no signup)
  - "Get Full Kit ($4.99 once)" — opens payment flow (Screen 4a)
  - "Save to account" — opens signup/login modal (Screen 4b)

**Key UX decisions:**
- PNG download is FREE — no friction, no signup required
- Full kit ($4.99) is the first monetization prompt — appears naturally after user sees value
- Shareable link auto-generated: copy URL button to share kit with encoded palette

---

### Screen 4a: One-Time Purchase Flow (Optional)

**Triggered by:** Clicking "Get Full Kit ($4.99 once)"

**Layout:** Modal overlay
1. "Unlock your full brand kit" — bullet list of what's included (CSS vars, PDF card, font pack)
2. Email field (required for Stripe) + Stripe payment form
3. "Pay $4.99" button
4. Post-payment: immediate download ZIP (PNG, CSS file, fonts TXT, PDF card)
5. "Want to save and edit this kit later? Create a free account" — low-pressure CTA

**No account required** — pay + download immediately.

---

### Screen 4b: Account Creation Flow (Optional)

**Triggered by:** Clicking "Save to account"

**Layout:** Modal overlay
1. "Save this kit to your account"
2. Sign up with email + password OR "Continue with Google"
3. After signup: current kit automatically saved to their account
4. Redirect to account dashboard (Screen 6) with kit visible

---

## Secondary Flow: Returning Pro User

### Screen 5: Login (`/login`)

- Email/password form
- "Continue with Google" option
- "Forgot password" link
- Link to sign up if no account

---

### Screen 6: Account Dashboard (`/dashboard`)

**Layout:**
- Header: "My Brand Kits" + "New Kit" button
- Grid of saved kits (brand card thumbnail + name + date)
- Each kit: click to edit/view, delete option, share link button
- Account settings link (top right)

**User Actions:**
- "New Kit" → back to landing page (Screen 1) to upload a new image
- Click existing kit → opens results view (Screen 3) with that kit loaded, all controls editable

---

### Screen 7: Account Settings (`/settings`)

**Sections:**
- Profile (email, name)
- Subscription status (Free / Pro — upgrade/downgrade)
- Data Management:
  - "Export my data" — downloads JSON with all saved kits
  - "Delete account" — confirmation modal, then purges all data
- Change password

---

## Supporting Pages

### `/pricing`
- Three tiers: Free, One-Time ($4.99), Pro ($3.99/mo or $29/yr)
- Feature comparison table
- FAQ section (can I use the colors commercially? yes; is my image stored? no)

### `/privacy`
- Plain-English privacy policy
- What we collect: email (accounts only), payment info (Stripe handles it — we store nothing)
- Your images: processed client-side, never uploaded to our servers
- Cookies: only essential + analytics (opt-in)
- Data deletion: request via settings or email

### `/about`
- Mission: "Professional branding for every business, not just the ones with $5,000 for a designer"
- Short story of the problem
- Built by: credit to creator

### 404 / Error Pages
- Custom SVG illustration
- Friendly message + "Back to Home" CTA

---

## User Journey by Persona

### Aisha (Etsy seller — core target)
1. Finds PaletteSnap via Pinterest pin or Reddit comment
2. Uploads her tote bag photo directly from mobile
3. **Aha moment at Screen 3**: "That's exactly the sage green and terracotta from my bags!"
4. Adjusts to "Warm Artisan" preset, picks the Playfair Display + Lato pairing
5. Types "Aisha's Thread Co." in brand name field
6. Downloads PNG for free
7. Later pays $4.99 when she wants the CSS snippet to send to her web developer
8. **Conversion: one-time purchase**

### David (vibe coder — viral vector)
1. Sees "Show HN: PaletteSnap" on Hacker News
2. Uploads his SaaS app logo (takes 20 seconds)
3. **Aha moment**: CSS variables are shown in the full kit preview
4. Pays $4.99 immediately — "I need the CSS snippet right now"
5. Tweets about it: "Just extracted my brand colors in 30 seconds and got Tailwind CSS vars. Solid."
6. Signs up for Pro next week (launching another app)
7. **Conversion: one-time → Pro**

### Priya (freelance marketer — Pro subscriber)
1. Sees PaletteSnap mentioned in designer Twitter thread
2. Tests it with a client logo — "this is legitimately faster than Adobe Color + Google Fonts"
3. Uses free PNG for the initial pitch
4. Signs up for Pro immediately: "I have 5 clients, I need to save all their kits"
5. Uses PaletteSnap for every new client onboarding
6. **Conversion: direct to Pro**

### Tom (non-profit organizer — free tier)
1. Googles "get colors from logo free"
2. Uploads his food bank logo
3. **Aha moment**: "Clover Green, Snow White, and Merriweather + Open Sans — that's perfect"
4. Downloads PNG free (no payment needed)
5. Screenshots it, emails to this year's volunteer designer
6. **Stays on free tier — but creates word-of-mouth**

---

## Mobile Experience

All screens must work on mobile (primary breakpoints: 375px, 390px, 430px):
- Screen 1: Upload zone is tappable, opens camera roll / files app
- Screen 3: Stacked layout (image + controls above, brand card below)
- Screen 4a: Stripe's mobile-optimized payment element handles this
- Download on mobile: PNG saves to camera roll; ZIP opens in Files app
