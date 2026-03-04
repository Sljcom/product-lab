# MyMerchMaker — Project Context

## Overview
MyMerchMaker is an AI-powered custom merchandise platform. Users upload photos, generate designs from text prompts, remix existing images with AI (img2img), combine multiple images into composites, or apply AI style transfers, then order those designs printed on products (mugs, t-shirts, hoodies, phone cases, tote bags, stickers). Built with Next.js 16 + Tailwind v4 + TypeScript, backed by Supabase (auth/db/storage), Stripe (payments), Printify (fulfillment), and Replicate (AI).

## Tech Stack
- **Framework:** Next.js 16 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4, clsx, framer-motion
- **State:** Zustand (cart, design, design-history, wishlist, toasts, undo), TanStack Query (server state)
- **Auth/DB/Storage:** Supabase
- **Payments:** Stripe Checkout
- **Fulfillment:** Printify API
- **AI:** Replicate (SDXL generation, SDXL img2img, style transfer, background removal)
- **Icons:** Lucide React
- **Fonts:** Inter (body via next/font), Space Grotesk (headings via next/font), 21 design fonts for text overlay (Google Fonts, dynamically loaded)
- **Dark mode:** next-themes (class-based, system/light/dark) — full coverage across all components
- **Security:** DOMPurify for HTML sanitization

## Architecture
```
src/
├── app/           # Next.js App Router pages + API routes
│   ├── api/       # 15 API endpoints (ai/generate, ai/img2img, ai/style, ai/remove-bg, ai/usage, products/, orders/, checkout/, etc.)
│   ├── product/[productId]/  # Product detail page with server-side metadata + JSON-LD + per-product OG/Twitter images
│   │   ├── page.tsx           # Server page: metadata, JSON-LD, client component mount
│   │   ├── ProductDetailClient.tsx  # Full product detail UI
│   │   ├── opengraph-image.tsx      # Dynamic per-product OG image (edge, 1200x630)
│   │   └── twitter-image.tsx        # Dynamic per-product Twitter card (edge, 1200x600)
│   ├── my-designs/page.tsx  # Design gallery — browse, filter, download, apply designs to products
│   ├── opengraph-image.tsx   # Root OG image (edge runtime, 1200x630 branded PNG)
│   ├── twitter-image.tsx     # Root Twitter card image (edge runtime, 1200x600 branded PNG)
│   ├── manifest.ts  # PWA web app manifest (standalone, themed, with icons)
│   ├── robots.ts  # Dynamic robots.txt generation
│   ├── sitemap.ts # Dynamic XML sitemap (static pages + categories + Printify products)
│   └── [pages]    # ~16 pages (home, products, product detail, create, cart, orders, my-designs, auth, settings, etc.)
├── components/    # Shared UI (Button, Card, Input, Textarea, Skeleton, ColorSwatchList, SanitizedHtml, AriaLiveAnnouncer, SearchModal, BeforeAfterSlider, ConfettiCelebration, EstimatedDelivery, SocialProofNotification, etc.)
│   ├── layout/    # Header (with global search + My Designs nav), Footer, MobileNav
│   ├── illustrations/  # 12 custom SVG illustrations for empty/error states
│   └── skeletons/ # Loading skeleton components per page type
├── features/      # Feature modules (auth, cart, design, home, orders, products, wishlist)
├── lib/           # Utilities, API clients (stripe, supabase, printify, replicate), stores, colors, product-utils, useFocusTrap
└── types/         # TypeScript interfaces (cart, design, order, product)

public/
└── icons/         # PWA app icons (192/512 regular + maskable, apple-touch-icon, favicons)
```

## Key Files
| File | Purpose |
|------|---------|
| `app/page.tsx` | Landing page (hero, how-it-works, categories, interactive AI showcase, featured creations, testimonials, FAQ, CTA) |
| `features/home/AIShowcase.tsx` | Interactive AI style transfer demo: 6 clickable style tabs with animated before/after SVG illustrations, auto-rotation, feature pills, CTA |
| `app/product/[productId]/ProductDetailClient.tsx` | Product detail page: image gallery with hover zoom + lightbox + touch swipe, pricing, reviews, variants, color swatches, estimated delivery, trust badges, related products, CTA, sticky bottom CTA bar |
| `app/my-designs/page.tsx` | Design gallery page: card grid, filter by type (upload/AI/style/template), sort, stats bar, download, apply design to product, empty state illustration |
| `app/cart/page.tsx` | Cart page: items, order summary, free shipping progress bar, promo codes, **bundle discounts**, gift checkout, design previews, estimated delivery, cross-sell, saved for later, trust signals |
| `app/layout.tsx` | Root layout: metadataBase, icons, twitter card config, fonts, Providers, Header, Footer, CookieConsent, ToastContainer, SocialProofNotification, skip-to-content link |
| `features/design/DesignStudio.tsx` | Main design page: canvas + toolbar + variant selector + bulk size selector + **bundle builder** + add-to-cart with success modal + keyboard shortcuts |
| `features/design/DesignCanvas.tsx` | Interactive canvas: drag/resize/rotate design on product mockup, keyboard nudge/resize/rotate, blend mode + opacity controls for mockup realism |
| `features/design/DesignToolbar.tsx` | 8-tab ARIA tablist (Upload, AI Create, AI Remix, Style Transfer, Compose, Text, Templates, History) |
| `features/design/BundleBuilder.tsx` | Multi-product bundle builder: select products to create matching set, tiered bundle discounts (10% off 3+, 15% off 5+), pricing breakdown, add bundle to cart |
| `features/design/useDesignHistory.ts` | Zustand store (localStorage-persisted) for design history: DesignHistoryEntry type, add/remove/clear, max 20 entries |
| `components/SearchModal.tsx` | Global Cmd+K search modal: searches products, categories, pages (including My Designs) with keyboard nav, ARIA combobox |
| `components/SocialProofNotification.tsx` | Social proof "someone just ordered" popups on browsing pages: simulated data, rate-limited, progress bar, dismissable |
| `lib/useFocusTrap.ts` | Reusable focus trap hook for modal accessibility: Tab/Shift+Tab cycling, auto-focus first element, focus restore on close |
| `components/ui/Button.tsx` | Premium button: gradient variants, multi-layer brand shadows, tactile press feedback, loading spinner |
| `app/globals.css` | Tailwind v4 theme (brand/accent colors), dark mode, shimmer, shake, slider, scrollbar CSS |

## SEO, Social & PWA
- Root + per-product dynamic OG images and Twitter cards (edge runtime)
- PWA manifest with themed app icons (192/512 regular + maskable)
- Dynamic robots.txt and XML sitemap with all products + my-designs page
- JSON-LD Product structured data on product pages

## Data Model
- **designs** — User designs (image URLs in Supabase Storage)
- **design-history** — Client-side localStorage (`mmm-design-history`): array of DesignHistoryEntry (id, imageUrl, thumbnailUrl, label, isAiGenerated, aiPrompt, aiStyle, createdAt), max 20 entries
- **orders** — Order history with Stripe session IDs, status tracking
- **order_items** — Individual items per order (product, variant, quantity, design)
- **ai_usage** — Rate limit tracking per session/user
- RLS policies for user privacy + guest checkout

## User Flow
Products -> Product Detail Page -> Design Studio -> Cart -> Checkout -> Order Confirmation
My Designs page -> Select design -> Design Studio (with design pre-loaded)

## Current State
**Complete and polished MVP.** All 5 Must Have features built. 40+ improvement sessions covering:
- Full design studio with upload, cropping, print quality indicator, AI generation, AI remix, style transfer, compositing, text (21 fonts), templates, history, undo/redo, export, keyboard shortcuts, background removal, bulk size ordering, **mockup realism** (blend modes + opacity)
- **My Designs gallery page** (`/my-designs`) — standalone page to browse, filter, sort, download, and apply past designs to products
- **Multi-product bundle builder** with tiered discounts (10% off 3+, 15% off 5+) — select products, see live pricing, add matching set to cart
- Product detail page with image gallery (hover zoom, lightbox with focus trap, touch swipe), pricing, reviews, variants, estimated delivery, trust badges, related products, recently viewed
- Product catalog with categories, search, sort, price filter, quick view, wishlist, recently viewed, **hover image swap** (crossfade to 2nd image), **color swatch preview** on cards
- Cart with free shipping progress, cross-sell, promo codes, **bundle discounts** (auto-detected), gift checkout, design previews, estimated delivery, save for later
- Orders with animated timeline, order cards, detail pages
- Settings with cookie preferences, data export, account deletion, dark mode
- Landing page with interactive AI showcase, testimonials, featured creations, trust badges, FAQ
- Cookie consent with granular preferences, privacy/terms pages with accordion sections
- Full dark mode, micro-interactions, framer-motion animations throughout
- Global search (Cmd+K), confetti celebration, ARIA live announcements
- **Social proof notification toasts** — "someone just ordered" popups on browsing pages with animated progress bar, simulated data, rate limiting
- **Focus trap on all 10 modal dialogs** for WCAG-compliant keyboard accessibility
- **Skip-to-content navigation** for keyboard/screen reader users (WCAG 2.4.1)
- **Premium UI components** — Button with gradients/shadows, Card with variant system, Input/Textarea with inset shadows and error animations
- Complete SEO infrastructure: robots.txt, XML sitemap, JSON-LD, metadataBase
- Social sharing images: Root + per-product OG and Twitter cards
- PWA support: Web app manifest, themed app icons
- **Zero ESLint errors and warnings** — all React hooks rules, unused imports, and ref-in-render issues resolved

## Known Issues
- Email notifications not implemented (Resend planned but not built)
- Creator storefronts not built (Could Have feature)
- Realistic product mockup rendering (3D perspective warping of design onto product surface) not yet implemented — CSS blend modes added to simulate print realism, but true perspective distortion is not done
- Bundle discount is client-side only — not enforced at Stripe checkout (would need server-side validation for production)

## Recent Changes
1. **Dark Mode Completeness Fix** (2026-02-25) — Fixed dark mode gaps in 6 components: `RecentlyViewed` (carousel cards, headings, prices — affects 4 pages), `my-designs/page.tsx` (hover overlay buttons), `AIGenerator.tsx` ("Use this design" overlay), `WishlistButton.tsx` (both wishlisted/non-wishlisted states), `BeforeAfterSlider.tsx` (slider handle). All elements now render correctly in dark mode.
2. **Transparent Pricing Showcase** (2026-02-25) — New `PricingShowcase` homepage section showing all 6 product categories with starting prices ($4–$35), category-colored accent cards, "Popular" badge on T-Shirts, "Included with every order" value props grid (free AI tools, style transfers, shipping, no minimums), bundle discount callout. Sorted low→high for visual pricing flow. Placed between FAQ and CTA sections for conversion optimization. Full dark mode, responsive 2→6 column grid.
3. **Creation Marquee — Auto-Scrolling Prompt Showcase** (2026-02-25) — New `CreationMarquee` component: two rows of 8 creation cards auto-scrolling in opposite directions with CSS-based infinite scroll, pause on hover, gradient fade edges, `prefers-reduced-motion` support.
4. **Social Proof Notification Toasts** (2026-02-25) — "Someone just ordered" popups on browsing pages with simulated data, progress bar countdown, rate limiting (max 3/page, 18-40s intervals).
5. **My Designs Gallery Page** (2026-02-25) — `/my-designs` page: card grid with design thumbnails, type badges, stats bar, filter pills, sort toggle, download action, custom SVG illustration.
