# Feature List: TipJar Pro

> Phase 4 — MVP Scope (MoSCoW Method)

---

## Must Have

### Creator Account & Page Setup
- **M1: Creator signup/login** — Email auth via Supabase. Onboarding wizard (profile photo, display name, bio, category, custom slug).
- **M2: Custom page slug** — Unique public URL: `tipjar.pro/[slug]` (or custom domain post-MVP). Slug validation and availability check.
- **M3: Profile setup** — Display name, bio (rich text, 500 chars), profile photo, category (artist, developer, writer, podcaster, streamer, etc.), social links (1-4).
- **M4: Support page theme** — Choose from 4 pre-designed themes (light default, dark, warm, minimal) that apply a consistent visual treatment. Custom colors post-MVP.
- **M5: Live preview** — Real-time preview of page while editing in the dashboard. No separate "preview mode" needed.

### Goal Bars & Social Proof
- **M6: Monthly goal creation** — Set a monthly income goal (e.g., "$500/month") that displays as a live progress bar on the public page. Percentage updates in real-time as new supporters join.
- **M7: Supporter count display** — Show "X people support [name]" counter — social proof element, configurable as public or hidden.
- **M8: Recent supporter display** — Show last 3-5 supporter names (first name + last initial) on the public page. Opt-in per supporter on checkout.

### Tiers & One-Time Tips
- **M9: Recurring support tiers** — Create up to 4 monthly tiers ($2–$500/mo). Each has: name, description, list of 1-4 benefits, price. Subscribers see "X supporters" per tier.
- **M10: One-time tip** — Allow any amount one-time tip (min $1). Optional message from supporter. No tier required.
- **M11: Frictionless checkout** — 3-click flow: select amount → enter email → pay (Stripe). Apple Pay, Google Pay, card. No account creation required for supporters.
- **M12: Thank-you page** — Custom thank-you message after payment. Creator can personalize per tier.
- **M13: Supporter email** — Automated confirmation email to supporter after payment (via Resend).
- **M14: Creator payout notifications** — Email to creator for each new supporter and one-time tip.

### Exclusive Content Gates
- **M15: Post creation** — Creator writes posts (markdown editor) and marks them as: public, supporter-only (any tier), or specific-tier-only.
- **M16: Gated content access** — Supporters receive a magic link via email to access gated posts. No account creation for supporters needed.
- **M17: Content feed** — Public page shows post titles + previews of supporter-only posts with a "Unlock" prompt (CTA to support).

### Analytics Dashboard
- **M18: Visitor analytics** — Page views, unique visitors, traffic source (referrer). Helps creators know which channel drives traffic.
- **M19: Conversion analytics** — Visitor → supporter conversion rate per day. Shows which days drove the most conversions.
- **M20: Earnings dashboard** — Monthly earnings, total supporters (active recurring), one-time tips. Monthly trend chart. Payout history.

### Payments & Payouts
- **M21: Stripe Connect** — Creator onboards as Stripe Express account. Funds paid directly to creator. Platform never holds money.
- **M22: Fee model** — Free tier: 5% platform fee on all transactions. Pro ($8/mo): 0% platform fee (creator keeps 100% minus Stripe's 2.9% + $0.30).
- **M23: Subscription management for supporters** — Supporters can manage (pause, cancel) their subscription via a self-service link (Stripe Customer Portal).
- **M24: Payout schedule** — Stripe standard payout schedule (2-7 business days). Creator sees pending balance.

### Privacy & GDPR
- **M25: Cookie consent banner** — Accept/Reject equally visible. Analytics deferred until consent. Only essential cookies before consent.
- **M26: Privacy policy page** — Full privacy policy at `/privacy`. Clear data handling explanation.
- **M27: Creator data export** — Download all subscriber emails, tip history, post content as CSV/JSON.
- **M28: Creator account deletion** — Delete account + all associated data. Cancels all active supporter subscriptions automatically.
- **M29: Supporter data handling** — Supporters can request their payment data (forwarded to Stripe). No PII stored beyond email + name for notifications.

### Landing & Auth Pages
- **M30: Marketing landing page** — Hero (value prop), live demo page embed, pricing (Free vs Pro), social proof (creator count), FAQ.
- **M31: Auth pages** — Login, signup, password reset.

---

## Should Have

- **S1: A/B test headline/bio** — Test 2 variants of page headline/bio copy. Show which converts better. (Highest requested feature from Ko-fi refugee community)
- **S2: Supporter messages** — Allow supporters to leave an optional thank-you note when tipping. Creator sees them in dashboard.
- **S3: Milestone celebrations** — Auto-celebrate milestones (first 10, 50, 100 supporters) with a shareable image. Drives creator social sharing.
- **S4: Custom domain** — Point a custom domain to the TipJar Pro page (DNS CNAME). ($3/mo add-on post-MVP)
- **S5: Referral program** — Creator gets 1 month free for each new paid creator they refer.
- **S6: Email newsletter to supporters** — Send a one-off email to all supporters (like a basic Substack). Keeps supporter relationship warm.

---

## Could Have

- **C1: Merchandise product links** — Link to external store (Gumroad, Fourthwall) from support page. Not a built-in store.
- **C2: Multiple goals** — Set a secondary goal (equipment goal, project goal) alongside the monthly income goal.
- **C3: Webhook notifications** — Send new supporter events to Discord webhook. Streamers want this for OBS alerts.
- **C4: Stripe Tax** — Automatic VAT/sales tax calculation for EU supporters. (Required for scaling but complex for MVP)
- **C5: Supporter wall** — Public display of all-time top supporters (opt-in). Adds gamification.

---

## Won't Have (Explicitly Out of Scope)

- **W1: Built-in video hosting** — Not a Patreon video replacement. External links only (YouTube unlisted, Vimeo).
- **W2: Community/forum features** — Comments on posts are out of scope. Use Discord.
- **W3: Physical merchandise** — Digital support only. No fulfillment.
- **W4: iOS/Android app** — Web-first, mobile-responsive PWA. Native app post-revenue milestone.
- **W5: NFT/crypto payments** — Out of scope.
- **W6: Team/agency accounts** — Solo creator focus for MVP.
- **W7: White-label** — Single-brand product only for MVP.

---

## GDPR Checklist

- [x] Minimal data collection — creator profile + supporter email for notifications only. Payment data lives in Stripe.
- [x] Cookie consent banner — Accept/Reject equally visible (M25)
- [x] Analytics only loaded after consent
- [x] Privacy policy page (M26)
- [x] Data export for creators (M27)
- [x] Account deletion (M28)
- [x] HTTPS everywhere (Vercel)
- [x] Auth via Supabase Auth
- [x] Stripe handles all payment data — PCI compliant by default
- [x] No sensitive data in localStorage
- [x] Zod input validation on all API routes

---

## Phase 4 Gate Check

- [x] **MVP delivers clear, tangible value** — Creators get a conversion-optimized support page with goal bars, analytics, and 0% fees on $8/mo
- [x] **Revenue model realistic** — 5% fee on free tier covers costs from day 1. $8/mo Pro plan is profitable at 6 subscribers. Break-even is trivial.
- [x] **Defensible angle** — "Conversion-first" is a genuine and differentiating design identity; no competitor claims this positioning
- [x] **MVP scope achievable** — 31 Must Haves but most are CRUD + Stripe integration patterns we've built before. 4-6 dev sessions.
- [x] **Tech stack realistic** — Next.js + Supabase + Stripe Connect (same proven stack)
- [x] **Safety checklist addressed** — GDPR, privacy, Stripe data handling all covered

**Phase 4 PASS**
