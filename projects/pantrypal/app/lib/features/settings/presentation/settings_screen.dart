import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:pantrypal/core/constants/app_constants.dart';
import 'package:pantrypal/features/recipes/domain/dietary_tag.dart';
import 'package:pantrypal/features/settings/presentation/data_management_section.dart';
import 'package:pantrypal/shared/providers/database_provider.dart';
import 'package:pantrypal/shared/providers/preferences_providers.dart';
import 'package:share_plus/share_plus.dart';

class SettingsScreen extends ConsumerWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final preferences = ref.watch(preferencesProvider);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Settings'),
      ),
      body: ListView(
        children: [
          // Dietary preferences
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
            child: Text(
              'Dietary Preferences',
              style: theme.textTheme.titleSmall?.copyWith(
                fontWeight: FontWeight.w600,
                color: theme.colorScheme.primary,
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Wrap(
              spacing: 8,
              runSpacing: 4,
              children: DietaryTag.values.map((tag) {
                final isSelected =
                    preferences.dietaryFilters.contains(tag.name);
                return FilterChip(
                  label: Text(tag.label),
                  selected: isSelected,
                  onSelected: (_) {
                    ref
                        .read(preferencesProvider.notifier)
                        .toggleDietaryFilter(tag.name);
                  },
                );
              }).toList(),
            ),
          ),

          const Divider(height: 32),

          // Skill level
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
            child: Text(
              'Cooking Skill Level',
              style: theme.textTheme.titleSmall?.copyWith(
                fontWeight: FontWeight.w600,
                color: theme.colorScheme.primary,
              ),
            ),
          ),
          ...['beginner', 'intermediate', 'advanced'].map((level) {
            return RadioListTile<String>(
              value: level,
              groupValue: preferences.skillLevel,
              title: Text(level[0].toUpperCase() + level.substring(1)),
              onChanged: (value) {
                if (value != null) {
                  ref.read(preferencesProvider.notifier).setSkillLevel(value);
                }
              },
            );
          }),

          const Divider(height: 32),

          // Appearance
          SwitchListTile(
            title: const Text('Dark Mode'),
            subtitle: const Text('Switch between light and dark theme'),
            value: preferences.darkMode,
            onChanged: (_) {
              ref.read(preferencesProvider.notifier).toggleDarkMode();
            },
          ),

          const Divider(height: 32),

          // Data management
          const DataManagementSection(),

          const Divider(height: 32),

          // Links
          ListTile(
            leading: const Icon(Icons.privacy_tip_outlined),
            title: const Text('Privacy Policy'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.go('/settings/privacy'),
          ),
          ListTile(
            leading: const Icon(Icons.info_outlined),
            title: const Text('About'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.go('/settings/about'),
          ),

          const SizedBox(height: 32),
        ],
      ),
    );
  }
}
