# Project Structure: PetPulse

> Architecture and directory layout
> **Date:** 2026-02-16 | **Phase:** 4 — Design & Feature Planning

---

## Architecture Overview

PetPulse follows a **feature-first architecture** with data/domain/presentation layers per feature, identical to PantryPal's Flutter architecture pattern.

### Data Flow

```
[User Action] → [Riverpod Notifier] → [Repository] → [Isar Database]
                       ↓
                 [UI Rebuilds]
```

For care card sharing:
```
[Pet Data (Isar)] → [CareCardService] → [HTML/Text generation] → [Share via URL/text]
```

---

## Directory Layout

```
projects/petpulse/app/
├── pubspec.yaml
├── analysis_options.yaml
├── assets/
│   ├── images/
│   │   ├── onboarding/
│   │   └── empty_states/
│   └── data/
│       └── common_vaccines.json       # Pre-populated vaccine lists by species
│
├── lib/
│   ├── main.dart                      # Entry point, Isar init, ProviderScope
│   ├── app.dart                       # MaterialApp, GoRouter, theme
│   │
│   ├── core/
│   │   ├── constants/
│   │   │   ├── app_constants.dart     # Free tier limits (1 pet), species list
│   │   │   └── common_vaccines.dart   # Pre-populated vaccine data by species
│   │   ├── theme/
│   │   │   ├── app_theme.dart         # Material 3 (warm blue/green palette)
│   │   │   └── app_colors.dart        # Color definitions
│   │   ├── utils/
│   │   │   ├── date_utils.dart        # Date formatting, "due in X days"
│   │   │   └── notification_utils.dart # Notification scheduling helpers
│   │   └── extensions/
│   │       └── context_extensions.dart
│   │
│   ├── features/
│   │   ├── onboarding/
│   │   │   └── presentation/
│   │   │       ├── onboarding_screen.dart
│   │   │       ├── welcome_page.dart
│   │   │       ├── add_first_pet_page.dart
│   │   │       └── setup_reminders_page.dart
│   │   │
│   │   ├── dashboard/
│   │   │   └── presentation/
│   │   │       ├── dashboard_screen.dart        # Main home — all pets grid
│   │   │       ├── pet_summary_card.dart         # Pet card with upcoming tasks
│   │   │       └── upcoming_tasks_section.dart   # Next meds, vet visits, vaccines
│   │   │
│   │   ├── pets/
│   │   │   ├── data/
│   │   │   │   └── pet_repository.dart           # CRUD for pets
│   │   │   ├── domain/
│   │   │   │   ├── pet.dart                      # Pet model (Isar collection)
│   │   │   │   └── species.dart                  # Species enum + custom
│   │   │   └── presentation/
│   │   │       ├── pet_detail_screen.dart         # Pet hub — all info sections
│   │   │       ├── add_edit_pet_screen.dart       # Pet form
│   │   │       └── pet_photo_section.dart         # Photo display + camera
│   │   │
│   │   ├── health_records/
│   │   │   ├── data/
│   │   │   │   └── health_record_repository.dart
│   │   │   ├── domain/
│   │   │   │   ├── health_record.dart            # Vaccination/note model
│   │   │   │   └── vaccine_type.dart             # Common vaccine definitions
│   │   │   └── presentation/
│   │   │       ├── health_records_screen.dart     # History timeline
│   │   │       └── add_health_record_sheet.dart   # Add vaccination/note
│   │   │
│   │   ├── medications/
│   │   │   ├── data/
│   │   │   │   └── medication_repository.dart
│   │   │   ├── domain/
│   │   │   │   ├── medication.dart               # Medication model
│   │   │   │   ├── medication_log.dart           # Dose given/missed record
│   │   │   │   └── medication_schedule.dart      # Frequency, time of day
│   │   │   └── presentation/
│   │   │       ├── medications_screen.dart        # List + adherence stats
│   │   │       ├── add_edit_medication_screen.dart
│   │   │       └── medication_confirm_sheet.dart  # "Mark as given" UI
│   │   │
│   │   ├── vet_visits/
│   │   │   ├── data/
│   │   │   │   └── vet_visit_repository.dart
│   │   │   ├── domain/
│   │   │   │   └── vet_visit.dart
│   │   │   └── presentation/
│   │   │       ├── vet_visits_screen.dart
│   │   │       ├── add_vet_visit_screen.dart
│   │   │       └── vet_prep_screen.dart           # Auto-generated summary
│   │   │
│   │   ├── weight/
│   │   │   ├── data/
│   │   │   │   └── weight_repository.dart
│   │   │   ├── domain/
│   │   │   │   └── weight_entry.dart
│   │   │   └── presentation/
│   │   │       ├── weight_log_screen.dart
│   │   │       ├── weight_chart.dart              # fl_chart line graph
│   │   │       └── add_weight_entry_sheet.dart
│   │   │
│   │   ├── feeding/
│   │   │   ├── data/
│   │   │   │   └── feeding_repository.dart
│   │   │   ├── domain/
│   │   │   │   ├── feeding_schedule.dart
│   │   │   │   └── feeding_log.dart               # Who fed, when
│   │   │   └── presentation/
│   │   │       ├── feeding_screen.dart
│   │   │       ├── add_feeding_schedule_sheet.dart
│   │   │       └── feeding_confirm_sheet.dart      # "Mark as fed by [name]"
│   │   │
│   │   ├── care_card/
│   │   │   ├── domain/
│   │   │   │   └── care_card_service.dart          # Generate care card content
│   │   │   └── presentation/
│   │   │       ├── care_card_preview_screen.dart
│   │   │       └── care_card_share_sheet.dart
│   │   │
│   │   └── settings/
│   │       ├── data/
│   │       │   └── preferences_repository.dart
│   │       ├── domain/
│   │       │   └── user_preferences.dart
│   │       └── presentation/
│   │           ├── settings_screen.dart
│   │           ├── notification_settings_screen.dart
│   │           ├── privacy_policy_screen.dart
│   │           ├── about_screen.dart
│   │           └── data_management_screen.dart    # Export, delete data
│   │
│   ├── shared/
│   │   ├── widgets/
│   │   │   ├── app_bottom_nav.dart               # Bottom nav (Dashboard, Pets, Settings)
│   │   │   ├── pet_avatar.dart                   # Circular pet photo with fallback
│   │   │   ├── task_badge.dart                   # "Due today" / "Overdue" badge
│   │   │   ├── empty_state.dart
│   │   │   └── loading_indicator.dart
│   │   ├── providers/
│   │   │   ├── pet_providers.dart
│   │   │   ├── medication_providers.dart
│   │   │   ├── health_record_providers.dart
│   │   │   ├── feeding_providers.dart
│   │   │   ├── weight_providers.dart
│   │   │   ├── vet_visit_providers.dart
│   │   │   ├── preferences_providers.dart
│   │   │   └── database_provider.dart
│   │   └── services/
│   │       └── notification_service.dart          # Centralized notification scheduling
│   │
│   └── routing/
│       └── app_router.dart
│
├── test/
│   ├── features/
│   │   ├── medications/
│   │   │   └── domain/
│   │   │       └── medication_schedule_test.dart
│   │   ├── vet_visits/
│   │   │   └── domain/
│   │   │       └── vet_prep_service_test.dart
│   │   └── care_card/
│   │       └── domain/
│   │           └── care_card_service_test.dart
│   └── core/
│       └── utils/
│           └── date_utils_test.dart
│
├── android/
├── ios/
└── .gitignore
```

---

## Data Models (Isar Collections)

### Pet
```dart
@collection
class Pet {
  Id id = Isar.autoIncrement;
  late String name;
  late String species;          // "dog", "cat", "reptile", custom text
  String? breed;
  DateTime? birthdate;
  String? photoPath;            // Local file path
  late DateTime createdAt;
  bool isArchived = false;      // For foster parent use case
}
```

### Medication
```dart
@collection
class Medication {
  Id id = Isar.autoIncrement;
  late int petId;               // FK to Pet
  late String name;             // "Insulin", "Heartworm"
  late String dosage;           // "2 units", "1 tablet"
  late String frequency;        // "daily", "twice_daily", "weekly", "monthly", "custom"
  late List<int> reminderHours; // [8, 20] for 8am and 8pm
  int? customIntervalDays;      // For "every X days"
  late DateTime startDate;
  DateTime? endDate;
  late bool isActive;
}
```

### MedicationLog
```dart
@collection
class MedicationLog {
  Id id = Isar.autoIncrement;
  late int medicationId;
  late DateTime scheduledTime;
  DateTime? givenTime;          // null = missed
  String? givenBy;              // Household member name
  late bool wasGiven;
}
```

### HealthRecord
```dart
@collection
class HealthRecord {
  Id id = Isar.autoIncrement;
  late int petId;
  late String type;             // "vaccination", "note"
  late String title;            // "Rabies Vaccine", "Limping on left leg"
  String? description;
  late DateTime date;
  DateTime? nextDueDate;        // For vaccinations
  String? vetClinic;
}
```

### WeightEntry
```dart
@collection
class WeightEntry {
  Id id = Isar.autoIncrement;
  late int petId;
  late double weight;
  late String unit;             // "lbs" or "kg"
  late DateTime date;
}
```

### FeedingSchedule
```dart
@collection
class FeedingSchedule {
  Id id = Isar.autoIncrement;
  late int petId;
  late String foodType;         // "Dry kibble", "Wet food", "Raw"
  late String amount;           // "1 cup", "1/2 can"
  late List<int> feedingHours;  // [7, 17] for 7am and 5pm
}
```

### FeedingLog
```dart
@collection
class FeedingLog {
  Id id = Isar.autoIncrement;
  late int petId;
  late DateTime fedAt;
  String? fedBy;                // Household member name
}
```

---

## Build Order (Phase 5)

1. **Project init** — flutter create, pubspec.yaml, analysis_options.yaml
2. **Core setup** — theme, constants, routing, Isar init, notification service
3. **Data layer** — All Isar models and repositories
4. **Pet feature** — Pet CRUD, dashboard, pet detail screen
5. **Medication feature** — Medication CRUD, reminders, confirmation flow
6. **Health records** — Vaccination records, health notes, timeline
7. **Vet visits** — Visit logging, vet prep summary generation
8. **Weight tracking** — Weight entries, chart with fl_chart
9. **Feeding** — Schedule setup, reminders, confirmation with "fed by" attribution
10. **Care card** — Generate shareable care card content, share via link/text
11. **Onboarding** — 3-screen flow
12. **Settings** — Preferences, notifications, privacy, data management
13. **Polish** — Empty states, error states, loading states, theming
14. **Testing** — Unit tests for medication scheduling, vet prep, care card generation

**Estimated: 7-10 development sessions**

---

## File Count Summary

| Category | Count |
|----------|-------|
| Dart source files (lib/) | ~55 |
| Test files | ~5 |
| Asset files | ~5 |
| Config files | ~4 |
| **Total** | **~69** |
