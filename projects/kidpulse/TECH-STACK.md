# Tech Stack: KidPulse

## Platform Decision: Flutter (Mobile-First)

**Choice:** Flutter (Dart) for iOS and Android

**Rationale:**
- KidPulse is a mobile-first app — parents log feedings while nursing, check milestones at pediatrician visits, share cards via messaging apps. Mobile is the primary and often only platform.
- Per CLAUDE.md: "Mobile apps: Flutter (Dart) — always"
- Flutter enables a single codebase for both iOS and Android.
- Local-first architecture maps naturally to Flutter's on-device storage capabilities.
- Push notifications are critical (medication reminders, vaccination alerts) — native mobile handles this better than PWA.

---

## Core Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Framework** | Flutter 3.x | Cross-platform mobile (iOS + Android) |
| **Language** | Dart (strict mode) | `strict-casts`, `strict-inference`, `strict-raw-types` enabled |
| **State Management** | Riverpod | Per CLAUDE.md mandatory rule for Flutter state |
| **Local Storage** | Hive (NoSQL) | Fast, lightweight, offline-first, no SQL overhead |
| **Cloud Database** | Supabase (PostgreSQL) | Optional cloud sync for co-parent mode. Free tier. |
| **Auth** | Supabase Auth | Email/password + Google/Apple Sign-In. Only needed for cloud sync. |
| **Theming** | Material 3 | `Theme.of(context)` — no hardcoded colors. Dark mode support. |
| **Navigation** | go_router | Declarative routing, deep linking support |
| **Forms** | flutter_form_builder | Structured forms with validation |
| **Charts** | fl_chart | Growth charts, sleep visualizations, milestone progress |
| **Notifications** | flutter_local_notifications | Medication/vaccination reminders, milestone alerts |
| **Image Handling** | image_picker + path_provider | Photo attachments stored locally |
| **Date/Time** | intl | Date formatting, age calculation |
| **Share** | share_plus | Share milestone cards to messaging apps |
| **Icons** | Material Icons + custom | Built into Flutter |

---

## Backend & Infrastructure

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Cloud DB** | Supabase (PostgreSQL) | Free tier: 500MB DB, 50K MAU. Row-level security. Only used by Premium users with sync. |
| **Auth** | Supabase Auth | Email/password + OAuth. Only needed for cloud features. |
| **Realtime Sync** | Supabase Realtime | Co-parent sync via WebSocket. Premium only. |
| **File Storage** | Supabase Storage | Photo sync for Premium users. Local-first users store locally only. |
| **Hosting** | Apple App Store + Google Play | $99/yr Apple Dev + $25 one-time Google Play |
| **Payments** | RevenueCat | In-app subscription management. Handles Apple/Google billing. Free under $2.5K MRR. |

---

## Local-First Architecture

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Primary Storage** | Hive (NoSQL boxes) | All child data stored locally. Fast, encrypted option available. |
| **Sync Layer** | Custom (Riverpod + Supabase) | Optional cloud sync for Premium users with co-parent mode |
| **Photo Storage** | Local filesystem (path_provider) | Photos stored in app documents directory |

### Data Flow
1. All writes go to Hive first (instant, offline).
2. If user has Premium + sync enabled: changes are pushed to Supabase in background.
3. Co-parent's device receives changes via Supabase Realtime → updates local Hive.
4. App works fully without internet. Sync is additive, never required.

---

## Key Libraries

| Library | Purpose |
|---------|---------|
| `flutter_riverpod` | State management (mandatory per CLAUDE.md) |
| `hive` + `hive_flutter` | Local NoSQL database |
| `supabase_flutter` | Supabase client for optional cloud sync |
| `go_router` | Declarative routing |
| `fl_chart` | Growth charts and data visualization |
| `flutter_local_notifications` | Push notifications for reminders |
| `image_picker` | Photo capture/selection |
| `share_plus` | Share milestone cards |
| `flutter_form_builder` | Form handling with validation |
| `intl` | Date formatting, localization |
| `path_provider` | Local file system access |
| `uuid` | Unique IDs for data entities |
| `json_annotation` + `json_serializable` | Type-safe JSON serialization |
| `freezed` | Immutable data classes with union types |
| `connectivity_plus` | Online/offline detection |
| `purchases_flutter` (RevenueCat) | In-app subscription management |

---

## Dart Configuration

```yaml
# analysis_options.yaml
analyzer:
  strict-casts: true
  strict-inference: true
  strict-raw-types: true
  errors:
    missing_return: error
    missing_required_param: error
```

- All three strict modes enabled per CLAUDE.md
- No `dynamic` except at JSON deserialization boundaries
- Typed models for all data entities using `freezed`

---

## Environment Variables

| Variable | Purpose | Where |
|----------|---------|-------|
| `SUPABASE_URL` | Supabase project URL | `.env` |
| `SUPABASE_ANON_KEY` | Supabase anonymous key | `.env` |
| `REVENUECAT_API_KEY` | RevenueCat API key | `.env` |

These are only needed if cloud features are used. The app runs fully without them.

---

## Deployment

| Platform | Store | Cost |
|----------|-------|------|
| **iOS** | Apple App Store | $99/yr developer account |
| **Android** | Google Play Store | $25 one-time |

---

## Security & Privacy

- **Local-first by default** — no data leaves the device unless user explicitly enables sync
- **No analytics in MVP** — no Firebase Analytics, no tracking
- **COPPA-compliant** — no child accounts, parent-only access, no data collection from children
- **Hive encryption** — optional encrypted Hive boxes for sensitive medical data
- **Supabase RLS** — row-level security ensures parents only access their own children's data
- **No ads, ever** — trust is the core value proposition
- **Minimal permissions** — only camera (for photos) and notifications. No contacts, no location, no microphone.

---

## Estimated Costs

| Item | Cost |
|------|------|
| Apple Developer Account | $99/yr |
| Google Play (one-time) | $25 |
| Supabase (0-10K users) | $0 (free tier) |
| RevenueCat (under $2.5K MRR) | $0 |
| **Total Year 1** | **$124** |
| **Monthly at 10K+ users** | ~$33 (Supabase Pro $25 + Apple $8/mo amortized) |
