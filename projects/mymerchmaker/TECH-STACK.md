# Tech Stack: MyMerchMaker

## Platform
- **Type:** Online Store / E-commerce — needs SSR for SEO (product pages, social sharing, Google Shopping)
- **Skills File:** `skills/nextjs.md`

## Frontend
- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** TailwindCSS 4 + clsx for conditional classes
- **State Management:**
  - `useState` for local component state
  - Zustand for global client state (cart, design studio state)
  - TanStack Query for server state (products, orders)
- **Forms:** React Hook Form + Zod for validation
- **Image Handling:** Next.js Image component for optimization, canvas API for design preview
- **TypeScript:** strict: true, noUncheckedIndexedAccess, no `any`

## Backend (Next.js API Routes + Supabase)
- **Database:** Supabase (PostgreSQL) — orders, users, designs, cart
  - RLS on all tables
- **Auth:** Supabase Auth — Google OAuth + email/password
  - Guest checkout supported (no auth required to purchase)
- **Storage:** Supabase Storage — for user-uploaded images and generated designs
- **Payments:** Stripe Checkout — handles payment, tax calculation
- **Email:** Resend (free tier: 3,000 emails/mo) — order confirmation, shipping updates

## External APIs

### Print-on-Demand: Printify API v2
- **Purpose:** Product catalog, mockup generation, order submission, order tracking
- **Authentication:** Personal Access Token (free)
- **Key Endpoints:**
  - `GET /shops/{id}/products` — list products
  - `POST /shops/{id}/products` — create product with design
  - `POST /shops/{id}/orders` — submit order for fulfillment
  - `GET /shops/{id}/orders/{id}` — track order status
- **Webhooks:** Order status updates (processing → shipped → delivered)

### AI Image Generation
- **Primary:** Replicate API (pay-per-use, no minimum)
  - Image generation: SDXL or Flux models (~$0.01-0.03/image)
  - Style transfer: Various models (~$0.02-0.05/image)
  - Background removal: rembg model (~$0.001/image)
  - Image upscaling: Real-ESRGAN (~$0.01/image)
- **Fallback:** OpenAI DALL-E API ($0.02-0.04/image)
- **Why Replicate over direct APIs:** Single billing, model marketplace, easy to swap models, Webhook support for async processing

### Cost Per Order (AI)
| Operation | Cost |
|-----------|------|
| Background removal | $0.001 |
| Style transfer | $0.03 |
| Image generation (4 options) | $0.08 |
| Image upscaling | $0.01 |
| **Typical order (2-3 AI ops)** | **$0.05-0.12** |

## Infrastructure
- **Hosting:** Vercel — SSR for product pages, API routes, edge functions
- **CDN:** Vercel Edge Network (included)
- **Domain:** ~$12/year (mymerchmaker.com or similar)

## Estimated Cost

| Item | Startup | Monthly (0-100 orders) |
|------|---------|------------------------|
| Vercel (free tier) | $0 | $0 |
| Supabase (free tier) | $0 | $0 |
| Printify (free tier) | $0 | $0 |
| Stripe (2.9% + $0.30/tx) | $0 | ~$1.50/order |
| Replicate AI API | $20 credit | ~$5-15 |
| Domain | $12/year | $1/mo |
| Resend (free tier) | $0 | $0 |
| **Total** | **~$32** | **~$6-16** |

Breakeven at ~10-20 orders/month (assuming $8-12 margin per order).

## Rationale

**Why Next.js (not React + Vite)?**
- Product pages need SEO (Google Shopping, social sharing)
- SSR for product catalog pages (crawlable by search engines)
- API routes handle Printify webhooks and Stripe webhooks
- OG image generation for social sharing of product previews

**Why Printify (not Printful)?**
- Free tier (no subscription needed)
- Larger product catalog (900+ products)
- Multiple print providers = competitive pricing
- REST API with good documentation

**Why Replicate (not OpenAI directly)?**
- Access to many models (SDXL, Flux, style transfer, bg removal, upscaling) through one API
- Pay-per-use, no minimum
- Can swap models easily as better ones become available
- Async processing with webhooks (AI generation can take 5-30 seconds)

**Why Stripe Checkout (not custom payment form)?**
- PCI compliance handled by Stripe
- Built-in tax calculation (important for e-commerce)
- Support for multiple payment methods (cards, Apple Pay, Google Pay)
- Checkout sessions with built-in fraud protection
