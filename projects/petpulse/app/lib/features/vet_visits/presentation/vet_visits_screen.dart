import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/utils/date_utils.dart';
import '../../../shared/providers/vet_visit_providers.dart';
import '../../../shared/widgets/empty_state.dart';
import '../../../shared/widgets/loading_indicator.dart';
import '../../../shared/widgets/task_badge.dart';
import '../domain/vet_visit.dart';

class VetVisitsScreen extends ConsumerWidget {
  final int petId;

  const VetVisitsScreen({super.key, required this.petId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final visitsAsync = ref.watch(vetVisitsForPetProvider(petId));
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Vet Visits'),
        actions: [
          IconButton(
            icon: const Icon(Icons.description_outlined),
            tooltip: 'Vet Prep Summary',
            onPressed: () => context.push('/pet/$petId/vet-prep'),
          ),
        ],
      ),
      body: visitsAsync.when(
        data: (visits) {
          if (visits.isEmpty) {
            return EmptyState(
              icon: Icons.local_hospital_outlined,
              title: 'No vet visits',
              subtitle: 'Log vet appointments to track your pet\'s care history.',
              actionLabel: 'Add Vet Visit',
              onAction: () => context.push('/pet/$petId/vet-visit/add'),
            );
          }

          final upcoming = visits.where((v) => v.date.isAfter(DateTime.now())).toList();
          final past = visits.where((v) => !v.date.isAfter(DateTime.now())).toList();

          return ListView(
            padding: const EdgeInsets.all(16),
            children: [
              if (upcoming.isNotEmpty) ...[
                Text('Upcoming', style: theme.textTheme.titleSmall),
                const SizedBox(height: 8),
                ...upcoming.map((v) => _VetVisitCard(visit: v)),
                const SizedBox(height: 16),
              ],
              if (past.isNotEmpty) ...[
                Text('Past Visits', style: theme.textTheme.titleSmall),
                const SizedBox(height: 8),
                ...past.map((v) => _VetVisitCard(visit: v)),
              ],
            ],
          );
        },
        loading: () => const LoadingIndicator(),
        error: (e, _) => Center(child: Text('Error: $e')),
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => context.push('/pet/$petId/vet-visit/add'),
        icon: const Icon(Icons.add),
        label: const Text('Add Visit'),
      ),
    );
  }
}

class _VetVisitCard extends StatelessWidget {
  final VetVisit visit;

  const _VetVisitCard({required this.visit});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isUpcoming = visit.date.isAfter(DateTime.now());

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
                  Icons.local_hospital,
                  color: theme.colorScheme.primary,
                  size: 20,
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    visit.reason,
                    style: theme.textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
                if (isUpcoming)
                  TaskBadge(
                    type: AppDateUtils.isDueToday(visit.date)
                        ? TaskBadgeType.dueToday
                        : TaskBadgeType.upcoming,
                  ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              '${visit.clinicName} · ${AppDateUtils.formatFull(visit.date)}',
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurface.withOpacity(0.6),
              ),
            ),
            if (visit.notes != null && visit.notes!.isNotEmpty) ...[
              const SizedBox(height: 8),
              Text(visit.notes!, style: theme.textTheme.bodySmall),
            ],
            if (visit.cost != null) ...[
              const SizedBox(height: 4),
              Text(
                'Cost: \$${visit.cost!.toStringAsFixed(2)}',
                style: theme.textTheme.bodySmall?.copyWith(
                  fontWeight: FontWeight.w500,
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
