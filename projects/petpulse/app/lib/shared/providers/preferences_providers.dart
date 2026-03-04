import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../features/settings/data/preferences_repository.dart';
import '../../features/settings/domain/user_preferences.dart';
import 'database_provider.dart';

final preferencesRepositoryProvider =
    Provider<PreferencesRepository>((ref) {
  return PreferencesRepository(ref.read(storageServiceProvider));
});

final preferencesProvider =
    FutureProvider<UserPreferences>((ref) async {
  final repo = ref.read(preferencesRepositoryProvider);
  return repo.get();
});

final darkModeProvider = StateProvider<bool>((ref) {
  final prefs = ref.watch(preferencesProvider);
  return prefs.whenOrNull(data: (p) => p.isDarkMode) ?? false;
});

final weightUnitProvider = StateProvider<String>((ref) {
  final prefs = ref.watch(preferencesProvider);
  return prefs.whenOrNull(data: (p) => p.weightUnit) ?? 'lbs';
});
