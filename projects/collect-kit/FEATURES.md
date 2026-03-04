# Feature Planning: CollectKit (MoSCoW)

## Must Have (MVP Core — Required for Launch)

### Collection Management
- **Add item** — Search database or add manually with: name, category, condition, purchase price, estimated value, photo (up to 3), notes
- **Edit/delete item** — Full CRUD on collection items
- **Collection overview** — Grid and list views of full collection with total value
- **Item detail page** — Shows item with photos, condition, value, history notes
- **200 item free tier limit** — enforced with clear upgrade prompt

### Category Support (Launch with 5):
1. Trading Cards (sports + TCG: searches via community database)
2. Vinyl Records (Discogs catalog integration via their API)
3. Vintage Toys & Action Figures (manual entry + photos)
4. Comics (Comic Vine API)
5. Sneakers (manual entry + photos, Sneaker News price reference)

### Public Collection Profile
- Unique URL: `collectkit.io/@username`
- Grid of collection items (with photos)
- Total item count + estimated value (optional to show)
- Category breakdown
- Share button (copy link, Twitter/X share)

### Trade Matching
- Mark any item as "For Trade" with asking price or "trade only"
- Browse "For Trade" feed — filter by category
- "I have what you want" — mark items from your wishlist when you see someone has it
- Wishlist — mark items you're looking for

### Authentication
- Email + password signup
- Email verification
- Password reset

### GDPR / Privacy
- Cookie consent banner (Accept / Reject equally prominent)
- Privacy policy page
- Account deletion (removes all data)
- Data export (JSON with all collection items)

---

## Should Have (Important — Target for V1.1)

- **Item value history** — track value changes over time (Pro feature teaser in MVP)
- **Collection value over time chart** — see portfolio growth (Pro)
- **CSV export** — export collection as spreadsheet (Pro)
- **Discogs bulk import** — import your Discogs wantlist or collection (Pro)
- **Advanced search/filter** — by category, condition, value range, acquisition date (Pro)
- **Collection statistics** — "Most valuable item", "Newest acquisition", category distribution
- **Notifications** — "Someone wants to trade for your [item]"

---

## Could Have (V2 Roadmap)

- **Price tracking** — automated value updates from eBay sold listings
- **Collection insurance export** — formatted PDF for insurance documentation
- **Mobile app** (Flutter) — companion to the web app
- **Community forums** — per-category discussion threads
- **Verified grading** — show CGC/PSA grade badges on cards
- **Sell listings** — in-app marketplace (vs. trade-only MVP)
- **Achievement badges** — "First rare find", "Collection valued over $1K", etc.

---

## Won't Have (MVP Explicitly Out of Scope)

- In-app payment processing for sales (trade only in MVP)
- CGC/PSA grading integration (complex API)
- Price alerts or automated tracking
- Mobile app
- More than 5 categories at launch
- Social feed/activity stream (too complex for MVP)
- Group collections (family sharing)

---

## Feature Priority Justification

The 200-item limit + trade matching are the two levers that drive free-to-paid conversion:
1. 200 items — serious collectors (Marcus 600, Trevor 400+, Carmen 300+) hit this quickly
2. Trade matching — core community feature that makes CollectKit social, not just a spreadsheet
