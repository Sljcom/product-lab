# KidPulse

> A privacy-first family milestone & activity tracker that unifies child development tracking from birth to age 12 — replacing scattered baby apps, pediatrician spreadsheets, and paper records.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development
- [x] Phase 6: Review

### Phase 5 — Feature Checklist
- [x] Child Profile Management (create, edit, delete, multi-child)
- [x] Multi-Child Dashboard with quick summary
- [x] Age-Adaptive UI (infant/toddler/preschool/school-age detection)
- [x] Feeding Tracker (breast, bottle, solid food)
- [x] Sleep Tracker (timer + manual entry)
- [x] Diaper Tracker (wet/dirty/both, one-tap)
- [x] Quick Log Buttons on dashboard
- [x] CDC-Based Milestone Checklists (150+ milestones, 10 age windows)
- [x] Custom Milestones (add your own)
- [x] Milestone Progress Visualization (per category)
- [x] Growth Charts (height, weight, head circumference)
- [x] Vaccination Tracker (CDC schedule, 33 vaccines)
- [x] Medical Visit Log
- [x] Medication Tracker
- [x] Local-First Storage (Hive NoSQL)
- [x] Data Export (JSON)
- [x] Delete Child/All Data (double confirmation)
- [x] Timeline (unified activity + milestone feed)
- [x] Privacy Policy page
- [x] Dark Mode (system/light/dark)
- [x] Settings screen with full controls

## Problem
Parents juggle baby tracking apps (Huckleberry, Glow Baby) for newborns, separate growth chart apps, immunization records from the pediatrician, school activity calendars, and scattered notes about milestones. Most baby apps become useless after age 1. Co-parenting households need shared access. Grandparents want updates without social media.

## Solution
KidPulse is a single Flutter app that tracks milestones, growth, medical records, activities, and daily routines from birth to age 12. Multi-child support, co-parent mode, and shareable milestone cards for family. Privacy-first with local storage and optional cloud sync.

## Target Audience
Parents of children 0-12. 3.6M births/year in the US. 72% of parents use at least one digital parenting tool. Parenting app market projected to reach $5.5B by 2034 (CAGR 20.37%).

## Key Differentiator
- **Birth to 12**: Not just a baby tracker — features evolve as the child grows
- **Multi-child dashboard**: Most apps are single-child focused
- **Co-parent mode**: Both parents see the same data in real-time
- **Shareable milestone cards**: Private sharing with grandparents (not social media)
- **Privacy-first**: Local storage by default, COPPA-compliant

## Quick Start

### Prerequisites
- Flutter 3.x installed
- iOS Simulator or Android Emulator (or physical device)

### Setup
```bash
cd projects/kidpulse/app

# Install dependencies
flutter pub get

# Generate Hive adapters and JSON serialization
dart run build_runner build --delete-conflicting-outputs

# Run on device/simulator
flutter run
```

### Environment Variables (Optional)
Only needed for cloud sync features (Premium):
```bash
cp .env.example .env
# Edit .env with your Supabase and RevenueCat keys
```

### Verify Code
```bash
# Type checking
dart analyze

# Format code
dart format lib/
```

## Tech Stack
- **Framework:** Flutter 3.x (iOS + Android)
- **Language:** Dart (strict mode)
- **State Management:** Riverpod
- **Local Storage:** Hive (NoSQL)
- **Cloud Database:** Supabase (optional, Premium only)
- **Navigation:** go_router
- **Charts:** fl_chart
- **Theming:** Material 3

## Architecture
Feature-first with clean layering:
```
lib/
├── main.dart          # Entry point
├── app.dart           # MaterialApp + router + theme
├── core/              # Theme, router, constants, extensions, utils
├── data/              # Hive service, local sources, repositories
├── models/            # Data models (Child, Activity, Milestone, etc.)
├── providers/         # Riverpod state management
├── features/          # Feature screens (dashboard, logging, milestones, health, timeline, settings)
└── widgets/           # Shared widgets
```

## Deployment

See `REVIEW.md` for full deployment instructions. Quick reference:

```bash
cd projects/kidpulse/app
flutter pub get
dart run build_runner build --delete-conflicting-outputs
dart analyze
flutter run                      # Test on device/simulator
flutter build ios --release      # iOS release build
flutter build appbundle --release # Android release build
```

**Estimated Year 1 Cost:** $124 (Apple $99/yr + Google $25 one-time)

## Project Files
| File | Purpose |
|------|---------|
| `MARKET-ANALYSIS.md` | Competitor analysis, market size, differentiation |
| `MONETIZATION.md` | Revenue model, cost analysis, projections |
| `PERSONAS.md` | 5 user personas with simulated journeys |
| `FEATURES.md` | MoSCoW feature list with tier mapping |
| `USER-FLOW.md` | 20-screen user journey |
| `TECH-STACK.md` | Technology choices and rationale |
| `STRUCTURE.md` | Project architecture and directory layout |
| `REVIEW.md` | Phase 6 self-review, persona walkthroughs, security audit, known issues |
