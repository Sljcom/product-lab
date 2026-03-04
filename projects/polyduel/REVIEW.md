# Phase 6 Review: PolyDuel

> Self-review completed 2026-02-15. MVP is functional for solo play. Multiplayer server built but not yet wired to client.

---

## Review Summary

| Area | Status | Score | Notes |
|------|--------|-------|-------|
| Persona Flows | PASS (with caveats) | 7/10 | Solo play works for all personas. Multiplayer not yet connected. |
| Security | PASS for MVP | 7/10 | No secrets exposed, CORS configured, shared game logic prevents most cheats. Missing input validation on socket events. |
| Edge Cases | PARTIAL | 6/10 | Game over handled. Missing: connection errors, empty states for multiplayer. |
| Responsive Design | PASS | 8/10 | Mobile-first canvas scaling, touch controls, on-screen buttons. |
| Accessibility | NEEDS WORK | 4/10 | Semantic HTML present. Missing ARIA labels, focus management, screen reader support. |
| GDPR/Privacy | PASS | 8/10 | Cookie consent with equal Accept/Reject, privacy page, no tracking. Missing consent revocation UI. |
| Code Quality | GOOD | 8/10 | TypeScript strict, 0 errors, clean architecture, Zustand for performance. |

**Overall: 6.9/10 — Solid MVP. Ready for user testing in solo mode.**

---

## Persona Walkthroughs

### Persona 1: Alex (Office Break Gamer) — PASS

**Journey:** Landing → Play Now → Menu → Solo Practice → Game → Game Over → Play Again

- Landing page loads instantly with clear CTA ("Play Now"). No login wall. Clean hero section.
- Menu page presents play modes clearly. "Find Match" starts a solo game (multiplayer not connected yet).
- Game starts immediately. Canvas renders at 60fps. Keyboard controls (arrows + WASD + space) work correctly.
- DAS auto-repeat (170ms delay, 50ms rate) provides smooth piece movement.
- Game HUD shows score, level, lines, time, and combo counter.
- Game over overlay appears cleanly with final stats and Play Again / Menu buttons.
- Daily Challenge accessible from menu — uses seeded RNG so same puzzle for everyone.

**Issues for Alex:**
1. "Find Match" button actually starts solo mode — misleading. Should either connect to server or be labeled "Solo Practice."
2. No score sharing after a match (design calls for Wordle-style share card).
3. No daily streak tracking (requires user accounts — not yet built).

**Verdict: PASS** — Core solo gameplay loop works. Alex can play during breaks, practice skills, and try daily challenges. Missing social/sharing features.

---

### Persona 2: Maya (Competitive Casual) — PARTIAL PASS

**Journey:** Landing → Play → Game → (wants ranked matchmaking)

- Solo gameplay works well for practice.
- Lock delay mechanics (500ms, 15 resets max) provide competitive depth.
- Combo system rewards consecutive clears — skill ceiling exists.
- Hold piece (C/Shift) and 7-bag piece generation work correctly.
- Ghost piece shows drop position for strategic planning.

**Issues for Maya:**
1. No multiplayer connected — can't play ranked 1v1 yet. This is the core value for Maya.
2. No ELO rating visible (server has matchmaking, but client doesn't connect).
3. No replays or TikTok-friendly sharing.
4. No rank tiers or progression visualization.

**Verdict: PARTIAL PASS** — Solo practice works and game mechanics have competitive depth. But Maya's core need (ranked 1v1) requires client-server WebSocket connection.

---

### Persona 3: Kevin (Dad Who Games After Bedtime) — PASS

**Journey:** Landing → Daily Challenge → Play → Game Over

- Daily challenge page exists but shows "Coming soon" for leaderboard — the daily game itself works via `/play?mode=daily`.
- Game session length is appropriate (2-5 minutes per game at early levels).
- Auto-drop speeds up with level, creating natural difficulty curve.
- Clean, dark-themed UI is comfortable for late-night play.
- No login wall — plays as guest immediately.

**Issues for Kevin:**
1. Daily challenge page doesn't directly start the game — user must navigate through menu.
2. No daily streak counter without an account.
3. No "zen mode" or configurable difficulty.

**Verdict: PASS** — Kevin can play his nightly puzzle sessions. Daily challenge mechanic provides the Wordle-like hook he wants.

---

### Persona 4: Priya (Streamer) — FAIL (Expected)

**Journey:** Would need: Room creation → Share link → Battle royale with viewers

- Room creation shows "Coming Soon" on menu page.
- No friend challenge links yet.
- No battle royale mode.
- No spectator mode.

**Issues for Priya:**
1. Core streaming use case (viewer challenges, battle royale) requires multiplayer features not yet connected.
2. No stream-friendly features (overlays, room codes, spectating).

**Verdict: FAIL** — Expected. Priya's features are "Should Have" / "Could Have" tier. Not part of MVP core.

---

### Persona 5: Tomoko (Non-Gamer Puzzle Lover) — PASS

**Journey:** Landing → Daily Challenge → Play solo

- Landing page explains the game clearly: "Competitive puzzle game. No download needed."
- Controls hint visible at bottom of landing page (both keyboard and touch).
- Game starts without any complexity — just falling pieces and clearing lines.
- Daily challenge provides familiar daily ritual mechanic.
- No intimidating competitive UI elements in solo mode.

**Issues for Tomoko:**
1. No interactive tutorial (design calls for 30-second guided tutorial — not built yet).
2. Game might feel too fast for a non-gamer at higher levels.
3. No difficulty settings for casual play.

**Verdict: PASS** — Tomoko can play daily challenges comfortably. Missing tutorial would improve first-time experience.

---

## Security Re-Check (against skills/security.md)

### PASSING

| Check | Status | Notes |
|-------|--------|-------|
| No secrets in client code | PASS | Only VITE_ prefixed env vars (public URLs). Supabase anon key is safe for client. |
| `.env` in `.gitignore` | PASS | `.gitignore` excludes `.env*` properly. `.env.example` committed with placeholders. |
| HTTPS enforced | PASS | Vercel and Fly.io both default to HTTPS. |
| CORS configured | PASS | Server only accepts connections from `CLIENT_URL` env var. |
| No `dangerouslySetInnerHTML` | PASS | No raw HTML injection anywhere in the codebase. |
| No SQL injection risk | PASS | No raw SQL — would use Supabase client with parameterized queries (not yet integrated). |
| Shared game logic (anti-cheat) | PASS | Server validates all moves against shared rules in multiplayer. |
| Cookie consent banner | PASS | Accept and Reject buttons equally visible. No dark patterns. |
| Privacy policy page | PASS | `/privacy` page explains data collection, rights, and contact. |
| No tracking without consent | PASS | No analytics loaded at all. Consent system ready for future analytics. |
| Auth via established library | PASS | Planned to use Supabase Auth (not yet integrated). |

### NEEDS IMPROVEMENT

| Check | Issue | Severity | Notes |
|-------|-------|----------|-------|
| Input validation on socket events | No Zod validation | MEDIUM | `game:input` accepts raw client data. Should validate with Zod schema. |
| Rate limiting on socket events | None | MEDIUM | Client can spam `game:input` events. Should throttle to ~60 inputs/sec. |
| `Math.random()` for garbage gap | Non-deterministic | LOW | Uses `Math.random()` instead of seeded RNG for garbage gap position. Inconsistent between players. |
| `JSON.parse` in consent.ts | No try-catch | LOW | If localStorage is corrupted, `JSON.parse` throws. Should wrap in try-catch. |
| Error messages | Minimal | LOW | Server sends generic errors. Acceptable for MVP. |
| `console.log` with sensitive data | N/A | PASS | No console.log statements found. |
| Dependency audit | Not run | LOW | Should run `npm audit` before deployment. |

### NOT APPLICABLE (Yet)

- Authentication on protected routes — no auth system yet
- CSRF protection — no forms or API routes yet
- Security headers — handled by hosting platform (Vercel/Fly.io)
- Data export/delete features — no user accounts yet

---

## Edge Cases Review

### Handled

| Scenario | Implementation | File |
|----------|---------------|------|
| Game over (board overflow) | `isGameOver()` check on spawn, phase set to "ended", overlay shown | `useGameState.ts:102`, `GamePage.tsx:43` |
| Empty held piece | Shows dash placeholder | `GameHUD.tsx:26` |
| Lock delay with max resets | 500ms lock delay, 15 max resets, then force-lock | `useGameState.ts:256` |
| Opponent disconnect (server) | Forfeit match, notify remaining player | `socket.ts:106-122` |
| Pull-to-refresh prevention | `game-active` class added to body during gameplay | `GamePage.tsx:33` |
| Hard drop scoring | 2 points per cell dropped | `useGameState.ts:171` |
| Soft drop scoring | 1 point per cell dropped | `useGameState.ts:156` |
| Piece queue exhaustion | Bag continuously generates new bags when exhausted | `bag.ts` |
| Hold piece swapping | Swap with held piece, respects `canHold` flag | `useGameState.ts:208-231` |
| Touch vs keyboard input | Both work independently, touch hidden on desktop | `useGameInput.ts`, `GameControls.tsx` |

### Not Handled (Known Gaps)

| Scenario | Impact | Priority |
|----------|--------|----------|
| WebSocket connection failure | User sees nothing if server is down | HIGH — Add "Connection failed" UI |
| Browser tab switching during game | Game loop continues via RAF — pauses naturally when tab is backgrounded | LOW — Acceptable |
| Canvas context failure | `getContext("2d")` could return null on very old browsers | LOW — Extremely rare |
| localStorage disabled | `consent.ts` would throw | LOW — Add try-catch |
| Extremely long game (30+ min) | Timer display works (`minutes:seconds`), score can exceed display width | LOW — Unlikely in normal play |
| Rapid key mashing | All inputs processed sequentially, DAS handles auto-repeat | LOW — Works correctly |
| Browser back button during game | Navigates away, cleanup runs via useEffect return | LOW — Acceptable |
| Multiple tabs open | Each tab has independent game state (Zustand is per-tab) | LOW — No conflict |

---

## Responsive Design Verification

### Mobile (< 768px)

- Canvas scales with `maxWidth: 100%` and `maxHeight: calc(100dvh - 180px)` — fills available space.
- On-screen control buttons appear (`md:hidden` class on GameControls).
- Touch gestures work: swipe left/right to move, tap to rotate, swipe down to hard drop.
- Landing page stacks CTAs vertically on mobile (`flex-col sm:flex-row`).
- Header is compact with minimal navigation.
- Cookie consent banner stacks vertically on small screens.

### Tablet (768px - 1024px)

- Canvas has comfortable size with HUD alongside.
- On-screen buttons hidden (keyboard/touch gestures used).
- Landing page feature cards display in a row.

### Desktop (> 1024px)

- Game board centered with HUD panel to the right.
- Keyboard controls fully functional with DAS.
- Header shows all nav links.
- All pages have max-width constraints for readability.

### Issues

1. No landscape/portrait lock suggestion for mobile (design called for it).
2. HUD panel (w-32) could be cramped on very small screens alongside the canvas.
3. No PWA manifest for home screen installation.

---

## Accessibility Audit

### Good

| Item | Status |
|------|--------|
| Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`) | Present |
| Button focus ring (`focus-visible:ring-2`) | Present in Button.tsx |
| Link focus states | Browser defaults + custom hover |
| Text contrast (light text on dark bg) | Appears adequate |
| Responsive font sizes | Uses Tailwind responsive classes |

### Needs Improvement

| Item | Issue | Priority |
|------|-------|----------|
| Canvas `aria-label` | Game canvas has no accessible label or description | HIGH |
| Game state for screen readers | No `aria-live` region announcing score, combos, or game over | HIGH |
| Modal focus trap | Game over overlay doesn't trap focus — tab can escape behind it | MEDIUM |
| `aria-current="page"` | Active nav links don't indicate current page for screen readers | MEDIUM |
| Control button `aria-label` | Mobile buttons use visible text ("Left", "Right") but lack descriptive labels for screen readers | LOW |
| Skip navigation link | No skip-to-content link for keyboard users | LOW |
| Reduced motion | No `prefers-reduced-motion` media query for animations | LOW |
| Color-only indicators | Combo display uses color (accent vs warning) — should also include text indicator (already has "Nx COMBO" text, so partially addressed) | LOW |

---

## Known Issues & Technical Debt

### Must Fix Before Launch

1. **Client-server WebSocket not connected** — Server has full matchmaking + match management, but the client plays solo only. Need to create `useSocket.ts` and `useMatch.ts` hooks to connect client to server for 1v1 multiplayer.

2. **"Find Match" is mislabeled** — The Quick Match card on MenuPage starts solo mode. Should either wire to matchmaking or relabel as "Solo Play."

### Should Fix Soon

3. **No input validation on socket events** — Server accepts raw `PlayerInput` without Zod validation. Malformed input could cause crashes. Add:
   ```ts
   const InputSchema = z.object({
     type: z.enum(["move", "rotate", "softDrop", "hardDrop", "hold"]),
     direction: z.enum(["left", "right", "cw", "ccw"]).optional(),
   });
   ```

4. **No rate limiting on game:input** — Client can flood the server. Add throttle (max 60 inputs/second per player).

5. **JSON.parse in consent.ts needs try-catch** — If localStorage is corrupted, the app crashes. Wrap in try-catch.

6. **Math.random() for garbage gap** — Should use seeded RNG so garbage is consistent between server calculations. Currently uses `Math.random()` in both `useGameState.ts:293` and `match.ts:187`.

7. **Hold piece not implemented on server** — `match.ts:152` has a comment "Hold logic (simplified)" and does nothing. Hold works in solo (client) mode but would be ignored in multiplayer.

### Nice to Have

8. **Interactive tutorial** — Design calls for 30-second guided onboarding. Not built yet. Controls hint on landing page partially compensates.

9. **Consent revocation UI** — Privacy page mentions "change preferences at any time" but there's no settings page to do this. Need a "Cookie Settings" link.

10. **PWA manifest** — No `manifest.json` for home screen installation. Would improve mobile experience significantly.

11. **Sound effects** — No audio at all. Adding satisfying clear/combo/drop sounds would significantly improve game feel.

12. **Accessibility improvements** — Canvas aria-label, screen reader announcements, focus management (see Accessibility Audit above).

---

## Deployment Instructions

### Prerequisites
- Node.js 20+
- npm 10+ (for workspace support)
- Vercel account (client hosting)
- Fly.io or Railway account (WebSocket server hosting)
- Supabase account (database — for future account/leaderboard features)

### Client Deployment (Vercel)

```bash
# From projects/polyduel/app/

# 1. Build the shared package first
cd shared && npm run build && cd ..

# 2. Build the client
cd client && npm run build && cd ..

# 3. Deploy to Vercel
# - Set root directory to: projects/polyduel/app/client
# - Build command: npm run build
# - Output directory: dist
# - Environment variables:
#   VITE_WS_URL=https://your-server.fly.dev
#   VITE_SUPABASE_URL=https://xxx.supabase.co
#   VITE_SUPABASE_ANON_KEY=eyJ...
```

### Server Deployment (Fly.io)

```bash
# From projects/polyduel/app/server/

# 1. Create a Dockerfile (or use Fly.io Node.js builder)
# 2. Set environment variables:
#   PORT=3001
#   CLIENT_URL=https://polyduel.vercel.app
#   NODE_ENV=production

# 3. Deploy
fly launch
fly deploy
```

### Database Setup (Supabase — when ready)

1. Create a new Supabase project.
2. Run the SQL schema from `STRUCTURE.md` (profiles, matches, daily_scores, user_cosmetics tables).
3. Set up Row Level Security (RLS) policies.
4. Configure auth providers (email, Google, GitHub).
5. Copy project URL and anon key to environment variables.

### Pre-Deployment Checklist

- [ ] `npm audit` passes with no critical vulnerabilities
- [ ] TypeScript compiles with 0 errors (`npx tsc --noEmit` for all 3 packages)
- [ ] Environment variables set (no hardcoded values)
- [ ] CORS configured to production domain only
- [ ] `.env` files not committed
- [ ] Privacy policy page accessible at `/privacy`
- [ ] Cookie consent banner functional
- [ ] Game loads and plays correctly in Chrome, Firefox, Safari
- [ ] Mobile touch controls tested on real device

---

## Next Steps (Post-Review)

### Immediate Priority
1. Wire client WebSocket to server for live 1v1 multiplayer
2. Add Zod validation to socket events
3. Add rate limiting to game:input
4. Fix consent.ts JSON.parse error handling

### Short Term
5. Build interactive tutorial
6. Add Supabase integration (auth, leaderboards, daily scores)
7. Create PWA manifest
8. Add sound effects and music
9. Implement consent revocation UI

### Medium Term
10. Friend challenge rooms (shareable links)
11. Ranked matchmaking with visible ELO/tiers
12. Cosmetics system (board skins, piece themes)
13. Battle pass (seasonal content)
14. Score sharing (Wordle-style share card)

### Long Term
15. Battle royale mode (10-50 players)
16. Tournament brackets
17. Replays and TikTok-ready highlights
18. Spectator mode
19. Clan/team system
