# Feature Plan: DraftPilot

## Must Have (MVP Launch Blockers)

1. **Distraction-Free Editor** — Clean, minimal rich text editor (TipTap/ProseMirror) with markdown shortcuts. Focuses attention on writing, not toolbars. Dark/light mode.

2. **Real-Time Readability Score** — Grade level (Flesch-Kincaid), reading ease score, estimated read time. Updates as you type with smooth transitions.

3. **Sentence Complexity Analysis** — Highlight sentences by difficulty: green (easy), yellow (moderate), red (hard), deep red (very hard). Based on word count, syllable count, and clause complexity.

4. **Passive Voice Detection** — Highlight passive voice constructions. Show percentage of sentences that use passive voice. Target: < 15%.

5. **Adverb Counter** — Count and highlight adverbs (words ending in -ly and common adverbs). Target: fewer adverbs = stronger writing.

6. **Word Count & Basic Stats** — Word count, character count, sentence count, paragraph count, average sentence length, average word length.

7. **Style Metrics Sidebar** — Persistent sidebar showing all metrics at a glance: readability grade, passive voice %, adverb count, sentence count, average sentence length. Updates in real-time.

8. **Export** — Export to Markdown (.md), plain text (.txt). Copy to clipboard.

9. **Local Storage Persistence** — Auto-save current document to localStorage. Open the app and your text is still there. No cloud, no account required.

10. **Landing Page** — Explains what DraftPilot does, shows demo, CTA to start writing. SEO-optimized for "writing style checker," "readability analyzer," etc.

11. **Privacy & GDPR** — Cookie consent banner, privacy policy page, no data collection (truly — no analytics without consent). Emphasis: "Your text never leaves your browser."

## Should Have (Important, Not Blocking)

1. **Tone Analysis** — Detect writing tone (formal, casual, persuasive, neutral, academic). Show tone consistency across paragraphs.

2. **Word Repetition Heatmap** — Highlight overused words. Show frequency counts. Exclude common words (the, is, and). "You used 'actually' 12 times."

3. **Sentence Variety Score** — Measure variation in sentence length. Score penalizes monotonous patterns (all long or all short). Encourages mixing.

4. **Writing Goals** — Set targets: word count goal, readability target grade, max passive voice %. Progress bars show how close you are.

5. **Multiple Documents** — Save multiple documents in localStorage. Document list sidebar with titles and last edited timestamps.

6. **HTML Export** — Export as clean HTML with inline styles or as styled HTML page.

## Could Have (Post-Launch)

1. **Writing Style Profile** — Analyze writing patterns over time. "You tend toward complex sentences. Your average grade level is 12. Your passive voice is improving."

2. **Session History** — Track writing sessions with before/after metrics. "This session: grade level dropped from 14 to 10."

3. **PDF Export** — Export to PDF with formatting preserved.

4. **Suggested Alternatives** — For complex sentences, suggest simpler rewrites (using client-side NLP, not AI API).

5. **Paragraph Pacing** — Visualize paragraph lengths to ensure varied pacing (short impact paragraphs mixed with longer explanatory ones).

6. **Cloud Sync (Optional)** — Opt-in Supabase account for cross-device document sync. Clearly opt-in, never default.

7. **Keyboard Shortcuts** — Full keyboard navigation for power users. Cmd/Ctrl shortcuts for analysis toggles.

## Won't Have (Explicitly Out of Scope)

1. **Grammar Checking** — Not our lane. Use Grammarly/LanguageTool for grammar. We do style.

2. **AI Writing / Rewriting** — We coach; we don't write for you. No AI generation, no sentence rewriting.

3. **Collaboration / Comments** — This is a solo writing tool, not Google Docs.

4. **Browser Extension** — MVP is a standalone web app. Extension for inline analysis on other sites is post-launch.

5. **Spell Check** — Browser native spell check is sufficient. Not reimplementing this.

6. **Multilingual Support** — English only at launch. Style analysis algorithms are English-specific.
