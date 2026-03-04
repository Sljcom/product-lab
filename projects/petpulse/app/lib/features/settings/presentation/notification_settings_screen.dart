import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../shared/providers/preferences_providers.dart';

class NotificationSettingsScreen extends ConsumerWidget {
  const NotificationSettingsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final prefsAsync = ref.watch(preferencesProvider);

    return Scaffold(
      appBar: AppBar(title: const Text('Notification Preferences')),
      body: prefsAsync.when(
        data: (prefs) {
          return ListView(
            children: [
              SwitchListTile(
                secondary: const Icon(Icons.medication_outlined),
                title: const Text('Medication Reminders'),
                subtitle: const Text('Get notified for medication doses'),
                value: prefs.medicationRemindersEnabled,
                onChanged: (value) async {
                  prefs.medicationRemindersEnabled = value;
                  final repo = ref.read(preferencesRepositoryProvider);
                  await repo.update(prefs);
                  ref.invalidate(preferencesProvider);
                },
              ),
              SwitchListTile(
                secondary: const Icon(Icons.restaurant_outlined),
                title: const Text('Feeding Reminders'),
                subtitle: const Text('Get notified at feeding times'),
                value: prefs.feedingRemindersEnabled,
                onChanged: (value) async {
                  prefs.feedingRemindersEnabled = value;
                  final repo = ref.read(preferencesRepositoryProvider);
                  await repo.update(prefs);
                  ref.invalidate(preferencesProvider);
                },
              ),
              SwitchListTile(
                secondary: const Icon(Icons.local_hospital_outlined),
                title: const Text('Vet Visit Reminders'),
                subtitle: const Text('Get notified before vet appointments'),
                value: prefs.vetRemindersEnabled,
                onChanged: (value) async {
                  prefs.vetRemindersEnabled = value;
                  final repo = ref.read(preferencesRepositoryProvider);
                  await repo.update(prefs);
                  ref.invalidate(preferencesProvider);
                },
              ),
            ],
          );
        },
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (e, _) => Center(child: Text('Error: $e')),
      ),
    );
  }
}
