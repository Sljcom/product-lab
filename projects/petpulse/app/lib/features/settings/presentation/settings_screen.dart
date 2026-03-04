import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_constants.dart';
import '../../../shared/providers/preferences_providers.dart';

class SettingsScreen extends ConsumerWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final isDark = ref.watch(darkModeProvider);
    final weightUnit = ref.watch(weightUnitProvider);

    return Scaffold(
      appBar: AppBar(title: const Text('Settings')),
      body: ListView(
        children: [
          // Appearance
          _SectionHeader(title: 'Appearance'),
          SwitchListTile(
            secondary: const Icon(Icons.dark_mode_outlined),
            title: const Text('Dark Mode'),
            value: isDark,
            onChanged: (value) async {
              ref.read(darkModeProvider.notifier).state = value;
              final repo = ref.read(preferencesRepositoryProvider);
              await repo.setDarkMode(value);
            },
          ),
          const Divider(indent: 16, endIndent: 16),

          // Units
          _SectionHeader(title: 'Units'),
          ListTile(
            leading: const Icon(Icons.monitor_weight_outlined),
            title: const Text('Weight Unit'),
            trailing: SegmentedButton<String>(
              segments: AppConstants.weightUnits
                  .map((u) => ButtonSegment(value: u, label: Text(u)))
                  .toList(),
              selected: {weightUnit},
              onSelectionChanged: (v) async {
                ref.read(weightUnitProvider.notifier).state = v.first;
                final repo = ref.read(preferencesRepositoryProvider);
                await repo.setWeightUnit(v.first);
              },
            ),
          ),
          const Divider(indent: 16, endIndent: 16),

          // Notifications
          _SectionHeader(title: 'Notifications'),
          ListTile(
            leading: const Icon(Icons.notifications_outlined),
            title: const Text('Notification Preferences'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.push('/settings/notifications'),
          ),
          const Divider(indent: 16, endIndent: 16),

          // Data
          _SectionHeader(title: 'Data & Privacy'),
          ListTile(
            leading: const Icon(Icons.storage_outlined),
            title: const Text('Data Management'),
            subtitle: const Text('Export or delete your data'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.push('/settings/data'),
          ),
          ListTile(
            leading: const Icon(Icons.privacy_tip_outlined),
            title: const Text('Privacy Policy'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.push('/settings/privacy'),
          ),
          const Divider(indent: 16, endIndent: 16),

          // About
          _SectionHeader(title: 'About'),
          ListTile(
            leading: const Icon(Icons.info_outline),
            title: const Text('About PetPulse'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.push('/settings/about'),
          ),
        ],
      ),
    );
  }
}

class _SectionHeader extends StatelessWidget {
  final String title;

  const _SectionHeader({required this.title});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 4),
      child: Text(
        title,
        style: Theme.of(context).textTheme.titleSmall?.copyWith(
              color: Theme.of(context).colorScheme.primary,
            ),
      ),
    );
  }
}
