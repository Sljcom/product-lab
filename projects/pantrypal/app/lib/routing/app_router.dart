import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:pantrypal/features/onboarding/presentation/onboarding_screen.dart';
import 'package:pantrypal/features/pantry/presentation/pantry_screen.dart';
import 'package:pantrypal/features/recipes/presentation/recipe_detail_screen.dart';
import 'package:pantrypal/features/recipes/presentation/recipes_screen.dart';
import 'package:pantrypal/features/settings/presentation/about_screen.dart';
import 'package:pantrypal/features/settings/presentation/privacy_policy_screen.dart';
import 'package:pantrypal/features/settings/presentation/settings_screen.dart';
import 'package:pantrypal/shared/providers/preferences_providers.dart';
import 'package:pantrypal/shared/widgets/app_bottom_nav.dart';

final appRouterProvider = Provider<GoRouter>((ref) {
  final preferences = ref.watch(preferencesProvider);

  return GoRouter(
    initialLocation: preferences.onboardingComplete ? '/recipes' : '/onboarding',
    routes: [
      GoRoute(
        path: '/onboarding',
        builder: (context, state) => const OnboardingScreen(),
      ),
      ShellRoute(
        builder: (context, state, child) => AppShell(child: child),
        routes: [
          GoRoute(
            path: '/pantry',
            builder: (context, state) => const PantryScreen(),
          ),
          GoRoute(
            path: '/recipes',
            builder: (context, state) => const RecipesScreen(),
            routes: [
              GoRoute(
                path: ':id',
                builder: (context, state) {
                  final id = state.pathParameters['id']!;
                  return RecipeDetailScreen(recipeId: id);
                },
              ),
            ],
          ),
          GoRoute(
            path: '/settings',
            builder: (context, state) => const SettingsScreen(),
            routes: [
              GoRoute(
                path: 'privacy',
                builder: (context, state) => const PrivacyPolicyScreen(),
              ),
              GoRoute(
                path: 'about',
                builder: (context, state) => const AboutScreen(),
              ),
            ],
          ),
        ],
      ),
    ],
  );
});
