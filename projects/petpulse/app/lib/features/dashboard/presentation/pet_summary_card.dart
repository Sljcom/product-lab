import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../features/pets/domain/pet.dart';
import '../../../shared/widgets/pet_avatar.dart';
import '../../../shared/widgets/task_badge.dart';
import '../../../shared/providers/medication_providers.dart';
import '../../../shared/providers/vet_visit_providers.dart';
import '../../../shared/providers/weight_providers.dart';

class PetSummaryCard extends ConsumerWidget {
  final Pet pet;

  const PetSummaryCard({super.key, required this.pet});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final medications = ref.watch(medicationsForPetProvider(pet.id));
    final upcomingVets = ref.watch(upcomingVetVisitsProvider(pet.id));
    final latestWeight = ref.watch(latestWeightProvider(pet.id));

    return Card(
      child: InkWell(
        onTap: () => context.push('/pet/${pet.id}'),
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  PetAvatar(
                    photoPath: pet.photoPath,
                    species: pet.species,
                    name: pet.name,
                    radius: 28,
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          pet.name,
                          style: theme.textTheme.titleMedium?.copyWith(
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        Text(
                          '${pet.species}${pet.breed != null ? ' · ${pet.breed}' : ''} · ${pet.ageDisplay}',
                          style: theme.textTheme.bodySmall?.copyWith(
                            color: theme.colorScheme.onSurface.withOpacity(0.6),
                          ),
                        ),
                      ],
                    ),
                  ),
                  latestWeight.when(
                    data: (w) => w != null
                        ? Text(
                            '${w.weight} ${w.unit}',
                            style: theme.textTheme.bodySmall?.copyWith(
                              fontWeight: FontWeight.w600,
                            ),
                          )
                        : const SizedBox.shrink(),
                    loading: () => const SizedBox.shrink(),
                    error: (_, __) => const SizedBox.shrink(),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              // Active medications count
              medications.when(
                data: (meds) {
                  if (meds.isEmpty) return const SizedBox.shrink();
                  return _InfoRow(
                    icon: Icons.medication_outlined,
                    label: '${meds.length} active ${meds.length == 1 ? 'medication' : 'medications'}',
                  );
                },
                loading: () => const SizedBox.shrink(),
                error: (_, __) => const SizedBox.shrink(),
              ),
              // Upcoming vet visits
              upcomingVets.when(
                data: (visits) {
                  if (visits.isEmpty) return const SizedBox.shrink();
                  return Padding(
                    padding: const EdgeInsets.only(top: 4),
                    child: Row(
                      children: [
                        _InfoRow(
                          icon: Icons.local_hospital_outlined,
                          label: 'Vet: ${visits.first.reason}',
                        ),
                        const SizedBox(width: 8),
                        const TaskBadge(type: TaskBadgeType.upcoming),
                      ],
                    ),
                  );
                },
                loading: () => const SizedBox.shrink(),
                error: (_, __) => const SizedBox.shrink(),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _InfoRow extends StatelessWidget {
  final IconData icon;
  final String label;

  const _InfoRow({required this.icon, required this.label});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 14, color: theme.colorScheme.onSurface.withOpacity(0.5)),
        const SizedBox(width: 4),
        Text(
          label,
          style: theme.textTheme.bodySmall?.copyWith(
            color: theme.colorScheme.onSurface.withOpacity(0.6),
          ),
        ),
      ],
    );
  }
}
