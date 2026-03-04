import '../../../shared/services/json_storage_service.dart';
import '../domain/user_preferences.dart';

class PreferencesRepository {
  final JsonStorageService _storage;
  static const String _collection = 'user_preferences';

  PreferencesRepository(this._storage);

  Future<UserPreferences> get() async {
    final data = await _storage.readAll(_collection);
    if (data.isNotEmpty) {
      return UserPreferences.fromJson(data.first);
    }
    // First time: create default preferences
    const defaults = UserPreferences();
    await _storage.insert(_collection, defaults.toJson());
    return defaults;
  }

  Future<void> update(UserPreferences prefs) async {
    final data = await _storage.readAll(_collection);
    if (data.isEmpty) {
      await _storage.insert(_collection, prefs.toJson());
    } else {
      final existingId = data.first['id'] as int;
      await _storage.update(_collection, existingId, prefs.copyWith(id: existingId).toJson());
    }
  }

  Future<void> setOnboardingComplete() async {
    final prefs = await get();
    await update(prefs.copyWith(hasCompletedOnboarding: true));
  }

  Future<void> setDarkMode(bool enabled) async {
    final prefs = await get();
    await update(prefs.copyWith(isDarkMode: enabled));
  }

  Future<void> setWeightUnit(String unit) async {
    final prefs = await get();
    await update(prefs.copyWith(weightUnit: unit));
  }
}
