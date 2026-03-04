# PassportForge — Feature List (MoSCoW)

*Completed: 2026-02-22*

---

## Must Have (Core MVP)

These features deliver PassportForge's primary value proposition. All must ship at launch.

### 1. User Authentication & Account Management
- Email + password sign up / sign in (via Supabase Auth)
- Google OAuth sign in
- Password reset flow
- Account settings page (name, email, brand name)
- Delete account + data export (GDPR)

### 2. Brand Profile Setup
- Brand name, logo upload, brand description
- Default country of origin
- Brand website URL
- Contact email for passport pages

### 3. Product Passport Creation Wizard
- Step-by-step guided wizard (not a single form)
- Product category selection (Textile, Footwear, Ceramics, Leather, Jewelry, Accessories, Other)
- Product name, description, photos (up to 5)
- Material composition editor (add materials + percentages, must total 100%)
- Material origin / sourcing details (country, supplier name optional)
- Manufacturing location (country, optional city)
- Care instructions (predefined options + custom)
- Repair/maintenance guidance
- End-of-life / recyclability information
- Product weight and dimensions
- Certifications (GOTS, OEKO-TEX, Fair Trade, etc. — optional fields)
- Custom "origin story" text field (for brand storytelling)

### 4. ESPR Compliance Validation
- Real-time validation during wizard — flag missing required fields
- Color-coded status: green (compliant), yellow (partially compliant), red (missing critical fields)
- Validation rules based on product category (different fields required for textiles vs. leather vs. ceramics)
- Summary checklist showing which ESPR requirements are met and which are missing
- Clear messaging about which fields are legally required vs. recommended

### 5. Hosted Product Passport Pages
- Beautiful, responsive public page for each product
- Accessible via unique URL (passportforge.com/p/[brand]/[product-slug])
- Displays: product photos, material composition (visual breakdown), origin info, care instructions, sustainability data, brand info
- Mobile-optimized (consumers scan QR codes on phones)
- Fast loading (static generation / edge caching)
- Social meta tags (Open Graph) for link sharing
- PassportForge branding on free tier pages

### 6. QR Code Generation
- Auto-generated QR code for each passport
- Downloadable as PNG (print-ready, 300 DPI)
- Downloadable as SVG (scalable for any print size)
- QR code links to the hosted passport page
- Batch QR code download (all products as ZIP)

### 7. Product Dashboard
- List view of all products with status (draft, published, compliant, non-compliant)
- Search and filter products
- Quick edit access
- Compliance status overview (how many products are fully compliant)

### 8. Landing Page & Marketing Site
- Clear value proposition
- Feature overview with visuals
- Pricing page (Free / Pro / Studio tiers)
- Sample passport page demo
- Blog section for compliance guides and SEO content

### 9. Privacy & GDPR Compliance
- Cookie consent banner (Accept / Reject equally visible)
- Privacy policy page
- Terms of service page
- Analytics only after consent (defer loading)
- Data export (download all product data as JSON)
- Account deletion with full data purge

### 10. Responsive Design
- Mobile-first layout for all dashboard screens
- Passport creation wizard works on mobile
- Passport pages optimized for phone scanning

---

## Should Have (Important, Not Launch-Blocking)

Ship these shortly after launch or in v1.1.

### 11. Scan Analytics
- Track how many times each passport QR code is scanned
- Basic scan analytics: total scans, scans over time, geographic breakdown (country-level)
- Dashboard view of most-scanned products

### 12. Custom Branding (Pro Feature)
- Upload brand logo to passport pages
- Custom color accent on passport pages
- Remove "Powered by PassportForge" footer
- Custom brand description on passport pages

### 13. Bulk CSV Import (Studio Feature)
- Upload CSV with product data
- Column mapping interface (match CSV columns to PassportForge fields)
- Import preview with validation errors shown before commit
- Import history log

### 14. Team Access (Studio Feature)
- Invite team members by email
- Roles: Owner, Editor
- Activity log showing who edited what

### 15. Subscription & Billing
- Stripe integration for Pro and Studio plans
- Monthly and annual billing
- Plan upgrade/downgrade
- Invoice history
- Free tier enforcement (10 product limit)

---

## Could Have (Post-Launch, v2+)

### 16. API Access (Studio Feature)
- REST API for CRUD operations on products and passports
- API key management
- JSON-LD structured data output (for SEO / machine-readable compliance)
- Webhook notifications for passport updates

### 17. Custom Domain for Passport Pages
- Connect your own domain (e.g., passports.mybrand.com)
- SSL certificate provisioning
- DNS setup instructions

### 18. NFC Tag Support
- Generate NFC-compatible URLs
- Instructions for programming NFC tags
- NFC tag starter kit purchase link (partner/affiliate)

### 19. Multi-Language Passport Pages
- Passport page content in multiple EU languages (EN, DE, FR, ES, IT, NL, PT)
- Language auto-detection based on scanner's browser locale
- Manual language switcher on passport page

### 20. Embeddable Widget
- Embeddable passport summary widget for external websites (WooCommerce, WordPress, etc.)
- Lightweight JS snippet (<5KB)
- Customizable appearance

### 21. Compliance Report Export
- Generate PDF compliance report per product
- Summary report for all products (useful for wholesale buyers and audits)
- Include all ESPR-required fields with validation status

### 22. Template Marketplace
- Premium passport page designs created by designers
- Browse and purchase templates (30% platform cut)
- Preview templates before buying

---

## Won't Have (Explicitly Out of Scope for MVP)

- **Full supply chain traceability** — we track material origins at the brand level, not factory-level tier 1/2/3 supplier chains. Enterprise tools handle this.
- **Life Cycle Assessment (LCA) calculations** — we accept user-provided environmental data but don't calculate carbon footprints, water usage, etc.
- **EU DPP registry integration** — the registry hasn't launched yet. When it does, we'll add API integration.
- **E-commerce platform plugins** (Shopify app, WooCommerce plugin) — passport pages work via URL/QR, no platform integration needed for MVP.
- **Physical product ordering** (QR stickers, NFC tags) — users print their own or use third-party printing services.
- **AI-powered data completion** — won't auto-fill product data from photos or descriptions. Users provide their own data.
- **Product serialization** (unique passport per individual item) — MVP handles passports at the product/SKU level, not individual item serial numbers.
- **Circularity features** (resale, repair marketplace, take-back programs) — future roadmap.
- **Mobile native app** — web app is sufficient, mobile-responsive design covers phone use.
