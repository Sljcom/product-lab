# User Flow: DraftPilot

## Primary Flow: First Visit (Landing > Start Writing > See Analysis)

1. **Landing Page** — Hero: "Write better. See your style in real-time." Subhead: "100% local. Zero cloud. Your text never leaves your browser." Live demo showing readability score updating as text appears. CTA: "Start Writing — Free, No Signup."
2. **Editor Opens** — Clean, distraction-free editor with a blinking cursor. Style metrics sidebar on the right (desktop) or bottom sheet (mobile). Metrics show zeroes/empty until writing starts.
3. **User Starts Writing** — As they type their first sentence, readability score and word count begin updating. After 3+ sentences, sentence complexity highlighting activates (green/yellow/red). Passive voice detection begins.
4. **First "Aha" Moment** — User sees a sentence highlighted red ("very hard to read"). Sidebar shows "Readability: Grade 15" and "Passive Voice: 25%." They realize: "Oh, I can see exactly what's wrong."
5. **User Simplifies** — They rewrite the highlighted sentence. Grade drops from 15 to 12. Red turns yellow, then green. Satisfying visual feedback.
6. **Session Ends** — Text auto-saved to localStorage. User closes browser. Comes back later — text is still there.

**Time to first value: < 30 seconds. No signup, no onboarding, no paywall.**

## Secondary Flows

### Flow: Paste-and-Analyze (Existing Text)

1. **Open app** — Editor loads (with previous text or empty).
2. **Paste text** — Cmd/Ctrl+V to paste existing content (blog post, email, essay).
3. **Instant analysis** — All metrics populate immediately. Sentence highlighting appears. Sidebar shows full statistics.
4. **Review and edit** — User works through highlighted sentences, improving readability.
5. **Export** — Tap "Export" to download as Markdown or copy cleaned text to clipboard.

### Flow: Upgrade to Pro

1. **User encounters a Pro feature** — E.g., clicks "Tone Analysis" in the sidebar. See a preview with a lock icon: "Tone Analysis — DraftPilot Pro."
2. **CTA** — "Unlock all style coaching features for $3.99/mo." Shows what's included: tone analysis, word repetition heatmap, sentence variety, writing goals, session history.
3. **Payment** — Stripe checkout. Email + card. 7-day free trial option.
4. **Immediate access** — Pro features unlock instantly. Sidebar expands with new metrics.

### Flow: Multiple Documents

1. **Tap document icon** (sidebar) — Opens document list.
2. **See saved documents** — List shows title, word count, last edited date, readability score.
3. **Create new** — "New Document" button. Give it a title (or auto-title from first line).
4. **Switch documents** — Tap any document to load it. Previous document auto-saves.

### Flow: Export

1. **Tap "Export"** button in toolbar.
2. **Choose format** — Markdown (.md), Plain Text (.txt), or Copy to Clipboard.
3. **Download** — File downloads to user's device. No upload, no server.

### Flow: Settings

1. **Tap gear icon** — Opens settings panel.
2. **Options:** Theme (light/dark/system), font size, font family (serif/sans/mono), sidebar position (right/bottom), metric toggles (show/hide individual metrics), privacy policy link, cookie preferences.
