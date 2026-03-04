# User Flow: CollectKit

## Critical Path: New Collector → First "Aha Moment"

**Goal:** User must reach their "aha moment" (seeing their collection value in one place) within 10 minutes of signing up.

### Flow 1: New User Onboarding

```
Landing Page
├── Hero: "Your entire collection. One beautiful place."
├── Screenshot grid showing card/vinyl/toy collections
├── "Start Free" CTA → Signup
│
Signup (/signup)
├── Email + password
├── Email verification (optional — can skip for now, verify later)
├── Category selection: "What do you collect?" (multi-select, 5 categories shown)
│   └── Selected categories personalize the dashboard
├── → Redirect to Dashboard (empty state)
│
Dashboard — Empty State (/dashboard)
├── "Your collection is empty — add your first item"
├── "Add Item" button (large, prominent)
├── Category tabs (Cards | Vinyl | Toys | Comics | Sneakers | All)
└── → Add Item flow
```

### Flow 2: Adding an Item

```
Add Item (/dashboard/add)
├── Step 1: Choose Category (if not set)
├── Step 2: Search Database
│   ├── Type: "Patrick Mahomes 2017"
│   ├── Results appear (name, set, image thumbnail)
│   ├── OR: "Can't find it? Add manually"
│   └── Select item → pre-fills name, set, image
├── Step 3: Item Details
│   ├── Condition (10 options for cards: PSA 1-10 / BGS / raw | Good/VG/Near Mint/Mint for others)
│   ├── Purchase price (optional)
│   ├── Purchase date (optional)
│   ├── Upload photos (up to 3, drag-and-drop or tap)
│   ├── Notes (freetext)
│   └── "Save to Collection"
├── → Item appears in collection grid
└── → "Add another" or "View Collection"
```

### Flow 3: Viewing Collection

```
Dashboard (/dashboard)
├── Header: "Your Collection — 47 items — Est. Value: $1,240"
├── Category tabs filter by type
├── Grid view: item cards with photo, name, condition, value
├── List view: sortable table (by value, date, condition)
├── Click item → Item Detail page
│
Item Detail (/item/:id)
├── Photos carousel
├── Name, set, condition, grade
├── Purchase price vs. estimated value (profit/loss indicator)
├── "Mark as For Trade" toggle
├── Notes
├── Edit / Delete buttons
└── ← Back to Collection
```

### Flow 4: Public Profile

```
My Profile (/profile)
├── @username, avatar, bio
├── Collection Stats: X items, $X estimated value, Y categories
├── Collection Grid (public view — items without purchase price)
├── "For Trade" badge on items marked for trade
├── Copy link: collectkit.io/@marcus
└── Share → Twitter/X, copy to clipboard
```

### Flow 5: Browsing Trades

```
Trade Feed (/explore)
├── "Looking for: [search]" bar
├── Filter: Category, Condition, Value range
├── Feed: items marked "For Trade" by community
├── Item card: photo, name, collector handle, condition, asking value
├── Click → "I'm interested" → Opens trade message thread
│   └── Message thread: propose what you'd trade for it
├── "My Wishlist" tab — add items you're looking for
└── "Matched!" notification — someone has what you need
```

### Flow 6: Upgrade to Pro

```
Free tier hit (200 items)
├── Toast: "You've reached your free collection limit (200 items)"
├── Banner in dashboard: "Upgrade to Pro — unlimited items, value history, CSV export"
├── Upgrade page (/upgrade)
│   ├── Plan comparison (Free vs Pro)
│   ├── Monthly ($5.99) vs Annual ($49.99) toggle
│   └── Stripe checkout → success page
└── → Return to dashboard, limit removed
```

### Flow 7: Account Settings

```
Settings (/settings)
├── Profile: name, username, avatar, bio, privacy (public/private collection)
├── Preferences: default category, view mode (grid/list)
├── Data: Export as JSON
├── Danger Zone: Delete Account (confirmation required, 2-step)
└── Cookie Preferences: revoke/update consent
```

## Screen Map Summary

| Route | Page | Notes |
|-------|------|-------|
| `/` | Landing | Hero, features, social proof, CTA |
| `/signup` | Sign Up | Email + password + category selection |
| `/login` | Log In | Email + password |
| `/dashboard` | My Collection | Grid/list, filters, value summary |
| `/dashboard/add` | Add Item | Search + manual add |
| `/item/:id` | Item Detail | Photos, info, trade toggle |
| `/@:username` | Public Profile | Shareable collection page |
| `/explore` | Trade Feed | Browse for-trade items, wishlist |
| `/upgrade` | Upgrade | Pro pricing page |
| `/settings` | Settings | Profile, export, delete account |
| `/privacy` | Privacy Policy | GDPR compliance |
| `*` | 404 | Not found page |
