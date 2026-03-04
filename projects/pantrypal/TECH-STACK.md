# Tech Stack: PantryPal

> Technology choices and rationale
> **Date:** 2026-02-16 | **Phase:** 4 — Design & Feature Planning

---

## Platform

- **Type:** Mobile App (iOS + Android)
- **Framework:** Flutter (Dart)
- **Skills File:** `skills/flutter.md`
- **Rationale:** PantryPal is a mobile-first app for a "standing in front of the fridge" moment. Native mobile performance, push notifications for expiry alerts, and offline-first architecture are essential. Flutter gives us iOS + Android from one codebase. This is also the first Flutter project in the portfolio — diversification from 9 React web apps.

---

## Frontend

- **Framework:** Flutter 3.x (latest stable)
- **Language:** Dart (strict mode: `strict-casts`, `strict-inference`, `strict-raw-types`)
- **State Management:** Riverpod (`flutter_riverpod` + `riverpod_annotation`)
  - Riverpod for app-wide state (pantry, preferences, recipe matching)
  - Local widget state with `useState` via hooks for simple UI state
- **Routing:** GoRouter (`go_router`)
- **UI Framework:** Material 3 via `Theme.of(context)` — no hardcoded colors
- **Theming:** Material 3 color scheme with custom seed color (green/fresh — food-related)

---

## Data & Storage

### Local Database (Primary — Offline-First)

- **Database:** Isar (`isar: ^3.1.0`)
  - High-performance local NoSQL database for Flutter
  - Stores: pantry items, recipe database, substitution pairs, user preferences
  - Full-text search for ingredient and recipe queries
  - Async queries for non-blocking UI
  - Rationale: Better than SQLite for Flutter (type-safe, reactive, built for Dart). Better than Hive (more capable querying, better for relational-ish data like recipes ↔ ingredients)

### Recipe Data (Bundled with App)

- **Source:** Curated recipe database bundled as JSON in app assets
  - 200+ recipes across 6+ cuisines
  - Each recipe: title, description, ingredients (with quantities), steps, cook time, prep time, difficulty, servings, dietary tags, nutrition info, photo reference
  - Substitution pairs: 300+ ingredient swaps bundled as JSON
  - No external API required for core functionality (offline-first)

### Future: Cloud Sync (Post-MVP)

- **Backend:** Supabase (PostgreSQL + Auth + Real-time)
  - User accounts for cross-device sync
  - Shared household pantries
  - Free tier: 500MB database, 50K monthly active users
- **Why Supabase:** Proven in 8 previous projects, generous free tier, easy Flutter integration

---

## Notifications

- **Push Notifications:** `flutter_local_notifications` for local notifications
  - Expiry reminders (scheduled locally — no server needed)
  - Daily recipe suggestion notification (optional, user-configurable)
  - No Firebase Cloud Messaging needed for MVP (all local notifications)

---

## Infrastructure

- **App Distribution:**
  - iOS: Apple App Store ($99/year developer program)
  - Android: Google Play Store ($25 one-time registration)
- **No Hosting Required for MVP** — fully offline-first, no backend server
- **Future Hosting (for cloud sync):** Supabase free tier + Vercel for marketing page

---

## Development Tools

- **IDE:** VS Code or Android Studio with Flutter extension
- **Code Generation:** `build_runner` + `json_serializable` for JSON model generation
- **Linting:** `flutter_lints` + strict analysis options (per `skills/flutter.md`)
- **Testing:** `flutter_test` (unit tests for recipe matching logic and substitution engine)
- **Version Control:** Git with descriptive commits per feature

---

## Key Dependencies

```yaml
# pubspec.yaml (planned)
dependencies:
  flutter:
    sdk: flutter

  # State management
  flutter_riverpod: ^2.5.0
  riverpod_annotation: ^2.3.0

  # Routing
  go_router: ^14.0.0

  # Local database
  isar: ^3.1.0
  isar_flutter_libs: ^3.1.0

  # Notifications
  flutter_local_notifications: ^17.0.0

  # Utilities
  intl: ^0.19.0           # Date formatting for expiry dates
  uuid: ^4.3.0            # Unique IDs for pantry items
  share_plus: ^9.0.0      # Social sharing (waste saved cards)
  path_provider: ^2.1.0   # File system paths

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0
  riverpod_generator: ^2.4.0
  build_runner: ^2.4.0
  json_serializable: ^6.7.0
  isar_generator: ^3.1.0
```

---

## Estimated Cost

- **Startup:** $124 (Apple Developer $99 + Google Play $25)
- **Monthly Infrastructure:** $0 (offline-first, no server)
- **Max Investment:** Under $200 (app store fees + domain for marketing page)
- **Note:** Well under the $100 startup / $1,000 max budget constraint. The only costs are platform fees.

---

## Rationale Summary

| Decision | Why |
|----------|-----|
| Flutter over React Native | Dart strict typing, better performance, Material 3 built-in, first Flutter project for portfolio |
| Isar over SQLite/Hive | Type-safe, reactive queries, full-text search, built for Dart ecosystem |
| Offline-first over cloud-first | Core use case ("in front of the fridge") doesn't need internet. Reduces costs to near-zero. Privacy advantage. |
| Bundled recipes over API | No API dependency, works offline, no per-request costs, full control over recipe quality |
| Riverpod over Provider/Bloc | Modern, type-safe, testable, recommended by Flutter team, used in `skills/flutter.md` |
| Local notifications over FCM | Expiry reminders are scheduled locally. No server infrastructure needed for MVP. |
| No backend for MVP | Offline-first architecture means no hosting costs, no server maintenance, simpler development. Cloud sync is a post-MVP feature. |

---

## Security & Privacy Considerations

- **All data stored on-device** — no cloud data transfer in MVP
- **No tracking or analytics in MVP** — can add privacy-friendly analytics post-launch with consent
- **No user accounts required** — no auth surface to attack
- **Privacy policy accessible in Settings** — documents local-only data handling
- **Data export** — JSON export of all user data (pantry, preferences) in Settings
- **Data deletion** — "Clear all data" in Settings wipes Isar database
- **No third-party SDKs with tracking** — no Firebase Analytics, no ad SDKs
- **GDPR compliant by design** — local-first means no data processing to consent to
