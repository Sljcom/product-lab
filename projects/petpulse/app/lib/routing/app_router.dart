import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../features/dashboard/presentation/dashboard_screen.dart';
import '../features/onboarding/presentation/onboarding_screen.dart';
import '../features/pets/presentation/add_edit_pet_screen.dart';
import '../features/pets/presentation/pet_detail_screen.dart';
import '../features/health_records/presentation/health_records_screen.dart';
import '../features/health_records/presentation/add_health_record_sheet.dart';
import '../features/medications/presentation/medications_screen.dart';
import '../features/medications/presentation/add_edit_medication_screen.dart';
import '../features/vet_visits/presentation/vet_visits_screen.dart';
import '../features/vet_visits/presentation/add_vet_visit_screen.dart';
import '../features/vet_visits/presentation/vet_prep_screen.dart';
import '../features/weight/presentation/weight_log_screen.dart';
import '../features/feeding/presentation/feeding_screen.dart';
import '../features/care_card/presentation/care_card_preview_screen.dart';
import '../features/settings/presentation/settings_screen.dart';
import '../features/settings/presentation/notification_settings_screen.dart';
import '../features/settings/presentation/privacy_policy_screen.dart';
import '../features/settings/presentation/about_screen.dart';
import '../features/settings/presentation/data_management_screen.dart';
import '../shared/widgets/app_bottom_nav.dart';

final GlobalKey<NavigatorState> _rootNavigatorKey = GlobalKey<NavigatorState>();
final GlobalKey<NavigatorState> _shellNavigatorKey = GlobalKey<NavigatorState>();

GoRouter createAppRouter({bool showOnboarding = false}) {
  return GoRouter(
    navigatorKey: _rootNavigatorKey,
    initialLocation: showOnboarding ? '/onboarding' : '/dashboard',
    routes: [
      GoRoute(
        path: '/onboarding',
        builder: (context, state) => const OnboardingScreen(),
      ),
      ShellRoute(
        navigatorKey: _shellNavigatorKey,
        builder: (context, state, child) => AppBottomNav(child: child),
        routes: [
          GoRoute(
            path: '/dashboard',
            builder: (context, state) => const DashboardScreen(),
          ),
          GoRoute(
            path: '/settings',
            builder: (context, state) => const SettingsScreen(),
          ),
        ],
      ),
      // Pet routes
      GoRoute(
        path: '/pet/add',
        parentNavigatorKey: _rootNavigatorKey,
        builder: (context, state) => const AddEditPetScreen(),
      ),
      GoRoute(
        path: '/pet/:petId',
        parentNavigatorKey: _rootNavigatorKey,
        builder: (context, state) {
          final petId = int.parse(state.pathParameters['petId']!);
          return PetDetailScreen(petId: petId);
        },
        routes: [
          GoRoute(
            path: 'edit',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              return AddEditPetScreen(petId: petId);
            },
          ),
          GoRoute(
            path: 'health-records',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              return HealthRecordsScreen(petId: petId);
            },
          ),
          GoRoute(
            path: 'medications',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              return MedicationsScreen(petId: petId);
            },
          ),
          GoRoute(
            path: 'medication/add',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              return AddEditMedicationScreen(petId: petId);
            },
          ),
          GoRoute(
            path: 'medication/:medId/edit',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              final medId = int.parse(state.pathParameters['medId']!);
              return AddEditMedicationScreen(petId: petId, medicationId: medId);
            },
          ),
          GoRoute(
            path: 'vet-visits',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              return VetVisitsScreen(petId: petId);
            },
          ),
          GoRoute(
            path: 'vet-visit/add',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              return AddVetVisitScreen(petId: petId);
            },
          ),
          GoRoute(
            path: 'vet-prep',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              return VetPrepScreen(petId: petId);
            },
          ),
          GoRoute(
            path: 'weight',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              return WeightLogScreen(petId: petId);
            },
          ),
          GoRoute(
            path: 'feeding',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              return FeedingScreen(petId: petId);
            },
          ),
          GoRoute(
            path: 'care-card',
            parentNavigatorKey: _rootNavigatorKey,
            builder: (context, state) {
              final petId = int.parse(state.pathParameters['petId']!);
              return CareCardPreviewScreen(petId: petId);
            },
          ),
        ],
      ),
      // Settings sub-routes
      GoRoute(
        path: '/settings/notifications',
        parentNavigatorKey: _rootNavigatorKey,
        builder: (context, state) => const NotificationSettingsScreen(),
      ),
      GoRoute(
        path: '/settings/privacy',
        parentNavigatorKey: _rootNavigatorKey,
        builder: (context, state) => const PrivacyPolicyScreen(),
      ),
      GoRoute(
        path: '/settings/about',
        parentNavigatorKey: _rootNavigatorKey,
        builder: (context, state) => const AboutScreen(),
      ),
      GoRoute(
        path: '/settings/data',
        parentNavigatorKey: _rootNavigatorKey,
        builder: (context, state) => const DataManagementScreen(),
      ),
    ],
  );
}
