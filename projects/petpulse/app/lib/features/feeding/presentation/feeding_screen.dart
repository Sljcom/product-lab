import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/utils/date_utils.dart';
import '../../../shared/providers/feeding_providers.dart';
import '../../../shared/widgets/empty_state.dart';
import '../../../shared/widgets/loading_indicator.dart';
import '../domain/feeding_log.dart';
import '../domain/feeding_schedule.dart';
import 'add_feeding_schedule_sheet.dart';
import 'feeding_confirm_sheet.dart';

class FeedingScreen extends ConsumerWidget {
  final int petId;

  const FeedingScreen({super.key, required this.petId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final schedulesAsync = ref.watch(feedingSchedulesProvider(petId));
    final logsAsync = ref.watch(feedingLogsProvider(petId));
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(title: const Text('Feeding')),
      body: schedulesAsync.when(
        data: (schedules) {
          if (schedules.isEmpty) {
            return EmptyState(
              icon: Icons.restaurant_outlined,
              title: 'No feeding schedule',
              subtitle: 'Set up feeding times and track who feeds your pet.',
              actionLabel: 'Add Schedule',
              onAction: () => _showAddScheduleSheet(context),
            );
          }

          return ListView(
            padding: const EdgeInsets.all(16),
            children: [
              // Quick feed button
              FilledButton.icon(
                onPressed: () {
                  showModalBottomSheet<void>(
                    context: context,
                    builder: (context) => FeedingConfirmSheet(petId: petId),
                  );
                },
                icon: const Icon(Icons.restaurant),
                label: const Text('Mark as Fed'),
                style: FilledButton.styleFrom(
                  minimumSize: const Size.fromHeight(48),
                ),
              ),
              const SizedBox(height: 24),

              // Schedules
              Text('Feeding Schedule', style: theme.textTheme.titleSmall),
              const SizedBox(height: 8),
              ...schedules.map((s) => _ScheduleCard(schedule: s, ref: ref)),
              TextButton.icon(
                onPressed: () => _showAddScheduleSheet(context),
                icon: const Icon(Icons.add),
                label: const Text('Add Schedule'),
              ),
              const SizedBox(height: 24),

              // Recent logs
              Text('Recent Feedings', style: theme.textTheme.titleSmall),
              const SizedBox(height: 8),
              logsAsync.when(
                data: (logs) {
                  if (logs.isEmpty) {
                    return Text(
                      'No feeding logs yet.',
                      style: theme.textTheme.bodySmall,
                    );
                  }
                  return Column(
                    children: logs
                        .take(10)
                        .map((log) => _FeedingLogTile(log: log))
                        .toList(),
                  );
                },
                loading: () => const LoadingIndicator(),
                error: (e, _) => Text('Error: $e'),
              ),
            ],
          );
        },
        loading: () => const LoadingIndicator(),
        error: (e, _) => Center(child: Text('Error: $e')),
      ),
    );
  }

  void _showAddScheduleSheet(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (context) => AddFeedingScheduleSheet(petId: petId),
    );
  }
}

class _ScheduleCard extends StatelessWidget {
  final FeedingSchedule schedule;
  final WidgetRef ref;

  const _ScheduleCard({required this.schedule, required this.ref});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final times = schedule.feedingHours
        .map((h) =>
            '${h > 12 ? h - 12 : (h == 0 ? 12 : h)}:00 ${h >= 12 ? 'PM' : 'AM'}')
        .join(', ');

    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(Icons.restaurant, color: theme.colorScheme.primary),
        title: Text(schedule.foodType),
        subtitle: Text('${schedule.amount} · $times'),
        trailing: IconButton(
          icon: Icon(Icons.delete_outline, color: theme.colorScheme.error),
          onPressed: () async {
            final repo = ref.read(feedingRepositoryProvider);
            await repo.deleteSchedule(schedule.id);
          },
        ),
      ),
    );
  }
}

class _FeedingLogTile extends StatelessWidget {
  final FeedingLog log;

  const _FeedingLogTile({required this.log});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
      margin: const EdgeInsets.only(bottom: 4),
      child: ListTile(
        dense: true,
        leading: Icon(
          Icons.check_circle,
          color: theme.colorScheme.primary,
          size: 20,
        ),
        title: Text(
          AppDateUtils.formatFull(log.fedAt),
          style: theme.textTheme.bodySmall,
        ),
        trailing: log.fedBy != null
            ? Text(
                'by ${log.fedBy}',
                style: theme.textTheme.bodySmall?.copyWith(
                  color: theme.colorScheme.onSurface.withOpacity(0.5),
                ),
              )
            : null,
      ),
    );
  }
}
