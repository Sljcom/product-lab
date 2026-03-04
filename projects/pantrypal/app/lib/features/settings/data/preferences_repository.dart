import 'package:pantrypal/features/settings/domain/user_preferences.dart';
import 'package:pantrypal/shared/providers/database_provider.dart';

class PreferencesRepository {
  final LocalStore _store;

  PreferencesRepository(this._store);

  UserPreferences get() => _store.preferences;

  Future<void> save(UserPreferences prefs) => _store.savePreferences(prefs);
}
