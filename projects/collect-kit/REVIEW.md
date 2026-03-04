# Phase 6 Review: CollectKit

**Reviewer:** Autonomous pipeline (Phase 6)
**Date:** 2026-02-18
**Build:** TypeScript 0 errors, Vite production build passes, dev server HTTP 200

---

## Persona Walkthroughs

### Marcus (Card Collector) — 5/5
- **Signup:** Quick, demo mode auto-fills. Clear demo mode banner.
- **Add Item:** Category selection (cards), condition (near-mint), grade (PSA 9), purchase price, estimated value, for-trade toggle all work.
- **Dashboard:** 12 demo items visible, grid/list toggle works, category pills filter correctly, search filters by name/description/notes.
- **Item Detail:** Value display shows gain/loss percentage with color coding (mint for gain). Purchase price vs estimated value comparison works.
- **Explore:** Trade feed shows 6 demo listings from different users. Interest modal works with textarea.
- **Profile:** Avatar initial, display name, bio, item count, estimated value, share link (clipboard copy with feedback).
- **Verdict:** All core flows work. Marcus would get value immediately.

### Elena (Vinyl Obsessive) — 4/5
- **Landing:** Hero with custom SVG shelf illustration looks polished. Amber glow creates premium feel.
- **Dashboard:** Category filter to "Vinyl" shows 3 records. Grid view displays item names well.
- **Item Detail:** Shows album details, condition, estimated value with gain indicator.
- **Gap:** No bulk import from Discogs (expected — documented as Should Have).
- **Verdict:** Visual quality would impress Elena. Missing import would delay her Pro conversion (as predicted in personas).

### Trevor (Multi-Category Collector) — 5/5
- **Dashboard Stats:** Shows total items (12), estimated value ($5,130), categories (5). All calculated correctly from demo data.
- **Category Switching:** Clicking between Cards, Vinyl, Toys, Comics, Sneakers filters instantly.
- **Item Detail:** Each category's items display correctly with appropriate metadata.
- **Settings → Export:** JSON export downloads complete collection + wishlist + profile data.
- **Verdict:** The multi-category dashboard with unified value is exactly Trevor's "aha moment."

### Jordan (Pokemon Grinder) — 3/5
- **Free Tier:** No explicit 200-item limit enforcement in MVP (correctly scoped as server-side in production).
- **Wishlist:** Add items with max price, delete works. Empty state illustration is nice.
- **Upgrade Page:** Clear Free vs Pro comparison. Monthly/annual toggle with "Save 30%" label. $5.99/mo or $49.99/yr pricing.
- **Gap:** No real-time pricing integration (expected — Phase 2 roadmap feature).
- **Verdict:** Jordan would use it for portfolio tracking but may stay on free tier (as predicted).

### Carmen (Reseller) — 4/5
- **Add Item:** Purchase price field captures her cost basis. Estimated value captures current market price.
- **Dashboard:** CollectionStats shows total value across her inventory.
- **Export:** JSON download includes all items with purchase prices — usable for tax records.
- **Delete Account:** Typed "DELETE" confirmation modal works correctly.
- **Gap:** No profit/loss summary view (Should Have feature for V1.1).
- **Verdict:** Carmen would use it as inventory management. Pro upgrade for unlimited items.

---

## Accessibility Audit

### Passing
- **Semantic HTML:** Proper use of `<nav>`, `<main>`, `<section>`, `<h1>`-`<h3>` hierarchy throughout
- **Form Labels:** Input component uses `htmlFor`/`id` pairing via `useId()`. All inputs have labels.
- **Error States:** `aria-invalid` and `aria-describedby` on Input component errors
- **Modal:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby="modal-title"`, Escape key dismisses, body scroll locked
- **Focus Management:** Global `focus-visible` outline (2px amber, 2px offset) on all interactive elements. Button has `focus-visible:ring-2` with ring-offset.
- **Icon Buttons:** `aria-label` on all icon-only buttons (Settings, Log out, Close dialog, Grid view, List view, etc.)
- **Cookie Consent:** `role="region"`, `aria-label="Cookie consent"`
- **Image Alt Text:** ItemCard images have `alt={item.name}`. ItemList thumbnails use `alt=""` (decorative).
- **Color Contrast:** Ivory (#F5F2EC) on Collector Black (#0D0F12) = contrast ratio ~16:1. Amber (#F5A623) on dark background = ~8:1. Both exceed WCAG AA.

### Minor Issues (Non-blocking)
- **Skip to main content link:** Not implemented. Would improve keyboard navigation for screen readers.
- **Live region for toast/status:** No `aria-live` region for dynamic status updates (e.g., "Copied!" feedback).
- **Focus trap in modal:** Modal doesn't trap focus (tabbing can escape to background elements). Works but not perfect for screen readers.

---

## Edge Cases

### Handled Well
- **Empty collection:** Custom `EmptyCollectionIllustration` + "Your collection is empty" + "Add Your First Item" CTA
- **Empty trade feed:** Custom `EmptyTradesIllustration` + "No trades found" + "Mark items as For Trade" guidance
- **Empty wishlist:** Custom `EmptyWishlistIllustration` + "What are you looking for?" + "Add First Item" CTA
- **Private collection:** Custom `PrivateCollectionIllustration` + "This collection is private" message
- **User not found:** Reuses PrivateCollectionIllustration + "Collector not found" message
- **Item not found:** Clean "Item not found" + "Back to Collection" button
- **404 page:** Custom `NotFoundIllustration` (card falling off shelf) + "Looks like this fell off the shelf"
- **Loading states:** Skeleton components for item grids, item lists, profiles, wishlist items
- **No filter results:** "No items match your filters" centered text
- **Long item names:** `truncate` class applied in grid cards and list items
- **Demo mode notices:** Amber-bordered banners on Login, Signup, Settings explaining demo mode behavior

### Potential Issues (Minor)
- **Very long descriptions/notes:** Item detail page shows full text without truncation. Very long text could push layout, but this is acceptable for detail views.
- **Special characters in item names:** Unicode characters (em-dashes, special quotes) render correctly in demo data (e.g., "Pink Floyd — The Dark Side of the Moon").
- **Rapid form submissions:** Forms disable button during `isSubmitting` state, preventing double-submits.

---

## Responsive Design

### Verified Breakpoints
- **Mobile (<640px):** 2-column grid, bottom tab navigation (4 items), hamburger menu in NavBar, full-width forms
- **Tablet (640px-1023px):** 3-column grid, bottom nav still visible, wider form layouts
- **Desktop (1024px+):** 4-5 column grid, left sidebar navigation (56px wide), no bottom nav, main content with `lg:ml-56` offset

### Layout Components
- **NavBar:** Sticky top, backdrop blur. Desktop: logo + search + avatar + settings. Mobile: logo + hamburger.
- **Sidebar:** Fixed left, hidden on mobile (`hidden lg:flex`), shows on desktop with NavLink active states.
- **BottomNav:** Fixed bottom, shows on mobile/tablet (`lg:hidden`), 4 tabs with active amber highlight.
- **AppLayout:** Conditional layout — sidebar+bottom nav only for authenticated users. Public pages render without nav chrome.
- **Content padding:** `pb-20 lg:pb-0` on main to account for bottom nav on mobile.

---

## Security Checklist

| Check | Status | Notes |
|-------|--------|-------|
| Cookie consent banner | Pass | Accept + Reject equally visible. Reject is same size as Accept. |
| Cookie preferences revocable | Pass | Settings page → "Reset Cookie Preferences" → clears localStorage + reloads |
| Privacy policy page | Pass | Full GDPR-compliant page at `/privacy` with all required sections |
| Analytics deferred | Pass | No analytics code loaded — consent utils ready for future integration |
| No tracking without consent | Pass | localStorage only stores consent state (`ck-cookie-consent`) — functional use |
| Account deletion | Pass | Typed "DELETE" confirmation modal, clears auth + navigates to home |
| Data export | Pass | JSON download includes profile, collection items, wishlist items |
| Age requirement | Pass | "You must be 13+ to use CollectKit" on signup page |
| Input validation | Pass | Zod schemas on all forms (login, signup, add item, wishlist) |
| No secrets in client code | Pass | All sensitive values via `import.meta.env.VITE_*` |
| Supabase RLS | Pass | Full RLS policies in migration for all 5 tables |
| Auth forms | Pass | `autoComplete` attributes on email/password/username fields |
| DEMO_MODE | Pass | All hooks return mock data when `VITE_DEMO_MODE=true` |
| XSS prevention | Pass | React's JSX escaping. No `dangerouslySetInnerHTML`. No user HTML rendering. |

---

## Issues Found & Fixed

### TypeScript Errors (Fixed)
1. **Unused imports:** Removed `Category` from demo-data.ts, `Category`/`Condition` from AddItemPage.tsx, `Category` from WishlistPage.tsx, `Badge` from ExplorePage.tsx, `Search` from UpgradePage.tsx
2. **CookieConsent useEffect:** Added explicit `return undefined` for code paths where consent already exists (TS7030)
3. **zodResolver type mismatch:** `z.coerce.number()` and `z.boolean().default()` create input/output type mismatches with `@hookform/resolvers@5.2.2` + `zod@4.3.6`. Fixed by using `z.string().optional()` for number fields and `z.boolean()` (without `.default()`), with manual string-to-number conversion in submit handlers.

### Build Verification
- TypeScript: 0 errors
- Vite production build: passes clean
- Dev server: HTTP 200
- Bundle: 578KB main JS (177KB gzip) + 26 route chunks

---

## Known Limitations (Acceptable for MVP)

1. **No photo upload:** Item photos are stored as URL arrays but no upload UI exists yet. Empty photo placeholders show `ImageIcon`.
2. **No real-time pricing:** Estimated values are manually entered. Automated pricing from eBay/TCGPlayer is a Phase 2 feature.
3. **No item editing:** Edit button exists but is disabled. Add/delete works.
4. **No Discogs import:** Documented as Should Have / Pro feature.
5. **No messaging system:** Trade interest sends a simulated notification. Full messaging is V2.
6. **No 200-item limit enforcement:** Free tier limit is a server-side concern — demo data has 12 items which is well under the limit.
7. **No Stripe checkout integration:** Upgrade page shows pricing and CTA but doesn't connect to Stripe Checkout. Stripe test keys in .env.example are ready for integration.

---

## Next Steps (Post-MVP)

1. **Photo upload** — Integrate Supabase Storage for item photos
2. **Item editing** — Enable the Edit button on item detail page
3. **Stripe checkout** — Wire "Upgrade Now" to Stripe Checkout Session
4. **200-item limit** — Enforce in collection hooks with upgrade prompt
5. **Value history** — Track price changes over time (Pro feature)
6. **CSV export** — Pro feature in addition to JSON
7. **Discogs import** — Bulk import from Discogs CSV (Pro feature)
8. **Skip to content link** — Add `<a href="#main" className="sr-only focus:not-sr-only">` for accessibility
9. **Focus trap in modals** — Implement tab trapping for screen readers
