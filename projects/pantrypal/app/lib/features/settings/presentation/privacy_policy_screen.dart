import 'package:flutter/material.dart';

class PrivacyPolicyScreen extends StatelessWidget {
  const PrivacyPolicyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Privacy Policy'),
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Text(
            'Privacy Policy',
            style: theme.textTheme.headlineSmall?.copyWith(
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            'Last updated: February 2026',
            style: theme.textTheme.bodySmall?.copyWith(
              color: theme.colorScheme.onSurfaceVariant,
            ),
          ),
          const SizedBox(height: 24),
          _Section(
            title: 'What Data We Collect',
            content:
                'PantryPal stores the following data locally on your device:\n'
                '- Your pantry items (ingredient names, categories, expiry dates)\n'
                '- Your dietary preferences\n'
                '- Your cooking skill level\n'
                '- App settings (dark mode, onboarding status)\n\n'
                'We do NOT collect, transmit, or store any data on external servers. '
                'All data stays on your device.',
          ),
          _Section(
            title: 'How Data Is Stored',
            content:
                'All data is stored in JSON files within your device\'s application '
                'documents directory. This data is only accessible to PantryPal and '
                'is not shared with any third parties.',
          ),
          _Section(
            title: 'Analytics & Tracking',
            content:
                'PantryPal does not use any analytics, tracking, or advertising SDKs. '
                'We do not track your usage, browsing habits, or any other behavior.',
          ),
          _Section(
            title: 'Cookies',
            content:
                'PantryPal is a mobile app and does not use cookies.',
          ),
          _Section(
            title: 'Third-Party Services',
            content:
                'PantryPal does not connect to any third-party services. '
                'All recipe and substitution data is bundled with the app.',
          ),
          _Section(
            title: 'Data Export',
            content:
                'You can export all your data at any time from Settings > Export My Data. '
                'Your data will be exported as a JSON file that you can save or share.',
          ),
          _Section(
            title: 'Data Deletion',
            content:
                'You can delete all your data at any time from Settings > Clear All Data. '
                'Alternatively, uninstalling the app will remove all data from your device.',
          ),
          _Section(
            title: 'Changes to This Policy',
            content:
                'If we make changes to this privacy policy, we will update the "Last updated" '
                'date at the top of this page.',
          ),
          _Section(
            title: 'Contact',
            content:
                'If you have questions about this privacy policy, please contact us at '
                'pantrypal@example.com.',
          ),
          const SizedBox(height: 32),
        ],
      ),
    );
  }
}

class _Section extends StatelessWidget {
  final String title;
  final String content;

  const _Section({required this.title, required this.content});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Padding(
      padding: const EdgeInsets.only(bottom: 20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: theme.textTheme.titleMedium?.copyWith(
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            content,
            style: theme.textTheme.bodyMedium?.copyWith(
              color: theme.colorScheme.onSurfaceVariant,
              height: 1.5,
            ),
          ),
        ],
      ),
    );
  }
}
