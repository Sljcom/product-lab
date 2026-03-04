# FocusDrift — Feature List (MoSCoW)

## Must Have (MVP Core — delivers the primary value)

1. **Sound Mixer Interface** — Grid of sound tiles (20+ sounds), each with a visual volume slider. Click to toggle on/off, drag slider to adjust volume. Multiple sounds play simultaneously.

2. **Sound Categories** — Organized into: Nature (rain, thunder, wind, ocean, forest, birds, creek), Urban (café, city traffic, keyboard typing, library), Ambient (fireplace, fan, AC hum, wind chimes), Music (lo-fi beats, soft piano, ambient pads), Focus (white noise, pink noise, brown noise).

3. **Binaural Beats Layer** — Dedicated binaural beat control with frequency presets: Alpha (8-12Hz, creative focus), Beta (13-30Hz, active concentration), Theta (4-7Hz, deep relaxation/meditation), Delta (0.5-4Hz, sleep). Visual frequency indicator.

4. **Save/Load Mixes** — Save custom soundscapes with a name. 5 save slots on free tier. Quick-switch between saved mixes.

5. **Pomodoro Timer** — Built-in configurable timer. Default 25/5, customizable work/break durations. Visual countdown with progress ring. Audio cue at session end (gentle chime, not jarring).

6. **Volume Master Control** — Global volume slider that proportionally adjusts all active sounds without changing individual ratios.

7. **Dark/Light Mode** — System-preference-aware theme toggle with smooth transitions.

8. **Responsive Design** — Mobile-first layout that works on phone, tablet, and desktop. Touch-friendly sliders on mobile.

9. **Keyboard Shortcuts** — Space to play/pause all, number keys for quick-mixes, M to mute, T to toggle timer.

10. **Privacy Policy Page** — Clear, simple page explaining zero data collection.

11. **PWA Support** — Installable as a Progressive Web App for offline use. Service worker caches sound files for offline playback.

## Should Have (Post-Launch Sprint 1)

1. **Community Sound Recipes** — Browse, save, and share custom mixes. Public feed of popular recipes with upvotes. Requires Supabase backend for user accounts and recipe storage.

2. **Share via URL** — Generate a shareable link encoding the current mix state. Recipient opens the link and hears the exact same mix.

3. **Focus Stats Dashboard** — Daily/weekly listening stats: total focus time, sessions completed, most-used sounds, streak tracking.

4. **Timer Presets** — Multiple timer profiles: Classic Pomodoro (25/5), Long Focus (50/10), Sprint (15/3), Custom.

5. **Sound Favorites** — Star sounds to create a personal favorites row for quick access.

6. **Scene Presets** — Curated pre-made scenes: "Rainy Café," "Forest Morning," "Ocean Night," "Library," "Cozy Fireplace." One-click to load.

## Could Have (Post-Launch Sprint 2+)

1. **Sound Packs** — Purchasable themed expansion packs with 5-8 new sounds each.
2. **Custom Sound Upload** — Users upload their own audio samples to add to the mixer.
3. **Timer Integration with Calendar** — Auto-start focus sessions based on calendar events.
4. ~~**Visual Equalizer Animation**~~ — IMPLEMENTED. Canvas-based 32-bar frequency spectrum visualization that reacts in real-time to the audio mix via an AnalyserNode. Uses design-system colors (teal/blue/amber gradients) that adapt to light/dark mode. Only renders when sounds are active. Positioned between the binaural bar and sound grid on the mixer page.
5. ~~**Ambient Color Mode**~~ — IMPLEMENTED. Background subtly shifts color based on the active sound categories (green for nature, amber for urban, warm for ambient, lavender for music, blue for focus). Blends top 2 categories as a radial gradient overlay with smooth 1-second transitions.
6. **Spotify Integration** — Layer Spotify playback with ambient sounds.

## Won't Have (Not in MVP — Explicitly Out of Scope)

1. Native mobile apps (PWA covers mobile)
2. User accounts for free tier (saves go to localStorage)
3. AI-generated music (like Brain.fm — we do manual mixing)
4. Social features beyond recipe sharing (no chat, no profiles)
5. Multi-language support (English only for MVP)
6. Audio recording/export (too complex, unclear demand)
7. Browser extension version (web app is sufficient)
