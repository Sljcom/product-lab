import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:pantrypal/features/settings/domain/user_preferences.dart';
import 'package:pantrypal/shared/providers/database_provider.dart';

final preferencesProvider =
    StateNotifierProvider<PreferencesNotifier, UserPreferences>((ref) {
  final store = ref.watch(localStoreProvider);
  return PreferencesNotifier(store);
});

class PreferencesNotifier extends StateNotifier<UserPreferences> {
  final LocalStore _store;

  PreferencesNotifier(this._store) : super(_store.preferences);

  Future<void> setDietaryFilters(List<String> filters) async {
    state = state.copyWith(dietaryFilters: filters);
    await _store.savePreferences(state);
  }

  Future<void> toggleDietaryFilter(String filter) async {
    final current = List<String>.from(state.dietaryFilters);
    if (current.contains(filter)) {
      current.remove(filter);
    } else {
      current.add(filter);
    }
    state = state.copyWith(dietaryFilters: current);
    await _store.savePreferences(state);
  }

  Future<void> setSkillLevel(String level) async {
    state = state.copyWith(skillLevel: level);
    await _store.savePreferences(state);
  }

  Future<void> completeOnboarding() async {
    state = state.copyWith(onboardingComplete: true);
    await _store.savePreferences(state);
  }

  Future<void> toggleDarkMode() async {
    state = state.copyWith(darkMode: !state.darkMode);
    await _store.savePreferences(state);
  }
}
