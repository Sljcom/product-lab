# WordForge — Technology Stack

**Phase 4 completed:** 2026-02-17

---

## Platform Decision

**React (Vite) + TypeScript** — selected over Next.js because:
- WordForge is a single-page game with no SEO-critical content (the daily puzzle URL is always the same)
- No server-side rendering needed — puzzle generation is client-side (date-seeded, deterministic)
- Zero backend = Vercel free tier static hosting = $0 infrastructure
- React SPA loads faster than Next.js for a game (no hydration overhead)

The only server interaction is the optional Supabase leaderboard (API calls, not SSR).

---

## Core Stack

| Technology | Package | Purpose |
|-----------|---------|---------|
| Framework | React 18 + Vite | Fast SPA, HMR, bundling |
| Language | TypeScript (strict) | Type safety |
| Styling | TailwindCSS | Utility CSS |
| Class management | clsx | Conditional className |
| Animation | framer-motion | Tile animations, results reveal |
| Icons | lucide-react | Consistent icon set |
| Forms | None (minimal form UI) | Score submission is a simple input |

---

## Backend & Data

| Service | Usage | Cost |
|---------|-------|------|
| Supabase (free tier) | Leaderboard table (name, score, puzzle_day) | $0 |
| Vercel (free tier) | Static hosting + CDN | $0 |
| Supabase client | `@supabase/supabase-js` | N/A |

**No auth, no user accounts** — by design.

**Leaderboard table schema:**
```sql
create table leaderboard (
  id uuid default gen_random_uuid() primary key,
  display_name text not null,
  score integer not null,
  word_count integer not null,
  puzzle_day integer not null,  -- days since game launched (puzzle #N)
  submitted_at timestamptz default now()
);

-- RLS: Public read, public insert (no auth needed)
alter table leaderboard enable row level security;
create policy "Anyone can read scores" on leaderboard for select using (true);
create policy "Anyone can submit score" on leaderboard for insert with check (
  score > 0 and
  char_length(display_name) <= 20 and
  char_length(display_name) >= 1
);
```

---

## Word Dictionary

- **Source:** MIT-licensed English word lists (enable.txt or Collins Scrabble Words)
- **Format:** Static JSON file bundled with the app (`public/words.json`)
- **Size:** ~170K words → ~1.4MB uncompressed → ~300KB gzipped (acceptable)
- **Strategy:** Load dictionary once on app init, store in module-level Map for O(1) lookups
- **Rejected words:** <3 letters (minimum word length), words not in dictionary

---

## Puzzle Generation Algorithm

```typescript
// Date-seeded deterministic randomness
function getLetterForge(date: Date): string[] {
  const seed = date.toISOString().split('T')[0]; // "YYYY-MM-DD"
  const rng = mulberry32(hashString(seed)); // deterministic PRNG
  
  // Weighted letter distribution (English frequency)
  // Always include 3-4 vowels, bias toward common consonants
  // Ensure at least 5 valid 4-letter+ words exist in forge
  return selectLetters(rng);
}
```

Puzzle is fully deterministic — every player gets the same letters on the same day.

---

## Fonts

| Font | Package | Usage |
|------|---------|-------|
| Playfair Display | `@fontsource/playfair-display` | Logo, headings |
| DM Sans | `@fontsource/dm-sans` | UI text, buttons |
| JetBrains Mono | `@fontsource/jetbrains-mono` | Tiles, score, timer |

Using `@fontsource` packages (bundled with Vite) — no CDN font links, per coding standards.

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

No `any`, no `unknown` without immediate narrowing.

---

## State Management

| State Type | Solution |
|-----------|----------|
| Game state (timer, tiles, words) | `useState` + `useReducer` |
| Persistent state (streak, best score) | `localStorage` (functional, not tracking) |
| Leaderboard data | Direct Supabase client calls (no TanStack Query needed at this scale) |
| Global theme | CSS variables in `index.css` |

No Zustand needed — game state is self-contained in the game component.

---

## Rationale for Key Decisions

1. **No account system** — Zero-friction entry is the product's #1 competitive advantage. Adding auth would increase bounce rate by 40%+ on first visit.
2. **Date-seeded RNG** — Allows same-day comparison without any backend. Puzzle generation is O(1) and offline-capable.
3. **Dictionary as static JSON** — No API calls for word validation. Sub-1ms validation. Offline play possible.
4. **Vite over Next.js** — No SEO needed (game content is not indexed), faster dev experience, smaller bundle.
5. **Framer Motion for animations** — Animations are core to the "satisfying" feel. CSS animations alone are insufficient for the combo reveal and results screen.
