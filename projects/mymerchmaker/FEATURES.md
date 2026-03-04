# Feature Plan: MyMerchMaker

## Must Have (MVP Launch Blockers)

1. **Product Catalog** — Browse products by category (mugs, t-shirts, hoodies, phone cases, tote bags, stickers). Show product images, pricing, and available options (sizes, colors). Data pulled from Printify API catalog.

2. **Photo Upload & Basic Editing** — Upload images (JPG, PNG, SVG). Crop, resize, and position on product. Live preview on product mockup. Auto-check resolution for print quality. Background removal (via AI API).

3. **AI Design Generation** — Generate designs from text prompts ("galaxy cat wizard," "minimalist mountain landscape"). Generate 4 options per prompt. User selects favorite and applies to product. Free tier: 5 generations/day.

4. **AI Style Transfer** — Upload a photo and transform it: cartoon, pop art, watercolor, line art, pixel art, sticker-style. Free tier: 3 style transfers/day.

5. **Product Customization & Checkout** — Position design on product. Add text (font, size, color). Select size/color variants. Add to cart. Checkout via Stripe. Order submitted to Printify for fulfillment.

## Should Have (Important, Not Blocking)

1. **User Accounts & Order History** — Sign up / log in. View past orders and status. Re-order or re-design from previous designs. Save designs as drafts.

2. **Gift Flow** — Ship to different address. Add gift message. Gift wrap option (if Printify supports).

3. **Product Search & Filters** — Search products by name. Filter by category, price range. Sort by popular, new, price.

4. **Social Sharing** — Share product mockup image to Instagram/Facebook/WhatsApp. "I made this!" social card with product preview.

5. **Design Gallery / Templates** — Pre-made design templates and graphics (holiday themes, patterns, illustrations). Users can customize templates instead of starting from scratch.

## Could Have (Post-Launch)

1. **AI Text Generation** — AI suggests catchphrases, quotes, or typography compositions based on user intent ("something funny for my sister's birthday").

2. **Creator Storefronts** — Creators can set up a mini storefront with their designs. Share link. Earn margin on sales.

3. **Bulk Ordering** — Quantity discounts for 10+ units. Size distribution selector. Event/team ordering flow.

4. **Design Collaboration** — Share design link with someone for feedback before ordering.

5. **Multi-Product Bundles** — Create a matching set (mug + t-shirt + sticker) with the same design. Bundle discount.

## Won't Have (Explicitly Out of Scope for MVP)

1. **Native Mobile Apps** — Web only for MVP. PWA for mobile.
2. **Inventory/Warehousing** — 100% POD. No inventory management.
3. **Full E-commerce Storefront** — No "shop" with multiple sellers. This is a creation tool.
4. **Subscription Boxes** — No recurring product deliveries.
5. **Physical Store Integration** — No in-store pickup or local print.
6. **Multi-Language Support** — English only for MVP.
7. **Video/GIF on Products** — Static images only for now.
