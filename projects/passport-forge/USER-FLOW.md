# PassportForge — User Flows

*Completed: 2026-02-22*

---

## Flow 1: First-Time Visitor → Sign Up

**Goal:** Visitor understands the product and creates an account.

### Screens:

**Screen 1: Landing Page**
- Hero section: headline, subheadline, CTA button "Get Started Free"
- Interactive demo: sample passport page preview (scrollable)
- "How it works" — 3-step visual: Create → Validate → Share
- Competitor comparison section (us vs. enterprise tools pricing)
- Social proof section (if available; otherwise regulatory urgency countdown)
- Pricing cards (Free / Pro / Studio)
- Footer: privacy policy, terms, blog link

**Screen 2: Sign Up Page**
- Email + password form
- Google OAuth button
- "Already have an account? Sign in" link
- Terms/privacy policy checkbox
- On submit → email verification sent

**Screen 3: Email Verification**
- "Check your email" message with resend option
- After verification → redirect to onboarding

**Screen 4: Onboarding — Brand Setup**
- Brand name (required)
- Logo upload (optional, can skip)
- Country (required — default based on browser locale)
- Website URL (optional)
- "Create My Brand" button → Dashboard

---

## Flow 2: Create First Product Passport

**Goal:** User creates their first passport using the guided wizard.

### Screens:

**Screen 5: Dashboard (Empty State)**
- Welcome message with user's brand name
- Custom SVG illustration for empty state
- Prominent "Create Your First Passport" CTA button
- Sidebar: Dashboard, Products, Analytics (locked for free), Settings
- Top bar: brand name, plan badge, account menu

**Screen 6: Wizard — Step 1: Product Category**
- "What type of product is this?"
- Category cards with icons: Textile, Footwear, Leather, Ceramics, Jewelry, Accessories, Other
- Each card shows which ESPR fields apply
- Select → Next

**Screen 7: Wizard — Step 2: Basic Info**
- Product name (required)
- Product description (optional, for passport page storytelling)
- Upload product photos (up to 5, drag-and-drop)
- Product reference / SKU (optional)
- Back / Next buttons
- Progress bar showing wizard steps

**Screen 8: Wizard — Step 3: Materials**
- Material composition editor
- "Add Material" button → dropdown of common materials (varies by category)
- For textiles: Cotton, Organic Cotton, Linen, Silk, Wool, Polyester, Nylon, Elastane, Viscose, etc.
- For leather: Full grain, Top grain, Vegetable tanned, Chrome tanned, etc.
- Percentage slider/input for each material (must total 100%)
- Source country for each material (dropdown)
- Optional: supplier name, certification (GOTS, OEKO-TEX, etc.)
- Visual pie chart preview updating in real-time
- Back / Next

**Screen 9: Wizard — Step 4: Origin & Manufacturing**
- "Where is this product made?"
- Manufacturing country (required)
- City / region (optional)
- "Origin story" — rich text editor for brand storytelling (optional)
- "Tell the story of how this product is made — where you source materials, your craft process, why you make it this way."
- Back / Next

**Screen 10: Wizard — Step 5: Care & Sustainability**
- Care instructions: predefined options (machine washable, hand wash, dry clean, etc.) + custom text
- Repair guidance: how to repair/maintain the product
- End-of-life: recyclability info, disposal instructions
- Weight and dimensions (optional)
- Back / Next

**Screen 11: Wizard — Step 6: Review & Validate**
- Full preview of all entered data
- ESPR compliance validation panel:
  - Green check: "Material composition — Complete"
  - Green check: "Country of origin — Complete"
  - Yellow warning: "Recyclability info — Recommended (not required until 2028)"
  - Red alert (if any): "Missing required field: [field name]"
- "Publish Passport" button (if all required fields met)
- "Save as Draft" button (can come back later)
- Edit any section by clicking on it

---

## Flow 3: View & Manage Published Passport

**Goal:** User manages their existing passports from the dashboard.

### Screens:

**Screen 12: Dashboard (With Products)**
- Grid or list view of all products
- Each product card shows: thumbnail, name, compliance status (green/yellow/red badge), scan count, last edited date
- Filter by: All, Published, Drafts, Compliant, Non-compliant
- Search bar
- "Create New Passport" button
- Product count vs. plan limit (e.g., "3 / 10 products used" on free tier)

**Screen 13: Product Detail / Edit View**
- All wizard fields in an editable form layout (not wizard steps — direct edit)
- Tabbed interface: Details | Materials | Origin | Care | Analytics
- Live preview of passport page (side panel or toggle)
- Actions: View public page, Download QR code (PNG/SVG), Copy link, Delete passport
- Compliance status panel (same as wizard review)
- Last edited timestamp

---

## Flow 4: Consumer Scans QR Code (Public Passport Page)

**Goal:** End consumer scans a QR code on a product and views the passport.

### Screens:

**Screen 14: Public Passport Page**
- No login required — fully public
- Brand header: logo (if uploaded), brand name
- Product hero: large product photo(s) with gallery
- Material composition: visual breakdown (horizontal bar chart or pie chart)
- Origin section: manufacturing country, material sourcing countries, origin story text
- Care & maintenance: care icons + text instructions
- Sustainability section: certifications, recyclability info, end-of-life guidance
- Brand footer: "Learn more about [Brand Name]" link
- PassportForge footer: "Verified by PassportForge" badge (free tier) / hidden (Pro+)
- Language: defaults to scanner's browser locale (future feature; MVP in English)
- Mobile-optimized: single-column layout, fast loading

---

## Flow 5: Upgrade to Pro/Studio

**Goal:** User upgrades from Free to a paid plan.

### Screens:

**Screen 15: Upgrade Prompt (Contextual)**
- Appears when: creating 11th product (free limit), trying to access Pro/Studio features
- Modal showing plan comparison
- "Upgrade to Pro" or "Upgrade to Studio" CTA
- Links to full pricing page

**Screen 16: Checkout (Stripe)**
- Stripe-hosted checkout for payment
- Plan summary, price, billing frequency (monthly/annual toggle)
- Payment method (card)
- On success → redirect to dashboard with plan updated
- Invoice sent to email

---

## Flow 6: Settings & Account Management

**Goal:** User manages their account, brand, and subscription.

### Screens:

**Screen 17: Settings Page**
- Tabs: Profile | Brand | Subscription | Data & Privacy
- **Profile tab:** name, email, password change
- **Brand tab:** brand name, logo, description, website, default country
- **Subscription tab:** current plan, billing history, upgrade/downgrade, cancel
- **Data & Privacy tab:**
  - Export all data (JSON download)
  - Delete account (with confirmation: "This will permanently delete your account, all products, and all passport pages. This cannot be undone.")
  - Cookie preferences (revoke consent)

---

## Flow 7: Bulk CSV Import (Studio)

**Goal:** Studio user imports multiple products from a CSV file.

### Screens:

**Screen 18: Import Page**
- Upload CSV file (drag-and-drop or file picker)
- Download CSV template with all available columns
- Column mapping interface: match CSV columns to PassportForge fields
- Preview table showing first 5 rows with mapped data
- Validation results: count of valid rows, rows with errors, rows with warnings
- "Import [X] Products" button
- Import progress indicator
- Results summary: imported, skipped, errors

---

## Key User Flow Metrics

| Flow | Steps to Complete | Target Time | Critical Path? |
|------|------------------|-------------|----------------|
| Visitor → Sign Up | 4 screens | 2 minutes | Yes |
| Create First Passport | 7 screens (wizard) | 8–15 minutes | Yes — this is the aha moment |
| View/Manage Passports | 2 screens | 30 seconds | Yes |
| Consumer Scans QR | 1 screen | Instant | Yes — consumer experience |
| Upgrade | 2 screens | 2 minutes | Revenue-critical |
| Settings | 1 screen (tabbed) | Variable | GDPR-critical |
| CSV Import | 1 screen | 5–10 minutes | Studio-critical |

**Total screens:** 18 (manageable MVP scope)
