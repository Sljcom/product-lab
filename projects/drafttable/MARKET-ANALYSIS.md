# Market Analysis: DraftTable

## Competitor Landscape

### Direct Competitors (AI-Powered DM Tools)

| Competitor | Strengths | Weaknesses | Pricing | Users |
|-----------|-----------|------------|---------|-------|
| **MythWeaver** | AI image generation, ethical artist royalties, 3D printable minis, battle maps | Image-focused (not prep-focused), $8-13/mo is steep, no campaign memory for narrative content | Free / $8/mo / $13/mo | ~26K DMs |
| **Archivist AI** | Session transcription, searchable history, instant recall during play | Focused on note-taking/recall, not generation; requires audio recording setup | Paid (pricing unclear) | Small/new |
| **CharGen** | Free AI tools for NPCs, taverns, shops, loot; session companion coming | Individual generators (fragmented), no campaign context, basic outputs | Free (ad-supported) | Unknown |
| **Random Encounters AI** | GPT-powered encounter generation for D&D 5e | Encounters only (narrow), no campaign context, no NPC or loot generation | Free | Unknown |
| **AI Realm** | Full AI Game Master experience, character creation | Replaces the DM entirely (controversial), not an assistant tool | Unknown | Unknown |
| **HyperWrite AI DM** | Creates campaigns, manages gameplay, adapts to decisions | Generic AI wrapper, not TTRPG-specialized, lacks RPG mechanics awareness | HyperWrite plans ($19.99+/mo) | Unknown |

### Indirect Competitors (Non-AI DM Tools)

| Competitor | Strengths | Weaknesses | Pricing | Users |
|-----------|-----------|------------|---------|-------|
| **D&D Beyond** | Official D&D platform, character sheets, digital books, 19M users | No AI generation, no prep assistance, owned by Hasbro (VTT effort failed — 90% team laid off), expensive digital books | Free / $5.99/mo / $11.99/mo | 19M |
| **Roll20** | Browser VTT, character sheets, dice, shared maps, marketplace | No AI, no prep assistance, dated UI, performance issues | Free / $5.99/mo / $9.99/mo | 10M+ accounts |
| **Foundry VTT** | Self-hosted, highly customizable via modules, active modding community | Requires self-hosting (tech barrier), no AI, steep learning curve | $50 one-time | 300K+ |
| **World Anvil** | Worldbuilding wikis, maps, timelines, player-facing publishing | Complex/overwhelming UI, not focused on session-level prep, no AI | Free / $5-13/mo | 2M+ |
| **LegendKeeper** | Beautiful wiki/worldbuilding, maps, whiteboards | Worldbuilding-focused (not session prep), no AI generation, $9/mo | $9/mo or $90/yr | Unknown |
| **Donjon** | Free generators (dungeons, NPCs, encounters, treasure) | Web 1.0 UI, no AI (random tables), no campaign context, no mobile support | Free | High traffic |
| **Kassoon / NPC Generator** | Quick random NPC generation | Basic random generation (not AI), no context, single-purpose | Free | Unknown |

### Key Competitor Insights

1. **MythWeaver is the closest competitor** at 26K DMs, but focuses heavily on AI image generation and 3D minis — not narrative/prep content generation. Our positioning is "prep assistant" vs their "creative asset generator."

2. **D&D Beyond's VTT failure (Sigil)** creates a gap — Hasbro laid off 90% of the development team. They're not investing in AI tools, creating opportunity for indie players.

3. **Existing free generators (Donjon, Kassoon, RPG Tinker)** are popular but ancient — random tables with no AI, no context, terrible UX. Ripe for disruption.

4. **No tool does campaign-aware AI generation** — every existing AI tool is stateless (generates content without knowing your world). This is our primary differentiation.

5. **Community polarization on AI** — AI art in TTRPGs is controversial, but AI for DM prep assistance (generating text content, not art) is more accepted. Our positioning as "assistant, not replacement" is critical.

## Market Size

- **TAM (Total Addressable Market):** $2.3B TTRPG market in 2026, growing to $6.3B by 2035 at 11.88% CAGR. 50M+ players worldwide, ~8-12M DMs.
- **SAM (Serviceable Addressable Market):** Digital TTRPG tools market. D&D Beyond alone has 19M users with digital = 60% of D&D revenue. Estimate $500M+ for digital TTRPG tools/services.
- **SOM (Serviceable Obtainable Market):** Target 1% of English-speaking DMs who play regularly (~100K DMs) within 2 years. At $40/yr average revenue = $4M ARR potential in Year 2.

## Trends

### Growing
1. **TTRPG market growing 11.88% CAGR** — D&D player base grew from 13.7M to 50M+ in 5 years
2. **Digital-first shift** — 50% of D&D games use some digital tabletop; digital = 60% of D&D revenue
3. **AI tools adoption** — DMs increasingly open to AI assistance for prep (not for replacing the DM experience)
4. **Indie tool renaissance** — Hasbro's OGL controversy (2023) and Sigil failure (2025) pushed community toward independent tools
5. **Actual play content boom** — Critical Role, Dimension 20, etc. inspiring new players and DMs

### Stable
1. **Weekly play frequency** — 70% of active players play weekly (strong engagement)
2. **DM-to-player ratio** — roughly 1:4-6, creating consistent demand for DM tools
3. **Willingness to pay** — TTRPG players already spend on books ($50+), minis, subscriptions, dice

### Risk Factors
1. **AI backlash in TTRPG community** — some purists reject any AI use; need careful positioning
2. **D&D Beyond could add AI features** — Hasbro has the resources, though their recent layoffs suggest they're pulling back from digital innovation
3. **AI API costs** — per-generation costs could impact margins at scale (mitigated by caching common requests and efficient prompting)
4. **Competition from generic AI** — "Just use ChatGPT" is a real objection; we need to be significantly better for TTRPG use cases

## Our Differentiation

1. **Campaign-Aware Context Engine:** Every generation knows your world — NPCs reference established locations, encounters fit your story arc, loot tables match your campaign's economy. No other tool does this.

2. **DM Assistant Positioning:** We explicitly position as an assistant that handles tedious prep so the DM can focus on storytelling and improvisation. Not an AI DM replacement. This avoids the community backlash that AI Realm and similar tools face.

3. **System-Aware Mechanics:** Understands challenge ratings, party levels, ability scores, spell slots, and RPG-specific concepts. Generic AI tools produce mechanically incorrect content that requires manual fixing.

4. **All-in-One Prep Hub:** NPCs + encounters + loot + session recaps + plot hooks + shop inventories in one tool. Currently DMs use 3-5 different fragmented generators.

5. **Price Disruption:** $4.99/mo vs MythWeaver's $8-13/mo and D&D Beyond's $5.99-11.99/mo. Generous free tier (5 generations/day) to build adoption.

6. **Modern UX:** Clean, fast, mobile-friendly web app. Existing generators (Donjon, Kassoon) look like they're from 2005.

## Monetization

- **Model:** Freemium with subscription
- **Pricing:**
  - Free: 5 generations/day, 1 campaign, basic NPC/encounter/loot generation
  - Pro ($4.99/mo or $39.99/yr): Unlimited generations, unlimited campaigns, campaign memory (persistent world state), session recaps, advanced generators (plot hooks, weather, shop inventories), custom AI tone/style
  - Team ($9.99/mo): Everything in Pro + shared campaigns (multiple DMs), player-facing NPC gallery, collaborative worldbuilding
- **Path to Revenue:** Free tier drives adoption through Reddit/Discord communities → conversion to Pro for serious DMs → Team tier for organized play groups

## Gate Checklist

- [x] No dominant monopoly making this exact thing — MythWeaver is closest but focused on images; D&D Beyond has no AI prep tools; Hasbro's VTT failed
- [x] Clear differentiation from existing solutions — campaign-aware AI is unique; all-in-one prep vs fragmented generators; DM assistant vs DM replacement
- [x] Path to 1,000+ users in 6 months — r/DnD (3.5M), r/DMAcademy (800K+), TTRPG Discord communities provide clear distribution; generous free tier reduces adoption friction
- [x] Viable monetization — $4.99/mo subscription + team tier; DMs already pay for digital tools; AI costs manageable at ~$0.01-0.05 per generation
- [x] Buildable with web technologies — React + Vite PWA, Supabase for data, OpenAI/Anthropic API for generation, standard web stack

**Phase 2 Gate: PASSED** — All criteria met. DraftTable has a clear market opportunity with strong differentiation and viable monetization.
