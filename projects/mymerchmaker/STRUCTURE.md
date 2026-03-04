# Project Structure: MyMerchMaker

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js App Router)         │
│                                                          │
│  Landing Page → Browse Products → Design Studio          │
│  → Customize → Cart → Checkout → Order Tracking          │
│                                                          │
│  State: Zustand (cart, design) + TanStack Query (API)    │
└────────────────────────┬────────────────────────────────┘
                         │ API Routes + Server Components
                         ▼
┌─────────────────────────────────────────────────────────┐
│                    NEXT.JS API LAYER                     │
│                                                          │
│  /api/ai/generate     → Replicate API (image gen)        │
│  /api/ai/style        → Replicate API (style transfer)   │
│  /api/ai/remove-bg    → Replicate API (background rm)    │
│  /api/products        → Printify API (catalog)           │
│  /api/orders          → Printify API (fulfillment)       │
│  /api/checkout        → Stripe Checkout                  │
│  /api/webhooks/stripe → Stripe webhook handler           │
│  /api/webhooks/printify → Printify webhook handler       │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────┬───────────┼──────────┬─────────────────────┐
│  Supabase  │  Stripe   │ Printify │    Replicate AI     │
│  (DB/Auth/ │  (Payment)│  (POD)   │   (Image Gen/       │
│   Storage) │           │          │    Style Transfer)   │
└────────────┘───────────┘──────────┘─────────────────────┘
```

## Directory Layout

```
app/
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── .env.example
├── .gitignore
│
├── public/
│   ├── favicon.ico
│   └── og-image.png
│
├── src/
│   ├── app/                        # Next.js App Router pages
│   │   ├── layout.tsx              # Root layout (providers, header, footer)
│   │   ├── page.tsx                # Landing page
│   │   ├── globals.css             # Tailwind imports + custom vars
│   │   │
│   │   ├── products/
│   │   │   ├── page.tsx            # Browse all products
│   │   │   └── [category]/
│   │   │       └── page.tsx        # Products by category
│   │   │
│   │   ├── create/
│   │   │   └── [productId]/
│   │   │       └── page.tsx        # Design Studio (main creation page)
│   │   │
│   │   ├── cart/
│   │   │   └── page.tsx            # Shopping cart
│   │   │
│   │   ├── checkout/
│   │   │   ├── page.tsx            # Checkout (redirects to Stripe)
│   │   │   └── success/
│   │   │       └── page.tsx        # Post-purchase confirmation
│   │   │
│   │   ├── orders/
│   │   │   ├── page.tsx            # Order history (auth required)
│   │   │   └── [id]/
│   │   │       └── page.tsx        # Single order tracking
│   │   │
│   │   ├── privacy/
│   │   │   ├── page.tsx            # Privacy policy (server wrapper with metadata)
│   │   │   └── PrivacyPageClient.tsx # Animated privacy page with accordion sections
│   │   │
│   │   ├── terms/
│   │   │   ├── page.tsx            # Terms of service (server wrapper with metadata)
│   │   │   └── TermsPageClient.tsx # Animated terms page with accordion sections
│   │   │
│   │   ├── auth/
│   │   │   └── page.tsx            # Login/signup page
│   │   │
│   │   └── api/
│   │       ├── ai/
│   │       │   ├── generate/
│   │       │   │   └── route.ts    # AI image generation endpoint
│   │       │   ├── style/
│   │       │   │   └── route.ts    # AI style transfer endpoint
│   │       │   └── remove-bg/
│   │       │       └── route.ts    # Background removal endpoint
│   │       │
│   │       ├── products/
│   │       │   └── route.ts        # Proxy to Printify catalog
│   │       │
│   │       ├── orders/
│   │       │   └── route.ts        # Create/read orders via Printify
│   │       │
│   │       ├── checkout/
│   │       │   └── route.ts        # Create Stripe Checkout session
│   │       │
│   │       └── webhooks/
│   │           ├── stripe/
│   │           │   └── route.ts    # Stripe payment webhook
│   │           └── printify/
│   │               └── route.ts    # Printify order status webhook
│   │
│   ├── components/                 # Shared UI components
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Spinner.tsx
│   │   │   └── Select.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       ├── Footer.tsx
│   │       └── MobileNav.tsx
│   │
│   ├── features/                   # Feature-specific code
│   │   ├── products/
│   │   │   ├── ProductCard.tsx     # Product card in catalog (with quick-view trigger)
│   │   │   ├── ProductQuickView.tsx # Product quick-view modal (image gallery, details, sizes, colors)
│   │   │   ├── ProductGrid.tsx     # Grid of product cards
│   │   │   ├── CategoryCard.tsx    # Category selector card
│   │   │   ├── RecentlyViewed.tsx # Horizontal carousel of recently viewed products
│   │   │   ├── useProducts.ts     # TanStack Query hooks for products
│   │   │   └── useRecentlyViewed.ts # Zustand store for recently viewed products (localStorage)
│   │   │
│   │   ├── design/
│   │   │   ├── DesignStudio.tsx    # Main design studio component
│   │   │   ├── DesignCanvas.tsx    # Product preview with design overlay
│   │   │   ├── DesignToolbar.tsx   # Upload/AI/Text/Templates tabs
│   │   │   ├── AIGenerator.tsx     # Prompt-based AI generation UI
│   │   │   ├── StyleTransfer.tsx   # Photo style transfer UI
│   │   │   ├── TextEditor.tsx      # Add text to design
│   │   │   ├── ImageUploader.tsx   # Photo upload with drag-and-drop
│   │   │   ├── DesignTemplates.tsx # Pre-made SVG template gallery (5 categories, 20 templates)
│   │   │   ├── DesignHistory.tsx  # Recently used designs gallery (reuse across products)
│   │   │   ├── TextSuggest.tsx   # AI text suggestion browser (category search, one-click apply)
│   │   │   ├── textSuggestions.ts # 165 curated text suggestions across 11 categories + search logic
│   │   │   ├── PromptSuggest.tsx # AI design prompt inspiration browser (10 categories, search, surprise me)
│   │   │   ├── promptSuggestions.ts # 123 curated AI design prompts across 10 categories + search logic
│   │   │   ├── SizeGuide.tsx     # Size guide modal (category-aware charts, unit toggle, measurement illustration)
│   │   │   ├── useDesign.ts       # Design state management hook
│   │   │   ├── useDesignHistory.ts # Design history store (persisted, max 20 entries)
│   │   │   └── useDesignUndo.ts  # Undo/redo history store (subscribes to useDesign, max 30 snapshots)
│   │   │
│   │   ├── cart/
│   │   │   ├── CartDrawer.tsx      # Cart sidebar/drawer
│   │   │   ├── CartItem.tsx        # Single cart item display
│   │   │   ├── CartCrossSell.tsx   # Cross-sell product recommendations carousel
│   │   │   └── useCart.ts         # Zustand cart store
│   │   │
│   │   ├── checkout/
│   │   │   ├── CheckoutForm.tsx    # Shipping address form
│   │   │   ├── GiftOptions.tsx     # Gift message and options
│   │   │   └── OrderSummary.tsx    # Order total breakdown
│   │   │
│   │   ├── orders/
│   │   │   ├── OrderCard.tsx       # Order card in history
│   │   │   ├── OrderStatus.tsx     # Order status timeline
│   │   │   └── useOrders.ts       # TanStack Query hooks for orders
│   │   │
│   │   ├── home/
│   │   │   ├── Testimonials.tsx     # Customer reviews section (6 testimonials, paginated, stats bar)
│   │   │   └── FeaturedCreations.tsx # Showcase gallery (6 example products, design method badges)
│   │   │
│   │   └── auth/
│   │       └── AuthForm.tsx         # Auth form (uses Supabase directly)
│   │
│   ├── lib/                        # Utilities and clients
│   │   ├── supabase/
│   │   │   ├── client.ts          # Browser Supabase client
│   │   │   └── server.ts          # Server-side Supabase client
│   │   ├── stripe.ts              # Stripe client initialization
│   │   ├── printify.ts            # Printify API client
│   │   ├── replicate.ts           # Replicate AI API client
│   │   ├── constants.ts           # App-wide constants
│   │   └── utils.ts               # General utilities
│   │
│   └── types/                      # Shared TypeScript types
│       ├── product.ts             # Product, Category, Variant
│       ├── design.ts              # Design, DesignElement, Style
│       ├── cart.ts                # CartItem, Cart
│       ├── order.ts               # Order, OrderStatus
│       └── ai.ts                  # AIGenerationRequest/Response
```

## Database Schema

```sql
-- Designs created by users
CREATE TABLE designs (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES auth.users(id) ON DELETE SET NULL, -- nullable for guest designs
  session_id    TEXT, -- for guest tracking
  product_id    TEXT NOT NULL, -- Printify product ID
  image_url     TEXT NOT NULL, -- URL of the design image in Supabase Storage
  prompt        TEXT, -- AI prompt used (if any)
  style         TEXT, -- style transfer type used (if any)
  is_ai         BOOLEAN NOT NULL DEFAULT false,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Orders
CREATE TABLE orders (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  session_id      TEXT,
  stripe_session  TEXT NOT NULL, -- Stripe Checkout session ID
  printify_order  TEXT, -- Printify order ID (set after submission)
  status          TEXT NOT NULL DEFAULT 'pending', -- pending, paid, submitted, printing, shipped, delivered
  shipping_name   TEXT NOT NULL,
  shipping_address JSONB NOT NULL,
  is_gift         BOOLEAN NOT NULL DEFAULT false,
  gift_message    TEXT,
  subtotal        INT NOT NULL, -- in cents
  shipping_cost   INT NOT NULL, -- in cents
  total           INT NOT NULL, -- in cents
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Order items
CREATE TABLE order_items (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id      UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  design_id     UUID NOT NULL REFERENCES designs(id),
  product_id    TEXT NOT NULL, -- Printify product ID
  variant_id    TEXT NOT NULL, -- Printify variant ID (size/color)
  quantity      INT NOT NULL DEFAULT 1,
  unit_price    INT NOT NULL, -- in cents
  product_title TEXT NOT NULL,
  mockup_url    TEXT -- product mockup image URL
);

-- AI usage tracking (for rate limiting)
CREATE TABLE ai_usage (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  session_id  TEXT,
  type        TEXT NOT NULL, -- 'generate', 'style_transfer', 'remove_bg'
  cost_usd    NUMERIC(6,4), -- actual API cost
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_designs_user ON designs(user_id);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_ai_usage_user_date ON ai_usage(user_id, created_at);

-- RLS
ALTER TABLE designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_usage ENABLE ROW LEVEL SECURITY;

-- Designs: users can see their own (or guest designs via session)
CREATE POLICY "Users can view own designs" ON designs FOR SELECT
  USING (auth.uid() = user_id OR session_id = current_setting('app.session_id', true));
CREATE POLICY "Anyone can insert designs" ON designs FOR INSERT WITH CHECK (true);

-- Orders: users can see their own
CREATE POLICY "Users can view own orders" ON orders FOR SELECT
  USING (auth.uid() = user_id OR session_id = current_setting('app.session_id', true));
CREATE POLICY "Anyone can insert orders" ON orders FOR INSERT WITH CHECK (true);

-- Order items: viewable if order is viewable
CREATE POLICY "Users can view own order items" ON order_items FOR SELECT
  USING (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_id AND (orders.user_id = auth.uid() OR orders.session_id = current_setting('app.session_id', true))));

-- AI usage: users can view their own
CREATE POLICY "Users can view own ai_usage" ON ai_usage FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Anyone can insert ai_usage" ON ai_usage FOR INSERT WITH CHECK (true);
```

## Key Architecture Decisions

1. **Guest checkout supported** — Users can create designs and buy without an account. Session-based tracking. Account upgrade preserves history.

2. **API routes as proxy** — All external API calls (Printify, Replicate, Stripe) go through Next.js API routes. Never expose API keys to the client.

3. **Designs stored in Supabase Storage** — AI-generated and uploaded images stored in Supabase Storage buckets. URLs referenced in designs table.

4. **Cart in Zustand (client-side)** — Cart doesn't need server persistence for MVP. Stored in localStorage via Zustand persist middleware.

5. **Webhooks for async updates** — Stripe payment confirmation and Printify order status updates received via webhooks. Stored in database for user-facing order tracking.

6. **AI rate limiting via database** — Track AI usage per user/session in `ai_usage` table. Check count before allowing new generation. Free: 5 generations + 3 style transfers per day.
