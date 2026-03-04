# PetPulse

> A unified pet health & care dashboard for multi-pet households — health records, medications, vet visits, feeding schedules, and shareable pet sitter care cards, all in one beautiful app.

## Status
- [x] Phase 1: Ideation — Score 8/10 (Cycle 5)
- [x] Phase 2: Market Research — PASS
- [x] Phase 3: Persona Testing — PASS (3/5 would pay, 5/5 would use)
- [x] Phase 4: Design & Features — PASS (all 4 output files complete, all gate criteria met)
- [x] Selection Gate — WINNER (8.50 vs PantryPal 7.28) → see `research/SELECTION-COMPARISON-CYCLE5B.md`
- [x] Phase 5: Development — COMPLETE (76 source + 3 test = 79 Dart files)
- [x] Phase 6: Review — COMPLETE (5/5 personas pass, 12/12 features verified, 3 bugs to fix pre-launch — see REVIEW.md)

## Phase 5 Development Progress

### Completed Build Steps
- [x] Step 1: Project init — pubspec.yaml, analysis_options.yaml, .gitignore
- [x] Step 2: Core setup — theme, colors, constants, routing, main.dart, app.dart
- [x] Step 3: Data layer — 9 Isar models (Pet, Medication, MedicationLog, HealthRecord, VetVisit, WeightEntry, FeedingSchedule, FeedingLog, UserPreferences)
- [x] Step 4: Pet feature — Pet CRUD, dashboard, pet detail screen, photo section, species enum
- [x] Step 5: Medication feature — Medication list, add/edit form, confirm sheet, adherence tracking
- [x] Step 6: Health records — Vaccination records, health notes, timeline, vaccine presets
- [x] Step 7: Vet visits — Visit logging, vet prep summary generation, shareable text
- [x] Step 8: Weight tracking — Weight entries, fl_chart line graph, add entry sheet
- [x] Step 9: Feeding — Schedule setup, feeding times, "fed by" attribution, confirm sheet
- [x] Step 10: Care card — Care card service, preview screen, share as text
- [x] Step 11: Onboarding — 3-screen flow (welcome, add first pet, enable reminders)
- [x] Step 12: Settings — Dark mode, weight units, notification settings, privacy policy, about, data management (export + delete)
- [x] Step 13: Polish — All screens have empty states, loading indicators, error handling, consistent theming
- [x] Step 14: Testing — 3 test files: date_utils_test, medication_schedule_test, care_card_service_test

### File Count: 79 Dart files (76 source + 3 tests)
- Core: 8 files (theme, constants, utils, extensions)
- Domain models: 11 files (9 Isar collections + species enum + medication schedule)
- Repositories: 7 files
- Providers: 8 files
- Services: 1 file (notification service)
- Shared widgets: 5 files
- Screens: 33 files (across 10 feature modules)
- Routing: 1 file
- Entry points: 2 files (main.dart, app.dart)

### How to Run
```bash
cd projects/petpulse/app
flutter pub get
flutter pub run build_runner build --delete-conflicting-outputs  # Generate Isar schemas
flutter run
```

### Environment Variables
None — offline-first, no external services needed for MVP.

## Phase 4 Deliverables
- `FEATURES.md` — 12 Must Have, 5 Should Have, 5 Could Have, 9 Won't Have Yet
- `USER-FLOW.md` — 7 user flows, 21 screens
- `TECH-STACK.md` — Flutter + Isar + Riverpod + GoRouter + fl_chart, $124 startup
- `STRUCTURE.md` — ~69 files, feature-based architecture, 7 Isar models, 14-step build order

## Problem
Pet health records are scattered across vet offices, paper files, email confirmations, and memory. Medication schedules get forgotten. Vaccination dates expire without notice. Multi-pet households juggle even more complexity. Smart pet devices each have their own app — "app fatigue" is real. No single app gives a holistic view of ALL your pets' health and care.

## Solution
PetPulse is one dashboard for all your pets. Track health records, medication reminders, vet appointments, weight/activity, feeding schedules, behavioral notes, and photo timelines. Generate vet visit prep summaries. Share care cards with pet sitters via link (no app install needed). Family sharing for multiple household caretakers.

## Target Audience
- 86.9M US pet households (67% of all households)
- Multi-pet households (35%+ of pet owners) have the strongest pain point
- Pet parents spending $1,533/dog, $1,149/cat annually
- Reddit: r/dogs (5M+), r/cats (4.8M+), r/pets (1.6M+)

## Key Differentiators
1. **Multi-pet first** — dashboard shows all pets at a glance
2. **All-in-one care** — health records + meds + vet + feeding + weight + behavior + photos
3. **Vet visit prep** — auto-generated summary to share with your vet
4. **Pet sitter care card** — shareable link, no app install needed
5. **Family sharing** — multiple caretakers manage same pets
6. **Standalone** — works without vet integration
7. **Modern UI** — premium feel for a premium audience

## Tech Stack
Flutter (Dart) — native iOS + Android

## Budget
- **Startup cost:** $0-15 (App store fees + domain)
- **Monthly infrastructure:** $0-40 at 10K users
