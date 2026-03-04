# Tech Stack: PetPulse

> Technology choices and rationale
> **Date:** 2026-02-16 | **Phase:** 4 — Design & Feature Planning

---

## Platform

- **Type:** Mobile App (iOS + Android)
- **Framework:** Flutter (Dart)
- **Skills File:** `skills/flutter.md`
- **Rationale:** PetPulse needs native push notifications (medication reminders are mission-critical), camera access (pet photos), and offline-first storage. Flutter gives native performance on both platforms. Second Flutter project after PantryPal — solidifying mobile expertise.

---

## Frontend

- **Framework:** Flutter 3.x (latest stable)
- **Language:** Dart (strict mode: `strict-casts`, `strict-inference`, `strict-raw-types`)
- **State Management:** Riverpod (`flutter_riverpod`)
- **Routing:** GoRouter (`go_router`)
- **UI:** Material 3 with custom theme (warm, pet-friendly color scheme — soft blues/greens)
- **Charts:** `fl_chart` for weight trend graphs

---

## Data & Storage

### Local Database (Primary)
- **Database:** Isar (`isar: ^3.1.0`)
  - Stores: pet profiles, health records, medications, vet visits, weight entries, feeding schedules, photos metadata
  - Reactive watchers for real-time UI updates
  - Full-text search for notes and records

### Photo Storage
- Photos stored in app's local directory via `path_provider`
- Thumbnail generation for dashboard performance
- Photos referenced by file path in Isar

### Future: Cloud Sync (Post-MVP)
- Supabase (PostgreSQL + Auth + Storage)
- Photo sync to Cloudflare R2 or Supabase Storage
- Family sharing via shared household ID

---

## Notifications

- **Local Notifications:** `flutter_local_notifications`
  - Medication reminders (scheduled, repeating)
  - Feeding time reminders
  - Vet appointment reminders
  - All scheduled locally — no server needed
  - **Critical reliability:** These are the stickiest feature per persona testing

---

## Key Dependencies

```yaml
dependencies:
  flutter:
    sdk: flutter
  flutter_riverpod: ^2.5.0
  riverpod_annotation: ^2.3.0
  go_router: ^14.0.0
  isar: ^3.1.0
  isar_flutter_libs: ^3.1.0
  flutter_local_notifications: ^17.0.0
  fl_chart: ^0.68.0           # Weight trend charts
  image_picker: ^1.0.0        # Camera/gallery for pet photos
  share_plus: ^9.0.0          # Share care cards, photos
  path_provider: ^2.1.0       # Local file storage for photos
  intl: ^0.19.0               # Date formatting
  uuid: ^4.3.0                # Unique IDs
  url_launcher: ^6.2.0        # Open vet website, phone number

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
- **Monthly:** $0 (offline-first, no server)
- **Max Investment:** Under $200

---

## Security & Privacy

- All data on-device — no cloud transfer in MVP
- No user accounts required
- No tracking or analytics in MVP
- Privacy policy in Settings
- Data export (JSON) and deletion available
- GDPR compliant by design (local-first)
- Pet sitter care cards: generated as static shareable content, no login required to view
