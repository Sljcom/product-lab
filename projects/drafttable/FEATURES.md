# Feature Plan: DraftTable

## Must Have (MVP Launch Blockers)

1. **Campaign Creation & Management** — Users create campaigns with name, game system (D&D 5e, PF2e), party details (size, level, classes), world tone (high fantasy, dark, gritty, etc.), and setting description. Multiple campaigns supported. This is the foundation — every generation is campaign-context-aware.

2. **NPC Generator** — Generate NPCs with name, race, class/occupation, personality traits, backstory, secret/motivation, stat block (system-appropriate), appearance, and voice/mannerism notes. Options: quick (name + role + 2 traits) or detailed (full backstory). Generated NPCs are saved to the campaign's NPC list for context persistence.

3. **Encounter Generator** — Generate balanced encounters for a given party level and desired difficulty (easy/medium/hard/deadly for D&D, trivial/low/moderate/severe/extreme for PF2e). Outputs: monsters with stat blocks, terrain/environment, tactical notes, narrative hook. Understands system-specific encounter math (CR/XP budget for D&D, creature level budgets for PF2e).

4. **Loot & Treasure Generator** — Generate level-appropriate treasure hoards, individual loot drops, or shop inventories. Supports magic items, gold, trade goods, and mundane items. System-aware (magic item rarity for D&D, item levels for PF2e).

5. **Campaign Memory (Context Engine)** — The core differentiator. Generated content references existing campaign elements (NPCs, locations, factions, events). When you generate a new NPC, they might reference the tavern you created last week or the villain established in session 3. Campaign context is built incrementally from all generated and saved content.

6. **Session Recap Generator** — Input session notes (free-form text, bullet points) and get a structured, narrative recap. Automatically identifies new NPCs, locations, and events to add to campaign context. Useful for DMs who want session summaries for their group.

7. **User Authentication** — Email/password + Google OAuth via Supabase Auth. Secure, standard.

8. **Campaign Dashboard** — Overview of a campaign: party info, recent NPCs, recent encounters, session history, quick-generate buttons. The DM's home base.

9. **Content Library** — Browse, search, edit, and delete all generated content per campaign. NPCs, encounters, loot tables, session recaps — all searchable and editable.

10. **Free Tier Limits** — 3 AI generations per day for free users, 1 campaign. Upgrade prompts when limits are reached. Generation counter resets daily.

11. **Responsive Design** — Mobile-first layout. DMs prep on phones and tablets, not just desktops.

12. **Privacy Policy Page** — Required GDPR page at `/privacy`. Clear explanation of data handling, AI usage, no data selling.

13. **Cookie Consent** — GDPR-compliant consent banner. Essential cookies only without consent. Analytics deferred until opt-in.

## Should Have (Important, Not Blocking)

1. **Plot Hook Generator** — Generate adventure hooks, side quests, and story seeds that fit the campaign's tone and current storyline. Uses campaign context to create hooks involving established NPCs and locations.

2. **Multiple Game Systems** — Launch with D&D 5e + PF2e. Architecture supports adding more systems (PbtA, FATE, Savage Worlds) post-launch.

3. **Export to PDF/Markdown** — Export individual entries or entire campaign libraries as PDF or Markdown files. DMs want to print NPC cards or share session recaps.

4. **Custom AI Tone** — Let DMs set the AI's creative voice: formal, humorous, grimdark, whimsical, etc. Influences all generated content for that campaign.

5. **Generation History** — See a chronological feed of all generations with ability to redo or modify. Like a creative undo history.

## Could Have (Post-Launch)

1. **Shop/Tavern Generator** — Generate detailed shop inventories, tavern menus, patron descriptions, and ambient details.
2. **Weather & Environment Generator** — Random weather, time of day effects, environmental hazards.
3. **Name Generator** — Fantasy names by race/culture/setting with batch generation.
4. **Initiative Tracker** — Simple combat initiative tracking with generated encounter participants.
5. **Map Generation** — Simple top-down dungeon/battle maps (ASCII or basic SVG).
6. **Team/Shared Campaigns** — Multiple DMs collaborate on one campaign (West Marches style).
7. **Player-Facing NPC Gallery** — Share an NPC gallery with players (read-only, spoiler-free).
8. **API Access** — For VTT integration (Roll20, Foundry modules).
9. **Stripe Integration** — Payment processing for Pro/Team subscriptions.

## Won't Have (Explicitly Out of Scope)

1. **Virtual Tabletop (VTT)** — DraftTable is a prep tool, not a play tool. Roll20, Foundry, and D&D Beyond own this space. We complement them, not compete.
2. **Character Sheet Management** — D&D Beyond does this well. We focus on DM-side content, not player-side.
3. **Real-time Session Tools** — No live dice rolling, no initiative during play, no audio/video. Prep only.
4. **AI Dungeon Master** — We don't replace the DM. We help the DM. No autonomous story generation or player interaction.
5. **Official Licensed Content** — No copying stat blocks or text from official published adventures/modules. All content is AI-original.
6. **Mobile App** — Web-first (React PWA). Native mobile apps are post-launch if demand warrants.
