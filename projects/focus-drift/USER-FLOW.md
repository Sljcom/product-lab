# FocusDrift — User Flow

## Critical User Journey: Landing to First Focus Session

### Screen 1: Landing Page
- Hero: "Mix Your Perfect Focus" with animated soundwave illustration
- Subtitle: "Layer rain, café, binaural beats, and more — free, private, beautiful."
- CTA: "Start Mixing" (primary), "Browse Sound Recipes" (secondary)
- Below fold: Feature highlights (6 cards), comparison table vs competitors, testimonials area

### Screen 2: Mixer (Core App)
- **Layout:** Sound tiles grid (left/center), Timer + Controls panel (right sidebar on desktop, bottom sheet on mobile)
- **Sound Tiles:** Each tile shows icon + name + volume slider. Tap to toggle on/off. Color fills proportionally to volume.
- **Category Tabs:** Top row tabs to filter sounds: All | Nature | Urban | Ambient | Music | Focus
- **Binaural Section:** Dedicated row at top with frequency preset buttons (Alpha, Beta, Theta, Delta) + Hz display
- **Master Volume:** Bottom bar with global slider
- **Timer Panel:** Start/Pause, Reset, Time display (countdown ring), Work/Break indicator, Settings icon for duration customization
- **Top Bar:** FocusDrift logo, Save button, Load dropdown, Dark/Light toggle, Settings gear

### Screen 3: Save Mix Dialog
- Name input field
- Preview of active sounds with volumes
- Save button
- Shows remaining save slots (e.g., "3 of 5 used")
- Premium upsell if at limit: "Unlock unlimited saves for $14.99"

### Screen 4: Browse Recipes (Should Have — post-MVP)
- Grid/list of community-shared mixes
- Each card: Recipe name, author, sound icons, play count, rating
- Quick-play button (loads instantly)
- Filter/sort: Popular, New, For Focus, For Sleep, For Study

### Screen 5: Privacy Policy
- Simple, plain-language page
- Key points: No data collection, all local, no cookies, no analytics without consent

## User Flow Diagram

```
[Landing Page]
      |
      v
[Start Mixing] ──────────────────────────────┐
      |                                        |
      v                                        v
[Mixer Interface]                      [Browse Recipes]
      |                                        |
      ├─ Toggle sounds on/off                  ├─ Browse popular mixes
      ├─ Adjust individual volumes             ├─ Quick-play a recipe
      ├─ Select binaural frequency             └─ Load into mixer ─────┐
      ├─ Start Pomodoro timer                                          |
      ├─ Use keyboard shortcuts                                        |
      |                                                                |
      v                                                                v
[Focus Session Active]                                        [Mixer Interface]
      |
      ├─ Timer counts down
      ├─ Break reminder appears
      ├─ Session complete chime
      |
      v
[Save Mix] ────────────► [Load Mix]
      |                        |
      ├─ Name the mix          ├─ Quick-switch mixes
      ├─ 5 free slots          └─ Delete old mixes
      └─ Premium upsell
```

## Time to "Aha Moment"

- **Target:** Under 30 seconds from landing to hearing audio
- **Flow:** Landing → "Start Mixing" → See sound tiles → Tap "Rain" → Hear rain → Tap "Café" → Hear layered mix → "This is exactly what I wanted"
- **Zero friction:** No sign-up, no onboarding tutorial, no modal dialogs. Just sounds.

## Key Interaction Patterns

1. **First Visit:** Show 2-3 sounds pre-selected at low volume so the page isn't silent. User immediately hears ambient audio and starts adjusting.
2. **Mobile:** Sound tiles in 2-column grid, timer as floating bottom bar, category tabs scroll horizontally.
3. **Keyboard Users:** All sounds mapped to hotkeys. Tab navigation. Space for play/pause.
4. **Returning Users:** Last session auto-restored from localStorage. Pick up where they left off.
