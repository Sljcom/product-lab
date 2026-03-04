import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../shared/services/notification_service.dart';

class SetupRemindersPage extends ConsumerWidget {
  final VoidCallback onFinish;

  const SetupRemindersPage({super.key, required this.onFinish});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);

    return Padding(
      padding: const EdgeInsets.all(32),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(
            Icons.notifications_active_outlined,
            size: 64,
            color: theme.colorScheme.primary,
          ),
          const SizedBox(height: 16),
          Text(
            'Enable Reminders',
            style: theme.textTheme.headlineSmall?.copyWith(
              fontWeight: FontWeight.bold,
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 8),
          Text(
            'PetPulse can remind you about medications, feeding times, '
            'and vet appointments so you never miss a dose or meal.',
            style: theme.textTheme.bodyMedium?.copyWith(
              color: theme.colorScheme.onSurface.withOpacity(0.6),
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 32),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  _ReminderRow(
                    icon: Icons.medication,
                    title: 'Medication reminders',
                    subtitle: 'Never miss a dose',
                  ),
                  const Divider(),
                  _ReminderRow(
                    icon: Icons.restaurant,
                    title: 'Feeding reminders',
                    subtitle: 'On-time meals every day',
                  ),
                  const Divider(),
                  _ReminderRow(
                    icon: Icons.local_hospital,
                    title: 'Vet visit reminders',
                    subtitle: 'Upcoming appointment alerts',
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 32),
          FilledButton(
            onPressed: () async {
              final notifService = ref.read(notificationServiceProvider);
              await notifService.requestPermissions();
              onFinish();
            },
            style: FilledButton.styleFrom(
              minimumSize: const Size.fromHeight(48),
            ),
            child: const Text('Enable Notifications'),
          ),
          const SizedBox(height: 8),
          TextButton(
            onPressed: onFinish,
            child: const Text('Maybe later'),
          ),
        ],
      ),
    );
  }
}

class _ReminderRow extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;

  const _ReminderRow({
    required this.icon,
    required this.title,
    required this.subtitle,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        children: [
          Icon(icon, color: theme.colorScheme.primary),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: theme.textTheme.bodyMedium),
                Text(
                  subtitle,
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: theme.colorScheme.onSurface.withOpacity(0.5),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
