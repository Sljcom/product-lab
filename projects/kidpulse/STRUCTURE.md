# Project Structure: KidPulse

## Architecture

KidPulse follows a **feature-first architecture** with clean separation between data, state, and presentation layers. It's a Flutter app with local-first storage (Hive) and optional cloud sync (Supabase) for co-parent features.

```
┌─────────────────────────────────┐
│       Presentation Layer         │
│   (Screens, Widgets, Pages)      │
├─────────────────────────────────┤
│       State Management           │
│   (Riverpod providers)           │
├─────────────────────────────────┤
│       Repository Layer           │
│   (Data access abstraction)      │
├─────────────────────────────────┤
│       Data Layer                 │
│   (Hive local DB, Supabase)      │
├─────────────────────────────────┤
│       Models                     │
│   (Freezed data classes)         │
└─────────────────────────────────┘
```

## Directory Layout

```
projects/kidpulse/app/
├── pubspec.yaml                           # Dependencies
├── analysis_options.yaml                  # Strict Dart analysis
├── .env.example                           # Environment variable template
│
├── android/                               # Android-specific config
├── ios/                                   # iOS-specific config
│
├── assets/
│   ├── icons/                             # App icons
│   ├── images/                            # Onboarding illustrations
│   └── data/
│       └── cdc_milestones.json            # CDC milestone data (public domain)
│
└── lib/
    ├── main.dart                          # App entry point
    ├── app.dart                           # MaterialApp, theme, router setup
    │
    ├── core/                              # Shared infrastructure
    │   ├── theme/
    │   │   ├── app_theme.dart             # Material 3 light + dark themes
    │   │   └── app_colors.dart            # Semantic color definitions
    │   ├── router/
    │   │   └── app_router.dart            # go_router configuration
    │   ├── constants/
    │   │   └── app_constants.dart         # App-wide constants
    │   ├── extensions/
    │   │   ├── date_extensions.dart        # Age calculation, date formatting
    │   │   └── context_extensions.dart     # Theme and navigator shortcuts
    │   └── utils/
    │       ├── age_calculator.dart         # Calculate child's age from DOB
    │       └── share_utils.dart            # Share milestone cards
    │
    ├── data/                              # Data layer
    │   ├── local/
    │   │   ├── hive_service.dart           # Hive initialization and box management
    │   │   ├── child_local_source.dart     # Child CRUD in Hive
    │   │   ├── activity_local_source.dart  # Feeding/sleep/diaper logs in Hive
    │   │   ├── milestone_local_source.dart # Milestone data in Hive
    │   │   ├── health_local_source.dart    # Growth, vaccinations, meds in Hive
    │   │   └── photo_local_source.dart     # Photo file management
    │   ├── remote/
    │   │   ├── supabase_service.dart       # Supabase client initialization
    │   │   └── sync_service.dart           # Local ↔ cloud sync logic
    │   └── repositories/
    │       ├── child_repository.dart       # Child data access (local + optional remote)
    │       ├── activity_repository.dart    # Activity log access
    │       ├── milestone_repository.dart   # Milestone data access
    │       └── health_repository.dart      # Health record access
    │
    ├── models/                            # Data models (freezed)
    │   ├── child.dart                     # Child profile model
    │   ├── activity.dart                  # Feed, sleep, diaper log model
    │   ├── milestone.dart                 # Milestone model (CDC + custom)
    │   ├── growth_entry.dart              # Height/weight/head measurement
    │   ├── vaccination.dart               # Vaccination record
    │   ├── medication.dart                # Medication record
    │   ├── medical_visit.dart             # Doctor visit record
    │   └── user.dart                      # Parent user model
    │
    ├── providers/                         # Riverpod providers
    │   ├── child_provider.dart            # Active child, child list
    │   ├── activity_provider.dart         # Today's activities, activity logging
    │   ├── milestone_provider.dart        # Milestone checklist, progress
    │   ├── health_provider.dart           # Growth, vaccinations, medications
    │   ├── auth_provider.dart             # Authentication state (optional)
    │   ├── sync_provider.dart             # Sync status (online/offline)
    │   └── theme_provider.dart            # Dark mode toggle
    │
    ├── features/                          # Feature screens
    │   ├── onboarding/
    │   │   ├── welcome_screen.dart        # Welcome / splash
    │   │   └── add_child_screen.dart      # Add first child form
    │   │
    │   ├── dashboard/
    │   │   ├── dashboard_screen.dart      # Home screen with child cards
    │   │   ├── widgets/
    │   │   │   ├── child_summary_card.dart # Quick summary per child
    │   │   │   ├── today_log_summary.dart  # Today's activity summary
    │   │   │   └── quick_log_buttons.dart  # Feed/Sleep/Diaper quick buttons
    │   │   └── dashboard_providers.dart    # Dashboard-specific providers
    │   │
    │   ├── logging/
    │   │   ├── feed_log_screen.dart        # Log feeding (breast/bottle/solid)
    │   │   ├── sleep_log_screen.dart       # Log sleep (start/stop timer)
    │   │   ├── diaper_log_screen.dart      # Log diaper (wet/dirty)
    │   │   └── widgets/
    │   │       ├── timer_widget.dart       # Start/stop timer for sleep/nursing
    │   │       └── amount_picker.dart      # Bottle amount picker
    │   │
    │   ├── milestones/
    │   │   ├── milestones_screen.dart      # Milestone checklist by age
    │   │   ├── milestone_detail_screen.dart # Individual milestone detail
    │   │   ├── add_custom_milestone_screen.dart
    │   │   └── widgets/
    │   │       ├── milestone_category_section.dart # Motor, Communication, etc.
    │   │       ├── milestone_tile.dart     # Single milestone checkbox
    │   │       └── milestone_progress_bar.dart # Category progress visualization
    │   │
    │   ├── health/
    │   │   ├── health_screen.dart          # Health tab container
    │   │   ├── growth_chart_screen.dart    # WHO/CDC percentile charts
    │   │   ├── vaccinations_screen.dart    # Vaccination schedule + log
    │   │   ├── medications_screen.dart     # Active medications list
    │   │   ├── visits_screen.dart          # Medical visit log
    │   │   ├── add_measurement_screen.dart # Add height/weight entry
    │   │   └── widgets/
    │   │       ├── percentile_chart.dart   # Growth chart with WHO curves
    │   │       ├── vaccination_tile.dart   # Single vaccine entry
    │   │       └── medication_card.dart    # Active medication card
    │   │
    │   ├── timeline/
    │   │   ├── timeline_screen.dart        # Chronological activity feed
    │   │   └── widgets/
    │   │       └── timeline_entry.dart     # Single timeline event
    │   │
    │   └── settings/
    │       ├── settings_screen.dart        # Settings hub
    │       ├── edit_child_screen.dart      # Edit child profile
    │       ├── premium_screen.dart         # Upgrade to Premium
    │       ├── co_parent_screen.dart       # Invite co-parent
    │       ├── data_screen.dart            # Export/delete data
    │       ├── privacy_screen.dart         # Privacy policy
    │       └── notifications_screen.dart   # Notification preferences
    │
    └── widgets/                           # Shared widgets
        ├── app_scaffold.dart              # Common scaffold with bottom nav
        ├── child_avatar.dart              # Child photo/initials circle
        ├── date_picker_field.dart          # Date input with picker
        ├── time_picker_field.dart          # Time input with picker
        ├── loading_indicator.dart          # Loading spinner
        ├── empty_state.dart               # Empty state with illustration
        ├── confirm_dialog.dart            # Double-confirmation dialog
        └── premium_badge.dart             # "Premium" feature indicator
```

---

## Database Schema

### Hive Boxes (Local Storage)

```
Box: 'children'
├── id (String, UUID)
├── name (String)
├── dateOfBirth (DateTime)
├── gender (String?, optional)
├── photoPath (String?, local file path)
├── createdAt (DateTime)
└── updatedAt (DateTime)

Box: 'activities'
├── id (String, UUID)
├── childId (String, FK → children)
├── type (String: 'feed_breast' | 'feed_bottle' | 'feed_solid' | 'sleep' | 'diaper_wet' | 'diaper_dirty' | 'diaper_both')
├── startTime (DateTime)
├── endTime (DateTime?, for sleep/nursing duration)
├── amount (double?, for bottle ml/oz)
├── side (String?, 'left'/'right' for breastfeeding)
├── notes (String?)
└── createdAt (DateTime)

Box: 'milestones'
├── id (String, UUID)
├── childId (String, FK → children)
├── cdcId (String?, CDC milestone identifier)
├── title (String)
├── category (String: 'motor' | 'communication' | 'cognitive' | 'social_emotional')
├── ageMonthsExpected (int, when typically achieved)
├── achievedDate (DateTime?)
├── photoPath (String?)
├── isCustom (bool)
└── notes (String?)

Box: 'growthEntries'
├── id (String, UUID)
├── childId (String, FK → children)
├── date (DateTime)
├── weightKg (double?)
├── heightCm (double?)
├── headCircumferenceCm (double?)
└── notes (String?)

Box: 'vaccinations'
├── id (String, UUID)
├── childId (String, FK → children)
├── name (String)
├── scheduledAgeMonths (int)
├── givenDate (DateTime?)
├── provider (String?)
├── status (String: 'scheduled' | 'given' | 'skipped' | 'delayed')
└── notes (String?)

Box: 'medications'
├── id (String, UUID)
├── childId (String, FK → children)
├── name (String)
├── dosage (String)
├── frequency (String)
├── startDate (DateTime)
├── endDate (DateTime?)
├── reminderEnabled (bool)
└── notes (String?)

Box: 'medicalVisits'
├── id (String, UUID)
├── childId (String, FK → children)
├── date (DateTime)
├── provider (String?)
├── reason (String)
├── notes (String?)
└── measurements (Map?, weight/height taken at visit)
```

### Supabase Tables (Cloud Sync, Premium Only)

Mirrors the Hive boxes with additional sync metadata:
- `sync_version` (int) for conflict resolution
- `last_synced_at` (timestamptz) for sync tracking
- Row-Level Security: users can only access their own children's data

---

## Key Architecture Decisions

### 1. Hive Over SQLite
Hive is faster for simple read/write operations, requires no native dependencies, and supports Dart-native serialization. KidPulse's data model is mostly flat (no complex joins needed), making NoSQL a natural fit.

### 2. Riverpod for State
Per CLAUDE.md mandatory rules. Riverpod provides compile-time safety, lazy loading, and clean dependency injection. Each feature has its own provider file.

### 3. Freezed for Models
All data models use `@freezed` annotation for:
- Immutability (prevents accidental mutation)
- `copyWith` for easy updates
- `fromJson`/`toJson` for serialization
- Pattern matching with union types

### 4. Repository Pattern
Repositories abstract data source (Hive vs Supabase). The UI layer never knows where data comes from. This makes adding cloud sync transparent to the presentation layer.

### 5. go_router for Navigation
Declarative routing with deep linking support (future: open milestone from push notification). Type-safe route parameters.

---

## Build Commands

```bash
# Get dependencies
flutter pub get

# Generate freezed/json_serializable code
dart run build_runner build

# Analyze code (strict mode)
dart analyze

# Run on device/simulator
flutter run
```
