import 'package:flutter/material.dart';

class PrivacyScreen extends StatelessWidget {
  const PrivacyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Privacy Policy'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Privacy Policy',
              style: theme.textTheme.headlineSmall?.copyWith(
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              'Last updated: February 2026',
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurface.withValues(alpha: 0.5),
              ),
            ),
            const SizedBox(height: 24),
            _Section(
              title: 'Our Promise',
              content:
                  'KidPulse is built with privacy as a core principle. Your child\'s data belongs to you and stays on your device by default. We believe tracking your child\'s development should not require sharing their information with anyone.',
            ),
            _Section(
              title: 'What Data We Collect',
              content:
                  'By default, KidPulse collects NO data. All information you enter (child profiles, milestones, activities, health records) is stored locally on your device only.\n\n'
                  'If you choose to enable cloud sync (Premium feature), the following data is stored on our servers:\n'
                  '- Child profile information (name, date of birth)\n'
                  '- Activity logs (feeding, sleep, diaper data)\n'
                  '- Milestone records\n'
                  '- Health records (growth, vaccinations, medications, visits)\n\n'
                  'We do NOT collect:\n'
                  '- Location data\n'
                  '- Contact information beyond your email\n'
                  '- Browsing history or usage analytics\n'
                  '- Data from other apps on your device',
            ),
            _Section(
              title: 'How We Store Data',
              content:
                  'Local data: Stored in encrypted local storage on your device. Only accessible within the KidPulse app.\n\n'
                  'Cloud data (Premium): Stored in a secure PostgreSQL database with row-level security. Data is encrypted in transit (TLS/HTTPS) and at rest. Each user can only access their own data.',
            ),
            _Section(
              title: 'Data Sharing',
              content:
                  'We NEVER sell, rent, or share your data with third parties. Your data is used solely to provide the KidPulse service to you.\n\n'
                  'If you use the co-parent sync feature, data is shared only with the co-parent you explicitly invite. If you use milestone card sharing, only the specific milestone information and photo you choose to share is transmitted.',
            ),
            _Section(
              title: 'Your Rights',
              content:
                  'You have the right to:\n'
                  '- Export all your data at any time (Settings > Data > Export)\n'
                  '- Delete all your data at any time (Settings > Data > Delete)\n'
                  '- Delete individual children and their data\n'
                  '- Revoke cloud sync and remove server-side data\n'
                  '- Use the app without creating an account',
            ),
            _Section(
              title: 'Children\'s Privacy (COPPA)',
              content:
                  'KidPulse is designed for parents to use, not children. We do not collect information directly from children. All data is entered and managed by the parent or guardian. The app does not contain any child-directed advertising or social features.',
            ),
            _Section(
              title: 'Analytics & Tracking',
              content:
                  'KidPulse does NOT include any analytics, tracking, or advertising SDKs. We do not use cookies. We do not track your usage patterns.',
            ),
            _Section(
              title: 'Contact',
              content:
                  'For privacy questions or concerns, contact us at privacy@kidpulse.app',
            ),
            const SizedBox(height: 32),
          ],
        ),
      ),
    );
  }
}

class _Section extends StatelessWidget {
  final String title;
  final String content;

  const _Section({
    required this.title,
    required this.content,
  });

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
              height: 1.5,
            ),
          ),
        ],
      ),
    );
  }
}
