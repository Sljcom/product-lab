import 'package:flutter/material.dart';
import 'package:share_plus/share_plus.dart';

class CareCardShareSheet extends StatelessWidget {
  final String shareText;

  const CareCardShareSheet({super.key, required this.shareText});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text('Share Care Card', style: theme.textTheme.titleLarge),
          const SizedBox(height: 16),
          FilledButton.icon(
            onPressed: () {
              SharePlus.instance.share(ShareParams(text: shareText));
              Navigator.of(context).pop();
            },
            icon: const Icon(Icons.share),
            label: const Text('Share as Text'),
          ),
          const SizedBox(height: 8),
          OutlinedButton.icon(
            onPressed: () {
              SharePlus.instance.share(ShareParams(
                text: shareText,
                subject: 'Pet Care Card',
              ));
              Navigator.of(context).pop();
            },
            icon: const Icon(Icons.email_outlined),
            label: const Text('Share via Email'),
          ),
        ],
      ),
    );
  }
}
