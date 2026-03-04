# User Flow: MyMerchMaker

## Primary Flow (Landing → Core Value → Purchase)

**Goal:** User creates a custom product with AI and orders it in under 5 minutes.

```
1. LANDING PAGE
   ┌──────────────────────────────────────────┐
   │  MyMerchMaker              [Sign In]     │
   │                                          │
   │  Turn your ideas into                    │
   │  custom products with AI                 │
   │                                          │
   │  [🎨 Start Creating]   [Browse Products] │
   │                                          │
   │  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐    │
   │  │Mugs│ │Tees│ │Hood│ │Case│ │Tote│     │
   │  └────┘ └────┘ └────┘ └────┘ └────┘    │
   │                                          │
   │  "I made this!" — social proof gallery   │
   └──────────────────────────────────────────┘

2. CHOOSE YOUR PRODUCT
   ┌──────────────────────────────────────────┐
   │  What do you want to create?             │
   │                                          │
   │  ┌──────────┐  ┌──────────┐             │
   │  │  ☕ Mugs  │  │ 👕 T-Shirts│            │
   │  │  from $18 │  │  from $22 │            │
   │  └──────────┘  └──────────┘             │
   │  ┌──────────┐  ┌──────────┐             │
   │  │ 🧥 Hoodies│  │ 📱 Cases  │            │
   │  │  from $38 │  │  from $16 │            │
   │  └──────────┘  └──────────┘             │
   │  ┌──────────┐  ┌──────────┐             │
   │  │ 👜 Totes  │  │ 🏷 Stickers│           │
   │  │  from $15 │  │  from $4  │            │
   │  └──────────┘  └──────────┘             │
   └──────────────────────────────────────────┘

3. DESIGN STUDIO (core experience)
   ┌──────────────────────────────────────────┐
   │  ← Back          Design Your [Mug]       │
   │                                          │
   │  ┌─────────────────┐  ┌───────────────┐ │
   │  │                 │  │ HOW TO DESIGN  │ │
   │  │   LIVE PREVIEW  │  │               │ │
   │  │   (product with │  │ [📷 Upload]   │ │
   │  │    design)      │  │ [🤖 AI Create]│ │
   │  │                 │  │ [✏️ Add Text] │ │
   │  │                 │  │ [🎨 Templates]│ │
   │  │                 │  │               │ │
   │  └─────────────────┘  │ ───────────── │ │
   │                       │ Design tools  │ │
   │  [Rotate] [Zoom]      │ (crop, move,  │ │
   │                       │  resize, etc.)│ │
   │                       └───────────────┘ │
   └──────────────────────────────────────────┘

   3a. AI GENERATION (from prompt)
   ┌──────────────────────────────────────────┐
   │  Describe your design:                   │
   │  ┌──────────────────────────────────┐    │
   │  │ A cute cartoon golden retriever  │    │
   │  │ wearing sunglasses               │    │
   │  └──────────────────────────────────┘    │
   │  [Generate 4 Options]                    │
   │                                          │
   │  ┌────┐ ┌────┐ ┌────┐ ┌────┐           │
   │  │ v1 │ │ v2 │ │ v3 │ │ v4 │           │
   │  └────┘ └────┘ └────┘ └────┘           │
   │  Click to select → applies to product   │
   └──────────────────────────────────────────┘

   3b. AI STYLE TRANSFER (from photo)
   ┌──────────────────────────────────────────┐
   │  Choose a style for your photo:          │
   │                                          │
   │  [Cartoon] [Pop Art] [Watercolor]        │
   │  [Line Art] [Pixel Art] [Sticker]        │
   │                                          │
   │  Before → After preview                  │
   │  ┌────────┐    ┌────────┐               │
   │  │Original│ →  │Cartoon │               │
   │  │ Photo  │    │Version │               │
   │  └────────┘    └────────┘               │
   │                                          │
   │  [Use This Design]                       │
   └──────────────────────────────────────────┘

4. CUSTOMIZE & CONFIGURE
   ┌──────────────────────────────────────────┐
   │  Your Custom Mug           $22.00        │
   │                                          │
   │  ┌─────────────────┐                    │
   │  │   Final Preview  │   Size: [11 oz ▼] │
   │  │   (realistic     │   Color: [White▼] │
   │  │    mockup)       │                    │
   │  └─────────────────┘   Qty: [- 1 +]     │
   │                                          │
   │  [🛒 Add to Cart]  [Continue Shopping]   │
   └──────────────────────────────────────────┘

5. CART & CHECKOUT
   ┌──────────────────────────────────────────┐
   │  Your Cart (2 items)                     │
   │                                          │
   │  ┌─────┐ Custom Mug - 11oz White  $22   │
   │  │ img │ Golden Retriever Cartoon        │
   │  └─────┘ [Edit] [Remove]                │
   │                                          │
   │  ┌─────┐ Custom Tee - L Black     $28   │
   │  │ img │ "Stay Weird" Design             │
   │  └─────┘ [Edit] [Remove]                │
   │                                          │
   │  ─────────────────────────               │
   │  Subtotal:                    $50.00     │
   │  Shipping:                     $5.99     │
   │  Total:                       $55.99     │
   │                                          │
   │  [☐ Ship as gift to someone else]        │
   │                                          │
   │  [💳 Checkout with Stripe]               │
   └──────────────────────────────────────────┘
```

**Clicks to value:** 3 (choose product → upload/generate design → see preview)
**Clicks to purchase:** 6 (choose product → design → customize → cart → checkout → pay)

## Secondary Flows

### Flow: Browse Products
```
Landing → Browse Products
├── Category Grid (Mugs, T-Shirts, Hoodies, etc.)
├── Click category → Product listing with prices
├── Click product → Design Studio
└── Filter by: Price, Color, New
```

### Flow: AI Generation
```
Design Studio → "AI Create" tab
├── Enter prompt text
├── Click "Generate" → 4 AI options appear (3-5 sec)
├── Select one → applied to product preview
├── Optionally: "Regenerate" for new options
└── Can adjust position/size on product
```

### Flow: Photo Style Transfer
```
Design Studio → "Upload" tab → upload photo
├── Photo placed on product
├── "Transform with AI" button appears
├── Choose style (Cartoon, Pop Art, Watercolor, etc.)
├── AI processes (3-5 sec) → shows before/after
├── "Use This" → transformed image on product
└── Can switch styles or use original
```

### Flow: Sign Up / Log In
```
[Sign In] button or prompted at checkout
┌──────────────────────────────────────────┐
│  Sign in to save your designs            │
│                                          │
│  [🔵 Continue with Google]               │
│                                          │
│  ─── or ───                              │
│                                          │
│  Email:    [________________]            │
│  Password: [________________]            │
│                                          │
│  [Sign Up]     Already have an account?  │
│                [Log In]                  │
└──────────────────────────────────────────┘

- Google OAuth = primary (1 click)
- Guest checkout allowed (no account required to buy)
- Account benefits: order history, saved designs, AI usage tracking
```

### Flow: Order Tracking
```
After purchase → order confirmation page
├── Order number
├── Estimated delivery (5-10 business days)
├── Email confirmation with tracking link
└── Order status page (Processing → Printing → Shipped → Delivered)

Status updates come from Printify webhook → stored in Supabase → displayed to user
```

### Flow: Gift Order
```
Cart → "Ship as gift" checkbox
├── Recipient name & address
├── Gift message (optional, 200 char max)
├── Sender info not included on package
└── Recipient gets email with tracking (optional)
```
