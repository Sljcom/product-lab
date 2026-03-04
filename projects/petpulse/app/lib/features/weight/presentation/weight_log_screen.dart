import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/utils/date_utils.dart';
import '../../../shared/providers/weight_providers.dart';
import '../../../shared/widgets/empty_state.dart';
import '../../../shared/widgets/loading_indicator.dart';
import '../domain/weight_entry.dart';
import 'add_weight_entry_sheet.dart';
import 'weight_chart.dart';

class WeightLogScreen extends ConsumerWidget {
  final int petId;

  const WeightLogScreen({super.key, required this.petId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final entriesAsync = ref.watch(weightEntriesProvider(petId));
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(title: const Text('Weight Log')),
      body: entriesAsync.when(
        data: (entries) {
          if (entries.isEmpty) {
            return EmptyState(
              icon: Icons.monitor_weight_outlined,
              title: 'No weight entries',
              subtitle: 'Track your pet\'s weight over time.',
              actionLabel: 'Add Weight',
              onAction: () => _showAddSheet(context),
            );
          }

          return ListView(
            padding: const EdgeInsets.all(16),
            children: [
              if (entries.length >= 2) ...[
                SizedBox(
                  height: 200,
                  child: WeightChart(entries: entries),
                ),
                const SizedBox(height: 24),
              ],
              Text('History', style: theme.textTheme.titleSmall),
              const SizedBox(height: 8),
              ...entries.reversed.map(
                (entry) => _WeightEntryTile(entry: entry, ref: ref),
              ),
            ],
          );
        },
        loading: () => const LoadingIndicator(),
        error: (e, _) => Center(child: Text('Error: $e')),
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => _showAddSheet(context),
        icon: const Icon(Icons.add),
        label: const Text('Add Weight'),
      ),
    );
  }

  void _showAddSheet(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (context) => AddWeightEntrySheet(petId: petId),
    );
  }
}

class _WeightEntryTile extends StatelessWidget {
  final WeightEntry entry;
  final WidgetRef ref;

  const _WeightEntryTile({required this.entry, required this.ref});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(Icons.monitor_weight, color: theme.colorScheme.primary),
        title: Text(
          '${entry.weight} ${entry.unit}',
          style: theme.textTheme.titleSmall?.copyWith(
            fontWeight: FontWeight.w600,
          ),
        ),
        subtitle: Text(AppDateUtils.formatFull(entry.date)),
        trailing: IconButton(
          icon: Icon(Icons.delete_outline, color: theme.colorScheme.error),
          onPressed: () async {
            final repo = ref.read(weightRepositoryProvider);
            await repo.delete(entry.id);
          },
        ),
      ),
    );
  }
}
