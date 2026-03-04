# Project Structure: DraftPilot

## Architecture

**Pure client-side SPA.** All text analysis runs in the browser. No backend for core features.

```
Browser (React SPA)
  ├── TipTap Editor (writing + real-time sentence decorations)
  ├── NLP Engine (custom algorithms — readability, passive voice, adverbs)
  ├── localStorage (document persistence)
  └── React Router (landing, editor, privacy, 404)
```

## Directory Layout (Actual Implementation)

```
app/
├── public/
│   └── favicon.svg                  # Custom quill pen SVG favicon
├── src/
│   ├── main.tsx                     # App entry point, font imports
│   ├── App.tsx                      # Router setup, global providers, cookie consent
│   ├── index.css                    # Global styles, Tailwind @theme, dark mode
│   │
│   ├── lib/                         # Core analysis engine (8 modules)
│   │   ├── readability.ts           # Flesch-Kincaid grade level, reading ease
│   │   ├── sentences.ts             # Sentence parsing, complexity scoring
│   │   ├── passive-voice.ts         # Passive voice detection (heuristic)
│   │   ├── adverbs.ts               # Adverb detection (-ly words + common list)
│   │   ├── word-stats.ts            # Word count, char count, averages, read time
│   │   ├── analyzer.ts              # Orchestrator: runs all modules, returns AnalysisResult
│   │   ├── syllables.ts             # Syllable counting for readability formulas
│   │   ├── constants.ts             # Thresholds, grade labels, common word lists
│   │   └── storage.ts               # localStorage wrapper for document CRUD
│   │
│   ├── types/                       # TypeScript types
│   │   ├── analysis.ts              # AnalysisResult, SentenceInfo, metrics interfaces
│   │   └── document.ts              # WritingDocument type
│   │
│   ├── stores/                      # Zustand stores
│   │   ├── useEditorStore.ts        # Documents, active doc, analysis state, highlight mode
│   │   └── useSettingsStore.ts      # Theme (persisted), sidebar visibility
│   │
│   ├── hooks/
│   │   └── useAnalysis.ts           # Debounced analysis (300ms) on text changes
│   │
│   ├── components/                  # Shared UI components
│   │   ├── Layout.tsx               # App shell: toolbar + editor + sidebar
│   │   ├── Toolbar.tsx              # Top bar: doc selector, export, theme, sidebar toggle
│   │   ├── Logo.tsx                 # SVG quill pen + wordmark
│   │   ├── Button.tsx               # Styled button (primary/secondary/ghost, sm/md/lg)
│   │   ├── ThemeToggle.tsx          # Light/dark toggle with Moon/Sun icons
│   │   ├── CookieConsent.tsx        # GDPR consent banner (informational — no cookies used)
│   │   └── DevToolsPanel.tsx        # Dev-only floating toolbar (hidden in production)
│   │
│   ├── illustrations/              # Custom SVG illustrations
│   │   ├── QuillPen.tsx             # Empty editor state — animated cursor
│   │   ├── SpilledInk.tsx           # 404 page — tipped inkwell
│   │   └── LandingHero.tsx          # Landing page — mock editor with highlights
│   │
│   ├── features/
│   │   ├── editor/
│   │   │   ├── EditorPage.tsx       # Main editor page (wraps Layout)
│   │   │   ├── WritingEditor.tsx    # TipTap editor with highlighting + empty state
│   │   │   └── SentenceHighlight.ts # TipTap extension: sentence/passive/adverb decorations
│   │   │
│   │   ├── sidebar/
│   │   │   └── MetricsSidebar.tsx   # All metrics in one component (readability, passive, adverbs, stats, legend)
│   │   │
│   │   ├── export/
│   │   │   └── ExportMenu.tsx       # Dropdown: TXT, MD, clipboard
│   │   │
│   │   └── landing/
│   │       └── LandingPage.tsx      # Public landing: hero, features, CTA, footer
│   │
│   └── pages/
│       ├── PrivacyPage.tsx          # Privacy policy (no data collection)
│       └── NotFoundPage.tsx         # 404 with spilled ink illustration
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
└── vite.config.ts
```

## Key Decisions

- **No database at MVP:** All documents stored in localStorage. This is intentional — it proves the "zero cloud" promise. Cloud sync is a Could Have feature.
- **Analysis runs on debounced text changes:** The `useAnalysis` hook debounces text changes (300ms) before running the full analysis pipeline. This prevents analysis on every keystroke while still feeling "real-time."
- **Single TipTap extension for all highlights:** `SentenceHighlight.ts` handles sentences, passive voice, AND adverb highlighting via a mode option. The mode is controlled by the sidebar toggle buttons. This avoids multiple decoration plugins competing.
- **Modular analysis engine:** Each analysis type is a separate module in `lib/`. The `analyzer.ts` orchestrates all modules and returns a single `AnalysisResult` type.
- **Custom NLP (no compromise.js):** The analysis uses custom heuristic algorithms instead of compromise.js for passive voice and adverb detection. This keeps the bundle smaller and avoids a 200KB dependency for features that work well with simpler pattern matching.
- **Minimal routing:** 4 routes — landing, editor, privacy, 404. The editor is the core product.
- **Theme persistence:** Dark/light theme is saved to localStorage and respects system preference on first load.
- **Consolidated sidebar:** Instead of individual card components (ReadabilityCard, PassiveVoiceCard, etc.), all metrics are rendered in a single MetricsSidebar component. This reduces component count and simplifies state passing.
