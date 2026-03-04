# Market Analysis: SoundShelf

## Competitor Landscape

| Competitor | Focus | Strengths | Weaknesses | Pricing | Users |
|-----------|-------|-----------|------------|---------|-------|
| Noisli | Simple ambient mixer | Clean UX, well-known, web + mobile | **Basic feature set** — 16 sounds, no presets, no social, unchanged since 2014, dated design | Free / $10/mo (!) | ~1M users claimed |
| Brain.fm | AI focus music | Science-backed, neuro-engineered tracks | **$7/mo for music only**, no mixing, no social, limited free tier | $7/mo | ~1M users |
| Calm | Meditation + sleep sounds | Massive brand, app store dominant | **$70/yr**, meditation-focused (not work-focus), minimal customization | $70/yr | 100M+ downloads |
| Endel | AI adaptive soundscapes | Smart, responds to context | **$50/yr**, no mixing, no community, requires mobile app | $50/yr | ~4M users |
| A-Soft Muji (Muji app) | Simple ambient sounds | Simple, free | **Mobile only**, very basic, no web, no mixing | Free | Small |
| YouTube (white noise) | Ambient videos | Free, massive content library | **Ads interrupt focus**, not interactive, no mixing, no presets | Free (ad-supported) | Billions |
| Lofi.co | Lo-fi music + visuals | Beautiful design, ambient focused | Music streaming only (not mixing), no customization, community limited | Free | ~500K |
| myNoise.net | Professional noise generators | Scientific approach, huge library | **Overwhelming UI**, no social, dated design, not intuitive | Free / $10 one-time | ~1M visitors |
| Coffitivity | Coffee shop sounds | Specific niche, popular | **Only coffee shop sounds** — no mixing, one-trick pony | Free | ~1M |
| Focusmate | Accountability co-working | Social + focus hybrid | Video-based (different category), not audio mixing | Free / $10/mo | ~300K |

### Key Competitive Gaps

1. **No interactive mixing with social sharing** — Noisli lets you mix but can't share presets; lofi.co is beautiful but not interactive
2. **No named/saved presets** — every competitor requires reconfiguring each time
3. **No community discovery** — "find someone else's focus mix" doesn't exist
4. **High prices for what you get** — $50-70/yr for what is essentially looping audio files
5. **YouTube alternative** — 40M people use YouTube white noise daily but ads kill focus; no clean alternative with mixing

## Market Size

### Focus Audio Market
- **Brain.fm:** ~$1M ARR (est.) at 14K paying subscribers
- **Endel:** ~$2M ARR (est.), 4M+ downloads
- **Calm:** ~$150M ARR (entire app, but audio is core)
- **Noisli:** ~$200K ARR (est.) — very small monetization for 1M users

### Target User Base
- Remote workers in US: 40 million (Bureau of Labor Statistics, 2025)
- US college students: 20 million — heavy background noise users for studying
- Global WFH + hybrid workers: 100M+ worldwide
- ADHD population (US): 8-10M adults — background audio is common coping strategy

### TAM/SAM/SOM
- **TAM:** $500M+ (productivity + focus app market)
- **SAM:** Remote workers + students in English-speaking markets = 60M potential users
- **SOM (Year 1):** 0.1% capture = 60,000 users. At 3% Pro: 1,800 × $3.99 = $7,180 MRR

## Trends

### Why Now?
1. **Remote work is permanent:** 40M WFH workers in the US. The home office background audio habit is now established and growing.
2. **"Lo-fi music" culture:** Lo-fi hip-hop YouTube channels get 20M+ views on single uploads. The aesthetic of "focus music" is mainstream.
3. **ADHD productivity tools exploding:** As adult ADHD awareness grows (r/ADHD has 1.5M members), tools for focus and sensory regulation are increasingly sought.
4. **Ad-supported YouTube is frustrating:** FocusFlow, FocusNow, and multiple YouTube alternatives have failed — the market is ripe for a polished web-first option.
5. **Social/sharing layer is a proven growth mechanic:** Spotify Wrapped, Notion templates, Framer templates — community sharing drives viral growth.

### Market Direction
- Growing: WFH is structural, not temporary
- Audio wellness (Calm, Endel, Brain.fm) is a proven category with real revenue
- Increasing backlash against subscription fatigue — a free core product with optional Pro is the right positioning

## Our Differentiation

### vs. Noisli
- Named presets you can save and recall
- Social sharing of preset "shelves"
- Modern design (Noisli looks identical to 2015)
- Offline PWA capability
- Lower price ($3.99 vs $10/mo)

### vs. Brain.fm / Endel
- **Free core product** — they're paywalled
- **Interactive mixing** — they're static tracks
- **Community discovery** — they have no social layer

### vs. YouTube
- **No ads, ever** on the audio itself
- **Interactive** — mix sounds in real-time
- **Saved presets** — don't lose your perfect mix

### Unique Angle: Social Soundscapes
"Here's the mix that helped me finish my thesis" — a shareable, named sound environment with a URL. This is the killer feature: turning ambient audio into something personal and shareable, like a Spotify playlist but for focus soundscapes.

## Monetization

- **Free:** Mix up to 4 sounds, 1 saved shelf, access to community shelves
- **Pro ($3.99/mo or $29/yr):** Unlimited shelves, mix up to 6 sounds, private shelves, offline mode (PWA), premium sounds (binaural beats, 432Hz tones, extended library), ad-free experience, custom timer
- **Business ($8.99/mo):** Shared team shelves, workspace-branded sound environments (for Slack integrations or office use)

## Phase 2 Gate Checklist

- [x] No dominant monopoly making this exact thing (Noisli has scale but is outdated and has no social layer; no competitor combines mixing + saved presets + social sharing)
- [x] Clear differentiation (Social sharing + named presets + modern design + free core = unique position)
- [x] Realistic path to 1,000+ users in 6 months (Reddit r/productivity, r/ADHD, r/studying, Product Hunt, lo-fi community)
- [x] Viable monetization (freemium subscription; lower price than all competitors; strong precedent of paid audio tools)
- [x] Buildable with web tech (Web Audio API + CC0 audio files + Supabase + React PWA — all free at MVP scale)

**Phase 2 PASS — advancing to Phase 3**
