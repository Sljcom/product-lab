import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:share_plus/share_plus.dart';
import '../../core/extensions/context_extensions.dart';
import '../../core/utils/data_export.dart';
import '../../data/local/hive_service.dart';
import '../../providers/child_provider.dart';
import '../../widgets/confirm_dialog.dart';

class DataScreen extends ConsumerWidget {
  const DataScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Data Management'),
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          // Export section
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(Icons.download,
                          color: theme.colorScheme.primary),
                      const SizedBox(width: 8),
                      Text(
                        'Export Data',
                        style: theme.textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Text(
                    'Export all your data as a JSON file. Includes children, activities, milestones, health records, and more.',
                    style: theme.textTheme.bodySmall?.copyWith(
                      color: theme.colorScheme.onSurface
                          .withValues(alpha: 0.7),
                    ),
                  ),
                  const SizedBox(height: 16),
                  SizedBox(
                    width: double.infinity,
                    child: OutlinedButton.icon(
                      onPressed: () => _exportData(context),
                      icon: const Icon(Icons.file_download),
                      label: const Text('Export as JSON'),
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          // Delete section
          Card(
            color: theme.colorScheme.errorContainer.withValues(alpha: 0.3),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(Icons.delete_forever,
                          color: theme.colorScheme.error),
                      const SizedBox(width: 8),
                      Text(
                        'Delete All Data',
                        style: theme.textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.w600,
                          color: theme.colorScheme.error,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Text(
                    'Permanently delete all data from this device. This includes all children, activities, milestones, health records, and settings. This action cannot be undone.',
                    style: theme.textTheme.bodySmall?.copyWith(
                      color: theme.colorScheme.onSurface
                          .withValues(alpha: 0.7),
                    ),
                  ),
                  const SizedBox(height: 16),
                  SizedBox(
                    width: double.infinity,
                    child: OutlinedButton.icon(
                      onPressed: () => _deleteAllData(context, ref),
                      icon: const Icon(Icons.delete_forever),
                      label: const Text('Delete Everything'),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: theme.colorScheme.error,
                        side: BorderSide(color: theme.colorScheme.error),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Future<void> _exportData(BuildContext context) async {
    try {
      final json = DataExporter.exportAsJson();
      await SharePlus.instance.share(
        ShareParams(text: json, subject: 'KidPulse Data Export'),
      );
    } catch (e) {
      if (context.mounted) {
        context.showSnackBar('Failed to export: $e', isError: true);
      }
    }
  }

  Future<void> _deleteAllData(BuildContext context, WidgetRef ref) async {
    final confirmed = await ConfirmDialog.show(
      context,
      title: 'Delete All Data?',
      message:
          'This will permanently delete ALL data from this device. This cannot be undone.',
      confirmText: 'Delete',
      isDestructive: true,
    );

    if (confirmed != true) return;

    final doubleConfirmed = await ConfirmDialog.show(
      context,
      title: 'Are you absolutely sure?',
      message:
          'Every child, milestone, activity, and health record will be permanently erased.',
      confirmText: 'Yes, Delete Everything',
      isDestructive: true,
    );

    if (doubleConfirmed != true) return;

    await HiveService.clearAll();
    ref.read(childListProvider.notifier).refresh();

    if (context.mounted) {
      context.showSnackBar('All data deleted');
    }
  }
}
