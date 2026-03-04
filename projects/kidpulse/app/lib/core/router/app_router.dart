import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../features/onboarding/welcome_screen.dart';
import '../../features/onboarding/add_child_screen.dart';
import '../../features/dashboard/dashboard_screen.dart';
import '../../features/logging/feed_log_screen.dart';
import '../../features/logging/sleep_log_screen.dart';
import '../../features/logging/diaper_log_screen.dart';
import '../../features/milestones/milestones_screen.dart';
import '../../features/milestones/add_custom_milestone_screen.dart';
import '../../features/health/health_screen.dart';
import '../../features/health/add_measurement_screen.dart';
import '../../features/timeline/timeline_screen.dart';
import '../../features/settings/settings_screen.dart';
import '../../features/settings/edit_child_screen.dart';
import '../../features/settings/data_screen.dart';
import '../../features/settings/privacy_screen.dart';
import '../../widgets/app_scaffold.dart';

class AppRoutes {
  static const String welcome = '/welcome';
  static const String addChild = '/add-child';
  static const String dashboard = '/dashboard';
  static const String feedLog = '/log/feed';
  static const String sleepLog = '/log/sleep';
  static const String diaperLog = '/log/diaper';
  static const String milestones = '/milestones';
  static const String addMilestone = '/milestones/add';
  static const String health = '/health';
  static const String addMeasurement = '/health/add-measurement';
  static const String timeline = '/timeline';
  static const String settings = '/settings';
  static const String editChild = '/settings/edit-child';
  static const String dataManagement = '/settings/data';
  static const String privacy = '/settings/privacy';
}

GoRouter createRouter({required bool hasChildren}) {
  return GoRouter(
    initialLocation: hasChildren ? AppRoutes.dashboard : AppRoutes.welcome,
    routes: [
      GoRoute(
        path: AppRoutes.welcome,
        builder: (context, state) => const WelcomeScreen(),
      ),
      GoRoute(
        path: AppRoutes.addChild,
        builder: (context, state) => const AddChildScreen(),
      ),
      // Main app with bottom navigation
      ShellRoute(
        builder: (context, state, child) => AppScaffold(child: child),
        routes: [
          GoRoute(
            path: AppRoutes.dashboard,
            pageBuilder: (context, state) => const NoTransitionPage(
              child: DashboardScreen(),
            ),
          ),
          GoRoute(
            path: AppRoutes.milestones,
            pageBuilder: (context, state) => const NoTransitionPage(
              child: MilestonesScreen(),
            ),
          ),
          GoRoute(
            path: AppRoutes.health,
            pageBuilder: (context, state) => const NoTransitionPage(
              child: HealthScreen(),
            ),
          ),
          GoRoute(
            path: AppRoutes.timeline,
            pageBuilder: (context, state) => const NoTransitionPage(
              child: TimelineScreen(),
            ),
          ),
          GoRoute(
            path: AppRoutes.settings,
            pageBuilder: (context, state) => const NoTransitionPage(
              child: SettingsScreen(),
            ),
          ),
        ],
      ),
      // Modal/overlay routes
      GoRoute(
        path: AppRoutes.feedLog,
        builder: (context, state) => const FeedLogScreen(),
      ),
      GoRoute(
        path: AppRoutes.sleepLog,
        builder: (context, state) => const SleepLogScreen(),
      ),
      GoRoute(
        path: AppRoutes.diaperLog,
        builder: (context, state) => const DiaperLogScreen(),
      ),
      GoRoute(
        path: AppRoutes.addMilestone,
        builder: (context, state) => const AddCustomMilestoneScreen(),
      ),
      GoRoute(
        path: AppRoutes.addMeasurement,
        builder: (context, state) => const AddMeasurementScreen(),
      ),
      GoRoute(
        path: AppRoutes.editChild,
        builder: (context, state) {
          final childId = state.uri.queryParameters['id'];
          return EditChildScreen(childId: childId);
        },
      ),
      GoRoute(
        path: AppRoutes.dataManagement,
        builder: (context, state) => const DataScreen(),
      ),
      GoRoute(
        path: AppRoutes.privacy,
        builder: (context, state) => const PrivacyScreen(),
      ),
    ],
  );
}
