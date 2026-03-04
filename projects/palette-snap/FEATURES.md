# Features: PaletteSnap (MoSCoW)

## Must Have — Core Value (MVP Launch)

### Image Upload & Color Extraction
- **Drag-and-drop image upload** — accepts PNG, JPG, WebP, SVG (rasterized); max 10MB
- **Client-side color extraction** using `color-thief.js` — extracts dominant palette (5-8 colors) entirely in the browser; no server needed
- **Palette role assignment** — automatically labels colors as: Primary, Secondary, Accent, Neutral Light, Neutral Dark
- **Color harmonics adjustment** — if extracted colors are too similar, apply slight HSL adjustments to ensure contrast and usability

### Aesthetic Style Presets
- **5 mood/aesthetic tags** user can optionally select before or after upload: Warm Artisan, Minimal Tech, Bold Playful, Professional Clean, Natural Organic
- **Preset influences palette tone** — adjusts saturation/warmth and font suggestion logic based on selected mood
- **Default to "auto" if no tag selected** — system infers from the image's color temperature

### Font Pairing Engine
- **3 font pairing suggestions** for each palette — heading font + body font combos
- **Sourced from Google Fonts API** — free, instant, reliable
- **Logic:** match font personality to aesthetic tag + color palette warmth/weight
- **User can swap individual fonts** from a curated shortlist of 30 high-quality fonts
- **Font preview** — show "Aa Bb Cc" sample + a sample headline/body text block using the actual fonts

### Brand Card Preview
- **Real-time brand card** rendered in-browser — shows color swatches with hex codes, font pairing names, aesthetic tag
- **Card layouts:** 1 design at MVP (vertical card with swatches + typography sample + brand name input)
- **User can enter their brand name** (optional) — displayed on the card
- **PNG download** — download brand card as a 1200×900px PNG image; free tier included

### Zero-Friction Usage
- **No signup required to use** — all core features work anonymously
- **Results appear immediately** — no loading spinners, processing happens in <3 seconds
- **Shareable URL for brand kit** — generate a unique URL with palette encoded in query params (no account needed)

### Pro Account Features ($3.99/mo or $29/yr)
- **Save unlimited brand kits** — stored in user account, nameable ("Aisha's Tote Shop", "Client: Café Luna")
- **Export CSS variables** — ready-to-paste Tailwind/CSS snippet (--color-primary, --color-secondary, etc.)
- **Export Figma-compatible** — copy hex codes and font names in a structured format
- **Multiple card layout options** — 3 additional card designs (horizontal, dark mode, minimal)
- **PDF download** of brand card (in addition to PNG)
- **Font combination pack download** — .txt file with all font names + Google Fonts import URLs

### One-Time Brand Kit Export ($4.99)
- **Single purchase, no subscription** — pay once to unlock full export for the current brand kit
- **Includes:** PNG card, CSS variables snippet, font names + import URLs, hex code list
- **Available to logged-out users** — enables conversion without account creation

---

## Should Have — Important but Not Launch-Blocking

### Enhanced Color Controls
- **Color swap/replace** — click on any extracted color to replace it with a manual hex code entry or color picker
- **Palette regeneration** — re-extract with different algorithm settings (dominant, vibrant, muted)
- **Contrast ratio checker** — badge showing if primary/secondary combos meet WCAG AA

### UI Pattern Samples
- **Preview cards showing colors in context** — button, header, card component rendered using the palette
- **Dark/light background switching** on the preview — see how the palette looks on both

### Brand Name & Tagline on Card
- **Optional tagline field** — shows below brand name on the card

### Account History
- **"Recently created" list** — last 5 kits visible to logged-out users via localStorage (no account needed)
- **Account dashboard** — paginated list of all saved kits with search/filter

---

## Could Have — Post-Launch Enhancements

- **Logo generation integration** — take the brand colors and suggest a simple wordmark/lettermark via AI
- **Palette from URL** — enter a website URL, extract its color palette
- **Team sharing** — share brand kit with collaborators (read-only link or edit access)
- **Canva palette import** — direct "Open in Canva" with colors pre-loaded
- **Brand kit versioning** — maintain a history of revisions
- **Slack/Notion integration** — export brand kit as a formatted document
- **Color names** — friendly names for extracted colors (e.g. "Terracotta Sunset" not just #C1633B)

---

## Won't Have (MVP) — Explicitly Out of Scope

- Logo creation or editing (out of scope — this is a brand kit tool, not a logo maker)
- AI-generated image or visual assets (no Stable Diffusion, no DALL-E)
- Full Figma plugin (too complex for MVP — CSS variable export covers the use case)
- Animated brand kit / motion design
- Multiple users per account / team workspaces
- White-label / agency reseller mode
- Custom font upload (Google Fonts only for MVP)
- Multi-language UI (English only for MVP)
- Native mobile app (web-first; PWA is fine)
- Email templates or marketing kit
- Print-ready CMYK conversion

---

## Safety, Privacy & GDPR Checklist

- [x] **No unnecessary data collection** — image processing is 100% client-side; images never sent to a server
- [x] **Privacy policy page planned** (`/privacy`) — explains what data is collected (email for accounts, payment via Stripe)
- [x] **Cookie consent banner planned** — Accept/Reject equally visible, shown before any analytics load
- [x] **Analytics only after consent** — PostHog or Plausible, deferred until consent given
- [x] **localStorage for anonymous kits** — functional storage (kit state), not tracking; no consent required
- [x] **Delete account & data export** — Pro account users can delete account + export all saved kits as JSON
- [x] **Input validation** — file type and size validation on upload; brand name input sanitized
- [x] **Auth via Supabase Auth** — email/password + optional Google OAuth; no custom auth
- [x] **Rate limiting** — on any server-side endpoints (Stripe checkout, account creation)
- [x] **HTTPS enforced** — Vercel enforces HTTPS automatically
- [x] **No secrets in client code** — Stripe publishable key only (safe), Supabase anon key only (safe with RLS)
- [x] **CORS** — Supabase handles CORS; no custom server to configure
- [x] **SQL injection / XSS / CSRF** — Supabase client handles parameterized queries; no HTML injection points
