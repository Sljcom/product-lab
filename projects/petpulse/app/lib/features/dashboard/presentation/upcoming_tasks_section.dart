import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/utils/date_utils.dart';
import '../../../features/pets/domain/pet.dart';
import '../../../shared/providers/health_record_providers.dart';
import '../../../shared/providers/vet_visit_providers.dart';
import '../../../shared/widgets/task_badge.dart';

class UpcomingTasksSection extends ConsumerWidget {
  final List<Pet> pets;

  const UpcomingTasksSection({super.key, required this.pets});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Upcoming',
          style: theme.textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.w600,
          ),
        ),
        const SizedBox(height: 12),
        ...pets.map((pet) => _PetTaskList(pet: pet)),
      ],
    );
  }
}

class _PetTaskList extends ConsumerWidget {
  final Pet pet;

  const _PetTaskList({required this.pet});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final vaccinationsAsync = ref.watch(upcomingVaccinationsProvider(pet.id));
    final vetVisitsAsync = ref.watch(upcomingVetVisitsProvider(pet.id));

    final tasks = <Widget>[];

    vaccinationsAsync.whenData((vaccinations) {
      for (final vax in vaccinations) {
        if (vax.nextDueDate != null) {
          final isOverdue = AppDateUtils.isOverdue(vax.nextDueDate!);
          final isDueToday = AppDateUtils.isDueToday(vax.nextDueDate!);
          tasks.add(
            _TaskTile(
              icon: Icons.vaccines,
              title: '${vax.title} for ${pet.name}',
              subtitle: AppDateUtils.dueIn(vax.nextDueDate!),
              badgeType: isOverdue
                  ? TaskBadgeType.overdue
                  : isDueToday
                      ? TaskBadgeType.dueToday
                      : TaskBadgeType.upcoming,
              onTap: () => context.push('/pet/${pet.id}/health-records'),
            ),
          );
        }
      }
    });

    vetVisitsAsync.whenData((visits) {
      for (final visit in visits) {
        tasks.add(
          _TaskTile(
            icon: Icons.local_hospital,
            title: '${visit.reason} for ${pet.name}',
            subtitle: AppDateUtils.formatFull(visit.date),
            badgeType: TaskBadgeType.upcoming,
            onTap: () => context.push('/pet/${pet.id}/vet-visits'),
          ),
        );
      }
    });

    if (tasks.isEmpty) return const SizedBox.shrink();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: tasks,
    );
  }
}

class _TaskTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final TaskBadgeType badgeType;
  final VoidCallback? onTap;

  const _TaskTile({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.badgeType,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Card(
      child: ListTile(
        leading: Icon(icon, color: theme.colorScheme.primary),
        title: Text(title, style: theme.textTheme.bodyMedium),
        subtitle: Text(subtitle),
        trailing: TaskBadge(type: badgeType),
        onTap: onTap,
      ),
    );
  }
}
