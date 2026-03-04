import 'package:flutter/material.dart';

class PrivacyPolicyScreen extends StatelessWidget {
  const PrivacyPolicyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(title: const Text('Privacy Policy')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Text('Privacy Policy', style: theme.textTheme.headlineSmall),
          const SizedBox(height: 4),
          Text(
            'Last updated: February 2026',
            style: theme.textTheme.bodySmall?.copyWith(
              color: theme.colorScheme.onSurface.withOpacity(0.5),
            ),
          ),
          const SizedBox(height: 16),

          _PolicySection(
            title: 'Data Storage',
            body: 'PetPulse stores all your data locally on your device. We do not '
                'collect, transmit, or store any of your data on external servers. '
                'Your pet records, health data, medications, and photos remain '
                'entirely on your phone.',
          ),

          _PolicySection(
            title: 'What Data We Collect',
            body: 'PetPulse only stores the data you enter:\n'
                '• Pet profiles (names, species, breed, photos)\n'
                '• Health records (vaccinations, vet visits, notes)\n'
                '• Medication schedules and logs\n'
                '• Weight entries\n'
                '• Feeding schedules and logs\n'
                '• App preferences (theme, units, notification settings)\n\n'
                'We do not collect analytics, usage data, or any personal '
                'information beyond what you explicitly enter.',
          ),

          _PolicySection(
            title: 'Notifications',
            body: 'PetPulse uses local notifications to remind you about medications, '
                'feeding times, and vet appointments. All notifications are scheduled '
                'on your device — no data is sent to any server.',
          ),

          _PolicySection(
            title: 'Photos',
            body: 'Pet photos are stored in the app\'s local directory on your device. '
                'They are not uploaded to any server or shared with anyone unless you '
                'explicitly choose to share via the care card feature.',
          ),

          _PolicySection(
            title: 'Care Cards',
            body: 'When you share a care card, you choose how to share it (text, email, '
                'etc.). PetPulse generates the content locally — we do not host or '
                'store shared care cards.',
          ),

          _PolicySection(
            title: 'Third-Party Services',
            body: 'PetPulse does not use any third-party analytics, tracking, or '
                'advertising services. We do not sell or share your data with anyone.',
          ),

          _PolicySection(
            title: 'Your Rights',
            body: 'You can:\n'
                '• Export all your data at any time (Settings > Data Management)\n'
                '• Delete all your data at any time (Settings > Data Management)\n'
                '• Control notification permissions via your device settings',
          ),

          _PolicySection(
            title: 'Contact',
            body: 'For questions about this privacy policy, contact us at '
                'privacy@petpulse.app.',
          ),
        ],
      ),
    );
  }
}

class _PolicySection extends StatelessWidget {
  final String title;
  final String body;

  const _PolicySection({required this.title, required this.body});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Padding(
      padding: const EdgeInsets.only(bottom: 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: theme.textTheme.titleSmall?.copyWith(
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(height: 4),
          Text(body, style: theme.textTheme.bodyMedium),
        ],
      ),
    );
  }
}
