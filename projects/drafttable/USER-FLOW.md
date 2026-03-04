# User Flow: DraftTable

## Critical User Journey — Landing to Core Value

### Flow 1: New User → First Generation (< 2 minutes)

```
Landing Page → Sign Up → Create Campaign → Generate NPC → "Aha!" moment
```

**Step 1: Landing Page (`/`)**
- Hero: "Cut DM Prep from Hours to Minutes"
- Subheading: "AI-powered NPC, encounter, and session recap generator that remembers your campaign"
- CTA: "Try Free — No Credit Card" (prominent button)
- Below fold: Feature highlights (NPC gen, encounter gen, campaign memory, session recaps)
- Social proof: "Used by X DMs" (once live), testimonials
- Footer: links to Privacy Policy, pricing, about

**Step 2: Sign Up (`/auth`)**
- Google OAuth button (1 click)
- OR email + password form
- No credit card required
- Redirects to onboarding

**Step 3: Onboarding — Create Campaign (`/campaigns/new`)**
- Step 1: Campaign name (text input)
- Step 2: Game system dropdown (D&D 5e / Pathfinder 2e / Generic Fantasy)
- Step 3: Party details — size (number), average level (number), class composition (optional)
- Step 4: World description (textarea, optional but encouraged) — "Describe your world in a few sentences"
- Step 5: Campaign tone (select: High Fantasy / Dark & Gritty / Lighthearted / Horror / Custom)
- "Create Campaign" button → redirects to campaign dashboard

**Step 4: Campaign Dashboard (`/campaigns/[id]`)**
- Overview: campaign name, party info, world description
- Quick-generate buttons prominently displayed:
  - "Generate NPC" (primary CTA)
  - "Generate Encounter"
  - "Generate Loot"
  - "Session Recap"
  - "Plot Hook"
- Content library tabs: NPCs | Encounters | Loot | Recaps | Plot Hooks
- Generation counter: "X/3 free generations today" (free tier)
- Settings: edit campaign details, delete campaign

**Step 5: First Generation — NPC (`/campaigns/[id]/generate/npc`)**
- Input form:
  - Role/type (text: "tavern keeper", "mysterious merchant")
  - Quick mode (just role → AI fills everything) OR detailed (add traits, connections)
- "Generate" button
- Loading state: animation (2-3 seconds)
- Output card: full NPC with name, race, appearance, personality, backstory, secret, voice notes, stat suggestions
- Actions: Save to campaign | Regenerate | Edit | Copy to clipboard

**Step 6: "Aha!" Moment**
- User sees a quality, ready-to-use NPC generated in seconds
- If world description was entered, the NPC references their world
- This is the hook — the AI understands their campaign

---

### Flow 2: Returning User — Session Prep (5-15 minutes)

```
Login → Dashboard → Generate Encounter → Generate NPCs → Save → Ready for session
```

1. Login → lands on campaign dashboard
2. Sees party info, recent content, generation counter
3. Clicks "Generate Encounter" — sets party level, difficulty, environment
4. Reviews encounter — saves it, maybe regenerates
5. Generates NPC for a key encounter character
6. Campaign memory: AI references established campaign elements
7. Generates loot appropriate for the encounter
8. Everything saved to content library
9. Prepped for session in 10 minutes instead of 2 hours

---

### Flow 3: Post-Session — Session Recap

```
Dashboard → Session Recap → Enter notes → Generate recap → Share
```

1. User opens DraftTable after session
2. Clicks "Session Recap"
3. Enters bullet-point notes
4. AI generates narrative recap referencing campaign context
5. User edits lightly, copies/exports
6. Shares with group via Discord/email
7. New NPCs and locations auto-added to campaign memory

---

### Flow 4: Free-to-Paid Conversion

```
Hit generation limit → Upgrade prompt → Pricing → Stripe checkout → Pro
```

1. Free user hits 3/3 daily limit
2. Inline prompt: "Upgrade to Pro for unlimited + campaign memory"
3. Clicks "See Plans" → pricing page (`/pricing`)
4. Pricing: Free / Pro $4.99/mo / Team $9.99/mo
5. Stripe checkout (embedded)
6. Immediate Pro access

---

### Flow 5: Account Management

```
Settings → Profile / Subscription / Privacy / Data Export / Delete Account
```

- **Profile:** name, email, password
- **Subscription:** current plan, upgrade/downgrade, billing history, cancel
- **Privacy:** cookie preferences, data handling info
- **Export Data:** download all campaign data as JSON
- **Delete Account:** permanent deletion with confirmation

---

## Screen Inventory

| Screen | Route | Purpose |
|--------|-------|---------|
| Landing Page | `/` | Marketing, signup CTA |
| Auth | `/auth` | Sign up / login |
| Auth Callback | `/auth/callback` | Supabase auth handler |
| Campaign List | `/campaigns` | All campaigns |
| Create Campaign | `/campaigns/new` | Onboarding flow |
| Campaign Dashboard | `/campaigns/[id]` | Overview, quick-generate |
| Generate NPC | `/campaigns/[id]/generate/npc` | NPC generation |
| Generate Encounter | `/campaigns/[id]/generate/encounter` | Encounter generation |
| Generate Loot | `/campaigns/[id]/generate/loot` | Loot generation |
| Session Recap | `/campaigns/[id]/generate/recap` | Recap generation |
| Plot Hook | `/campaigns/[id]/generate/hook` | Hook generation |
| Content Library | `/campaigns/[id]/library` | Browse saved content |
| NPC Detail | `/campaigns/[id]/library/npcs/[npcId]` | View/edit NPC |
| Encounter Detail | `/campaigns/[id]/library/encounters/[encId]` | View/edit encounter |
| Campaign Settings | `/campaigns/[id]/settings` | Edit campaign |
| Pricing | `/pricing` | Plan comparison |
| Settings | `/settings` | Account management |
| Privacy Policy | `/privacy` | GDPR page |
| Terms | `/terms` | Legal terms |

## Key UX Principles

1. **Time to value < 2 minutes** — Landing to first generation in under 120 seconds
2. **Mobile-first** — DMs use phones during sessions
3. **Campaign context is king** — Every screen reinforces that AI knows their world
4. **Non-punitive limits** — Free tier generous, upgrade prompts helpful not naggy
5. **One-click actions** — Generate, save, copy, regenerate = single click each
6. **Progressive disclosure** — Simple by default, detailed on request
