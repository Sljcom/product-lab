import 'dart:convert';
import 'dart:io';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:path_provider/path_provider.dart';
import 'package:pantrypal/features/pantry/domain/pantry_item.dart';
import 'package:pantrypal/features/settings/domain/user_preferences.dart';

final localStoreProvider = Provider<LocalStore>((ref) {
  throw UnimplementedError('LocalStore must be initialized in main.dart');
});

class LocalStore {
  late final String _basePath;
  List<PantryItem> _pantryItems = [];
  UserPreferences _preferences = const UserPreferences();

  List<PantryItem> get pantryItems => List.unmodifiable(_pantryItems);
  UserPreferences get preferences => _preferences;

  Future<void> initialize() async {
    final directory = await getApplicationDocumentsDirectory();
    _basePath = directory.path;
    await _loadPantryItems();
    await _loadPreferences();
  }

  String get _pantryFilePath => '$_basePath/pantry_items.json';
  String get _prefsFilePath => '$_basePath/preferences.json';

  // --- Pantry Operations ---

  Future<void> _loadPantryItems() async {
    final file = File(_pantryFilePath);
    if (await file.exists()) {
      final jsonStr = await file.readAsString();
      final List<Object?> jsonList = jsonDecode(jsonStr) as List<Object?>;
      _pantryItems = jsonList
          .map((item) => PantryItem.fromJson(item as Map<String, Object?>))
          .toList();
    }
  }

  Future<void> _savePantryItems() async {
    final file = File(_pantryFilePath);
    final jsonStr = jsonEncode(_pantryItems.map((item) => item.toJson()).toList());
    await file.writeAsString(jsonStr);
  }

  Future<void> addPantryItem(PantryItem item) async {
    _pantryItems.add(item);
    await _savePantryItems();
  }

  Future<void> updatePantryItem(PantryItem item) async {
    final index = _pantryItems.indexWhere((i) => i.id == item.id);
    if (index != -1) {
      _pantryItems[index] = item;
      await _savePantryItems();
    }
  }

  Future<void> removePantryItem(String id) async {
    _pantryItems.removeWhere((i) => i.id == id);
    await _savePantryItems();
  }

  Future<void> clearPantry() async {
    _pantryItems.clear();
    await _savePantryItems();
  }

  // --- Preferences Operations ---

  Future<void> _loadPreferences() async {
    final file = File(_prefsFilePath);
    if (await file.exists()) {
      final jsonStr = await file.readAsString();
      final Map<String, Object?> json =
          jsonDecode(jsonStr) as Map<String, Object?>;
      _preferences = UserPreferences.fromJson(json);
    }
  }

  Future<void> savePreferences(UserPreferences prefs) async {
    _preferences = prefs;
    final file = File(_prefsFilePath);
    final jsonStr = jsonEncode(prefs.toJson());
    await file.writeAsString(jsonStr);
  }

  // --- Data Export ---

  Future<Map<String, Object?>> exportAllData() async {
    return {
      'exportDate': DateTime.now().toIso8601String(),
      'pantryItems': _pantryItems.map((i) => i.toJson()).toList(),
      'preferences': _preferences.toJson(),
    };
  }

  // --- Data Deletion ---

  Future<void> deleteAllData() async {
    _pantryItems.clear();
    _preferences = const UserPreferences();

    final pantryFile = File(_pantryFilePath);
    if (await pantryFile.exists()) await pantryFile.delete();

    final prefsFile = File(_prefsFilePath);
    if (await prefsFile.exists()) await prefsFile.delete();
  }
}
