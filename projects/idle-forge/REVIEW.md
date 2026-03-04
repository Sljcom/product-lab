# Review: IdleForge

## Persona Walkthrough Results

| Persona | Flow Tested | Completed? | Issues Found | Verdict |
|---------|-------------|------------|--------------|---------|
| Alex (Office Idle Gamer) | Landing → Play → Mine → Smelt → Craft → Deliver → Upgrade | Yes | Queue count lags slightly behind real-time (polling at 250ms) | PASS — core loop is satisfying, depth is there |
| Maya (Casual Mobile Gamer) | Landing → Play → Tutorial clicks → Daily Challenge link | Yes | Daily challenge is placeholder (coming soon) | PASS — mining/crafting immediately engaging |
| Derek (Competitive Leaderboard Chaser) | Landing → Leaderboard → Play → Prestige | Yes | Leaderboard is placeholder, prestige requires Lv 10 | PASS — prestige system works, leaderboard pending |
| Sophie (Automation Enthusiast) | Play → Upgrades → Workers → Auto-mine | Yes | Auto-mine starts only after purchasing worker upgrade | PASS — automation progression feels rewarding |
| Raj (Privacy-Conscious User) | Landing → Privacy → Settings → Export → Delete | Yes | None — all data flows work | PASS — full data control available |

## Safety & Security Checklist

- [x] No unnecessary data collection — game runs 100% locally by default
- [x] Cookie consent banner — shows on first visit, essential-only option available
- [x] Privacy policy page at `/privacy` — explains all data handling
- [x] Data export — JSON export from Settings page
- [x] Data deletion — delete save button in Settings
- [x] No secrets in client code — env vars are VITE_ prefixed public config only
- [x] Input validation — save import validated before loading
- [x] No dangerouslySetInnerHTML usage — all content is React-rendered
- [x] No XSS vectors — no user-generated content rendered as HTML
- [x] CORS not applicable — no API endpoints in MVP (all localStorage)
- [x] localStorage usage is functional only — game state, no tracking
- [x] No analytics loaded without consent
- [x] Auth-related storage cleared on save deletion

## Code Quality Review

### Issues Found & Fixed

1. **Global `nextOrderId` never reset** (OrderSystem.ts) — Moved to class instance variable so it resets on prestige/new game
2. **`autoMineAccumulator` not reset on prestige** (GameEngine.ts) — Added reset in `doPrestige()` to prevent instant auto-mine after prestige
3. **CraftingPanel double hooks** (CraftingPanel.tsx) — Removed redundant `useGameEngine()` call; now receives `engine` and `state` as props from PlayContent
4. **Fragile recipe type checking** (CraftingSystem.ts) — Added `recipeType` discriminator field to all recipes, replaced brittle type guards with clean `switch` statement

### Known Issues (Non-Blocking)

1. **State polling at 250ms** — React components poll engine state 4x/sec instead of subscribing. Works well for idle game pace but could cause 0-250ms visual lag on rapid actions
2. **Order deadlines use wall-clock time** — If system clock changes (DST, NTP), orders could expire unexpectedly. Not a real concern for browser idle game
3. **No error boundary** — Lazy-loaded routes show a spinner indefinitely if they fail to load. Should add error boundary in future iteration
4. **Daily challenge not implemented** — Placeholder page only. The data model and scoring system are designed but not built
5. **Leaderboard not implemented** — Placeholder page. Requires Supabase backend
6. **Sound not implemented** — AudioEngine module planned but not built. Web Audio API synth sounds are post-launch
7. **Mobile layout could be tighter** — Side panels (ResourcePanel, OrderBoard) take up space on small screens; could collapse to sheets

## Edge Cases Tested

- [x] Empty state: No orders → "Waiting for adventurers" illustration with sleeping cat
- [x] Empty state: No crafting queue → Queue bar hidden
- [x] 404 page → Custom broken anvil SVG illustration
- [x] Max ore capacity → Mining stops adding when capacity reached
- [x] Max upgrade level → Shows "MAX" badge, button disabled
- [x] Prestige not available → Reforge button disabled until level 10
- [x] No save data → Fresh game starts immediately with 2 initial orders
- [x] Invalid save import → "Invalid save file" error message
- [x] Save export → Downloads JSON file with proper filename

## Responsive Design

- [x] Desktop (1920x1080) — Full layout with side panels
- [x] Laptop (1366x768) — Slightly narrower panels, still usable
- [x] Tablet (768px) — Side panels compress, still functional
- [ ] Mobile (375px) — Panels overlap on very small screens; needs collapsible sidebar treatment in future iteration

## Accessibility

- [x] Semantic HTML — headings, buttons, links used correctly
- [x] Keyboard navigation — all buttons and links focusable
- [x] Focus rings — visible focus indicators on all interactive elements
- [x] Color contrast — Parchment text on Anvil/Shadow backgrounds passes WCAG AA
- [x] Alt text not needed — game uses Canvas for visual, HUD is all HTML
- [ ] Screen reader support for Canvas content — would need ARIA live regions (post-launch)

## Performance

- [x] Engine tick rate: 100ms — efficient for idle game
- [x] Canvas render: requestAnimationFrame — no fixed FPS cap, browser-optimized
- [x] React sync: 250ms polling — minimal re-renders
- [x] Lazy-loaded routes — Settings, Privacy, Leaderboard, NotFound load on demand
- [x] Tree-shakeable icons — only imported icons are bundled
- [x] No external API calls in MVP — zero network latency

## Deployment Notes

The app is ready for Vercel deployment:
1. Connect the Git repo to Vercel
2. Set root directory to `projects/idle-forge/app`
3. Framework preset: Vite
4. No environment variables required (all optional)
5. Build command: `npm run build`
6. Output directory: `dist`

## Next Steps (Post-Launch Priority)

1. **Daily Challenge mode** — seed-based scenario, timer, scoring, share card
2. **Supabase integration** — cloud saves, user accounts, leaderboards
3. **Sound design** — Web Audio API synthesized forge sounds
4. **Mobile-first sidebar** — collapsible resource/order panels
5. **Tutorial system** — inline step-by-step first-play guide
6. **Achievement system** — 50+ achievements with badge display
7. **Error boundary** — graceful error handling for route failures
8. **Blueprint system** — save/share factory configurations
