import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../data/local/hive_service.dart';

final themeModeProvider =
    StateNotifierProvider<ThemeModeNotifier, ThemeMode>((ref) {
  return ThemeModeNotifier();
});

class ThemeModeNotifier extends StateNotifier<ThemeMode> {
  static const String _key = 'themeMode';

  ThemeModeNotifier() : super(_loadSavedTheme());

  static ThemeMode _loadSavedTheme() {
    final saved = HiveService.settings.get(_key) as String?;
    switch (saved) {
      case 'dark':
        return ThemeMode.dark;
      case 'light':
        return ThemeMode.light;
      default:
        return ThemeMode.system;
    }
  }

  Future<void> setThemeMode(ThemeMode mode) async {
    state = mode;
    final String value;
    switch (mode) {
      case ThemeMode.dark:
        value = 'dark';
      case ThemeMode.light:
        value = 'light';
      case ThemeMode.system:
        value = 'system';
    }
    await HiveService.settings.put(_key, value);
  }

  Future<void> toggle() async {
    switch (state) {
      case ThemeMode.system:
        await setThemeMode(ThemeMode.light);
      case ThemeMode.light:
        await setThemeMode(ThemeMode.dark);
      case ThemeMode.dark:
        await setThemeMode(ThemeMode.system);
    }
  }
}
