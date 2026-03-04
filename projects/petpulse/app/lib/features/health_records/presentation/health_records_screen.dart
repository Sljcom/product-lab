import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/utils/date_utils.dart';
import '../../../shared/providers/health_record_providers.dart';
import '../../../shared/widgets/empty_state.dart';
import '../../../shared/widgets/loading_indicator.dart';
import '../../../shared/widgets/task_badge.dart';
import '../domain/health_record.dart';
import 'add_health_record_sheet.dart';

class HealthRecordsScreen extends ConsumerWidget {
  final int petId;

  const HealthRecordsScreen({super.key, required this.petId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final recordsAsync = ref.watch(healthRecordsForPetProvider(petId));
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Health Records'),
      ),
      body: recordsAsync.when(
        data: (records) {
          if (records.isEmpty) {
            return EmptyState(
              icon: Icons.vaccines_outlined,
              title: 'No health records',
              subtitle: 'Track vaccinations and health notes here.',
              actionLabel: 'Add Record',
              onAction: () => _showAddSheet(context),
            );
          }

          return ListView.builder(
            padding: const EdgeInsets.all(16),
            itemCount: records.length,
            itemBuilder: (context, index) {
              final record = records[index];
              return _HealthRecordCard(record: record);
            },
          );
        },
        loading: () => const LoadingIndicator(),
        error: (e, _) => Center(child: Text('Error: $e')),
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => _showAddSheet(context),
        icon: const Icon(Icons.add),
        label: const Text('Add Record'),
      ),
    );
  }

  void _showAddSheet(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (context) => AddHealthRecordSheet(petId: petId),
    );
  }
}

class _HealthRecordCard extends StatelessWidget {
  final HealthRecord record;

  const _HealthRecordCard({required this.record});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isVaccination = record.type == 'vaccination';

    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(
                  isVaccination ? Icons.vaccines : Icons.note_alt_outlined,
                  color: theme.colorScheme.primary,
                  size: 20,
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    record.title,
                    style: theme.textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
                if (record.nextDueDate != null)
                  TaskBadge(
                    type: AppDateUtils.isOverdue(record.nextDueDate!)
                        ? TaskBadgeType.overdue
                        : AppDateUtils.isDueToday(record.nextDueDate!)
                            ? TaskBadgeType.dueToday
                            : TaskBadgeType.upcoming,
                  ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              AppDateUtils.formatFull(record.date),
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurface.withOpacity(0.6),
              ),
            ),
            if (record.description != null && record.description!.isNotEmpty) ...[
              const SizedBox(height: 8),
              Text(
                record.description!,
                style: theme.textTheme.bodySmall,
              ),
            ],
            if (record.vetClinic != null) ...[
              const SizedBox(height: 4),
              Text(
                'Clinic: ${record.vetClinic}',
                style: theme.textTheme.bodySmall?.copyWith(
                  color: theme.colorScheme.onSurface.withOpacity(0.5),
                ),
              ),
            ],
            if (record.nextDueDate != null) ...[
              const SizedBox(height: 4),
              Text(
                AppDateUtils.dueIn(record.nextDueDate!),
                style: theme.textTheme.bodySmall?.copyWith(
                  fontWeight: FontWeight.w500,
                  color: AppDateUtils.isOverdue(record.nextDueDate!)
                      ? theme.colorScheme.error
                      : theme.colorScheme.primary,
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
