# SoundShelf — User Flow

## Critical Path: Anonymous Visitor → Aha Moment → Saved Account

```
Landing Page
    │
    ├─► [Hero CTA: "Start mixing — no signup needed"]
    │
    ▼
Mixer Page (anonymous)
    │
    ├─► Browse sound library
    ├─► Click a sound card → starts playing with fade-in
    ├─► Adjust volume slider → real-time GainNode update
    ├─► Add 2nd, 3rd, 4th sound layer
    │
    ▼
"That sounds amazing" moment
    │
    ├─► [Save this mix] CTA appears after user adjusts a second slider
    │
    ▼
Save Shelf Prompt (if not logged in)
    ├─► Show: "Give your mix a name to save it" + login gate
    ├─► Options: [Create free account] or [Log in]
    │
    ▼
Sign Up / Log In
    │
    ├─► Email + Password (Supabase Auth)
    ├─► No OAuth in MVP (reduces complexity)
    │
    ▼
Shelf Saved!
    ├─► "Your shelf 'Rainy Tokyo' is saved"
    ├─► [Share this shelf] → copies URL to clipboard
    ├─► [Browse community shelves] → surfaces community feed
    │
    ▼
Community Feed
    ├─► Infinite scroll of public shelves
    ├─► Each card: shelf name, creator, play count, sound tags, [Play] button
    ├─► Click [Play] → loads their exact mix into the mixer
    │
    ▼
Upgrade Prompt (triggered when user tries to save 2nd shelf)
    ├─► "You've used your free shelf slot"
    ├─► [Upgrade to Pro — $3.99/mo] clear comparison
```

---

## Flow 1: First Visit (Anonymous)

1. **Landing page** — Hero: mixer visualization in background, tagline "Your perfect focus sound. No ads. No subscriptions to start."
2. **CTA:** "Start mixing" → immediately routes to `/mixer`
3. **Mixer loads** — no prompt, no modal. 12 sound cards in a grid.
4. User clicks "Rain" → rain starts playing at 60% default volume. Fade-in over 2s.
5. User clicks "Coffee Shop" → second track starts. Individual volume slider appears.
6. User adjusts sliders → mix feels personal.
7. After 2nd slider adjustment: floating "Save this shelf" CTA appears (non-blocking, bottom right).
8. If user ignores: mixer continues playing indefinitely. No forced gate.

---

## Flow 2: Save a Shelf (Requires Account)

1. User clicks "Save this shelf" CTA.
2. **Name input modal** appears: "What will you call this mix?" + text field.
3. User types name (e.g., "Late Night Study").
4. If not logged in: "Create a free account to save your shelf."
5. **Quick sign up form** (email + password, inline, no redirect).
6. Shelf saved. Success state: "Saved! 'Late Night Study' is in your library."
7. Optional toggle: "Share publicly" (on by default, can be turned off).
8. [Copy share link] button → `/shelf/[unique-slug]`.

---

## Flow 3: Discover a Community Shelf

1. User visits `/explore` or clicks "Explore community" nav link.
2. **Grid of shelf cards** — name, creator handle, play count, sound icons.
3. Sort options: "Most played today," "Newest," "Staff picks."
4. Click a shelf card: instantly loads the mix into the player bar at the bottom of screen.
5. Mini-player shows: shelf name, creator, current sounds playing.
6. [Full mixer view] button → opens full mixer with that shelf's sounds and volumes.
7. [Save a copy to my library] → requires login.

---

## Flow 4: Shared Shelf URL (Viral Entry Point)

1. Someone receives a URL: `soundshelf.app/shelf/rainy-tokyo-coding`
2. **Shelf landing page** — shows shelf name, creator, sound breakdown, play count.
3. Large [Play] button → starts playing immediately, no login required.
4. "Remix this shelf" → opens mixer with all sounds pre-loaded.
5. CTA: "Save your own version" → signup gate.

---

## Flow 5: Pro Upgrade

1. User tries to save a 2nd shelf.
2. **Upgrade modal**: "You're on the free plan (1 shelf). Upgrade for unlimited shelves, 6-layer mixing, and offline mode."
3. Side-by-side: Free vs Pro features.
4. [Upgrade — $3.99/mo] or [Get yearly — $29/yr (save 40%)] buttons.
5. Stripe checkout opens in modal (Stripe Elements).
6. Success → shelf saved, Pro badge visible in nav.

---

## Flow 6: PWA Install (Pro Users)

1. After 3rd visit or first Pro activation: browser install prompt appears.
2. Or: Settings page → "Install as app" button.
3. After install, Service Worker caches the user's shelves' audio files.
4. Next time opened offline: mixer loads, audio plays from cache.
5. Non-cached sounds show greyed-out with "Available offline after playing once."

---

## Screen Inventory

| Screen | Route | Notes |
|--------|-------|-------|
| Landing | `/` | Hero + CTA, no auth required |
| Mixer | `/mixer` | Main product, works anonymous |
| Explore | `/explore` | Community shelf feed |
| Shelf Detail | `/shelf/[slug]` | Public shelf page (SEO-indexed) |
| Dashboard | `/dashboard` | User's saved shelves (auth required) |
| Upgrade | `/upgrade` | Pro plan comparison + Stripe |
| Settings | `/settings` | Account, export data, delete account |
| Login | `/login` | Email + password |
| Sign Up | `/signup` | Email + password |
| Privacy | `/privacy` | GDPR-compliant privacy policy |
| 404 | `/*` | Custom illustrated 404 |

---

## Key UX Principles

1. **Zero friction to value** — the mixer must be usable within 10 seconds of landing without any account or prompt
2. **Save = natural upgrade** — the account gate appears at the most natural save moment, not as a wall
3. **Community is the discovery engine** — every shared shelf URL is a landing page that drives signups
4. **Audio never stops** — navigation between pages doesn't interrupt playback (persistent mini-player)
5. **Mobile first** — the mixer must work on phone with touch-friendly volume sliders
