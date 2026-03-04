import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'app.dart';
import 'shared/providers/database_provider.dart';
import 'shared/services/json_storage_service.dart';
import 'shared/services/notification_service.dart';
import 'features/pets/data/pet_repository.dart';
import 'features/settings/data/preferences_repository.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // Initialize JSON storage
  final storageService = JsonStorageService();

  // Initialize notifications
  final notificationService = NotificationService();
  await notificationService.initialize();

  // Check onboarding status
  final prefsRepo = PreferencesRepository(storageService);
  final prefs = await prefsRepo.get();
  final petRepo = PetRepository(storageService);
  final petCount = await petRepo.count();
  final showOnboarding = petCount == 0 && !prefs.hasCompletedOnboarding;

  runApp(
    ProviderScope(
      overrides: [
        storageServiceProvider.overrideWithValue(storageService),
        notificationServiceProvider.overrideWithValue(notificationService),
      ],
      child: PetPulseApp(showOnboarding: showOnboarding),
    ),
  );
}
