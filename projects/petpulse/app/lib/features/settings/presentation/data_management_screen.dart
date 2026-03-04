import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:path_provider/path_provider.dart';
import 'package:share_plus/share_plus.dart';

import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/database_provider.dart';
import '../../../shared/providers/pet_providers.dart';
import '../../../shared/providers/preferences_providers.dart';

class DataManagementScreen extends ConsumerWidget {
  const DataManagementScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(title: const Text('Data Management')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(Icons.download, color: theme.colorScheme.primary),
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
                    'Download all your pet data as a JSON file.',
                    style: theme.textTheme.bodySmall,
                  ),
                  const SizedBox(height: 12),
                  FilledButton.tonal(
                    onPressed: () => _exportData(context, ref),
                    child: const Text('Export All Data'),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          Card(
            color: theme.colorScheme.errorContainer.withOpacity(0.3),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(Icons.delete_forever, color: theme.colorScheme.error),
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
                    'Permanently delete all pets, health records, medications, '
                    'and settings. This action cannot be undone.',
                    style: theme.textTheme.bodySmall,
                  ),
                  const SizedBox(height: 12),
                  OutlinedButton(
                    onPressed: () => _deleteAllData(context, ref),
                    style: OutlinedButton.styleFrom(
                      foregroundColor: theme.colorScheme.error,
                      side: BorderSide(color: theme.colorScheme.error),
                    ),
                    child: const Text('Delete Everything'),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Future<void> _exportData(BuildContext context, WidgetRef ref) async {
    try {
      final storage = ref.read(storageServiceProvider);
      final allData = await storage.exportAllData();

      final exportData = {
        'exportDate': DateTime.now().toIso8601String(),
        'app': 'PetPulse',
        'version': '1.0.0',
        ...allData,
      };

      final jsonStr = const JsonEncoder.withIndent('  ').convert(exportData);
      final dir = await getTemporaryDirectory();
      final file = File(
        '${dir.path}/petpulse_export_${DateTime.now().millisecondsSinceEpoch}.json',
      );
      await file.writeAsString(jsonStr);

      await SharePlus.instance.share(ShareParams(
        files: [XFile(file.path)],
        subject: 'PetPulse Data Export',
      ));
    } catch (e) {
      if (context.mounted) {
        context.showSnackBar('Export failed: $e', isError: true);
      }
    }
  }

  Future<void> _deleteAllData(BuildContext context, WidgetRef ref) async {
    final confirm = await context.showConfirmDialog(
      title: 'Delete All Data?',
      message:
          'This will permanently delete all pets, records, medications, and settings. '
          'This cannot be undone. Consider exporting your data first.',
      confirmText: 'Delete Everything',
      isDestructive: true,
    );

    if (confirm != true) return;

    // Second confirmation
    final confirmAgain = await context.showConfirmDialog(
      title: 'Are you absolutely sure?',
      message: 'All your pet data will be permanently deleted.',
      confirmText: 'Yes, Delete All',
      isDestructive: true,
    );

    if (confirmAgain != true) return;

    try {
      final storage = ref.read(storageServiceProvider);
      await storage.deleteAllData();

      // Invalidate all providers to refresh UI
      ref.invalidate(allPetsProvider);
      ref.invalidate(preferencesProvider);

      if (context.mounted) {
        context.showSnackBar('All data deleted');
      }
    } catch (e) {
      if (context.mounted) {
        context.showSnackBar('Error deleting data: $e', isError: true);
      }
    }
  }
}
