import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/extensions/context_extensions.dart';
import '../../../core/utils/date_utils.dart';
import '../../../shared/providers/pet_providers.dart';
import '../../../shared/providers/medication_providers.dart';
import '../../../shared/providers/weight_providers.dart';
import '../../../shared/providers/vet_visit_providers.dart';
import '../../../shared/widgets/loading_indicator.dart';
import 'pet_photo_section.dart';

class PetDetailScreen extends ConsumerWidget {
  final int petId;

  const PetDetailScreen({super.key, required this.petId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final petAsync = ref.watch(petByIdProvider(petId));
    final theme = Theme.of(context);

    return petAsync.when(
      data: (pet) {
        if (pet == null) {
          return Scaffold(
            appBar: AppBar(title: const Text('Pet Not Found')),
            body: const Center(child: Text('This pet was not found.')),
          );
        }

        return Scaffold(
          body: CustomScrollView(
            slivers: [
              SliverAppBar(
                expandedHeight: 200,
                pinned: true,
                flexibleSpace: FlexibleSpaceBar(
                  title: Text(pet.name),
                  background: PetPhotoSection(
                    photoPath: pet.photoPath,
                    petName: pet.name,
                  ),
                ),
                actions: [
                  IconButton(
                    icon: const Icon(Icons.edit),
                    onPressed: () => context.push('/pet/$petId/edit'),
                  ),
                  PopupMenuButton<String>(
                    onSelected: (value) async {
                      if (value == 'archive') {
                        final confirm = await context.showConfirmDialog(
                          title: 'Archive ${pet.name}?',
                          message: 'This will hide ${pet.name} from the dashboard. You can unarchive later.',
                          confirmText: 'Archive',
                          isDestructive: true,
                        );
                        if (confirm == true) {
                          final repo = ref.read(petRepositoryProvider);
                          await repo.archive(petId);
                          ref.invalidate(allPetsProvider);
                          ref.invalidate(petByIdProvider);
                          if (context.mounted) context.pop();
                        }
                      } else if (value == 'delete') {
                        final confirm = await context.showConfirmDialog(
                          title: 'Delete ${pet.name}?',
                          message: 'This will permanently delete ${pet.name} and all their records. This cannot be undone.',
                          confirmText: 'Delete',
                          isDestructive: true,
                        );
                        if (confirm == true) {
                          final repo = ref.read(petRepositoryProvider);
                          await repo.delete(petId);
                          ref.invalidate(allPetsProvider);
                          ref.invalidate(petByIdProvider);
                          if (context.mounted) context.pop();
                        }
                      }
                    },
                    itemBuilder: (context) => [
                      const PopupMenuItem(
                        value: 'archive',
                        child: Row(
                          children: [
                            Icon(Icons.archive_outlined),
                            SizedBox(width: 8),
                            Text('Archive'),
                          ],
                        ),
                      ),
                      PopupMenuItem(
                        value: 'delete',
                        child: Row(
                          children: [
                            Icon(Icons.delete_outline, color: theme.colorScheme.error),
                            const SizedBox(width: 8),
                            Text('Delete', style: TextStyle(color: theme.colorScheme.error)),
                          ],
                        ),
                      ),
                    ],
                  ),
                ],
              ),
              SliverPadding(
                padding: const EdgeInsets.all(16),
                sliver: SliverList(
                  delegate: SliverChildListDelegate([
                    // Pet info row
                    Card(
                      child: Padding(
                        padding: const EdgeInsets.all(16),
                        child: Row(
                          children: [
                            _InfoChip(
                              icon: Icons.category,
                              label: pet.species,
                            ),
                            if (pet.breed != null) ...[
                              const SizedBox(width: 12),
                              _InfoChip(
                                icon: Icons.info_outline,
                                label: pet.breed!,
                              ),
                            ],
                            const SizedBox(width: 12),
                            _InfoChip(
                              icon: Icons.cake,
                              label: pet.ageDisplay,
                            ),
                          ],
                        ),
                      ),
                    ),
                    const SizedBox(height: 16),

                    // Quick stats
                    _buildQuickStats(ref, theme),
                    const SizedBox(height: 24),

                    // Feature tiles
                    Text('Health & Care', style: theme.textTheme.titleMedium),
                    const SizedBox(height: 12),
                    _FeatureTile(
                      icon: Icons.medication_outlined,
                      title: 'Medications',
                      subtitle: 'Track meds & reminders',
                      onTap: () => context.push('/pet/$petId/medications'),
                    ),
                    _FeatureTile(
                      icon: Icons.vaccines_outlined,
                      title: 'Health Records',
                      subtitle: 'Vaccinations & notes',
                      onTap: () => context.push('/pet/$petId/health-records'),
                    ),
                    _FeatureTile(
                      icon: Icons.local_hospital_outlined,
                      title: 'Vet Visits',
                      subtitle: 'Appointments & vet prep',
                      onTap: () => context.push('/pet/$petId/vet-visits'),
                    ),
                    _FeatureTile(
                      icon: Icons.monitor_weight_outlined,
                      title: 'Weight Log',
                      subtitle: 'Track weight over time',
                      onTap: () => context.push('/pet/$petId/weight'),
                    ),
                    _FeatureTile(
                      icon: Icons.restaurant_outlined,
                      title: 'Feeding Schedule',
                      subtitle: 'Meals & reminders',
                      onTap: () => context.push('/pet/$petId/feeding'),
                    ),
                    const SizedBox(height: 16),
                    Text('Share', style: theme.textTheme.titleMedium),
                    const SizedBox(height: 12),
                    _FeatureTile(
                      icon: Icons.badge_outlined,
                      title: 'Care Card',
                      subtitle: 'Share with pet sitters',
                      onTap: () => context.push('/pet/$petId/care-card'),
                    ),
                  ]),
                ),
              ),
            ],
          ),
        );
      },
      loading: () => const Scaffold(
        body: LoadingIndicator(message: 'Loading pet...'),
      ),
      error: (error, _) => Scaffold(
        appBar: AppBar(),
        body: Center(child: Text('Error: $error')),
      ),
    );
  }

  Widget _buildQuickStats(WidgetRef ref, ThemeData theme) {
    final meds = ref.watch(medicationsForPetProvider(petId));
    final weight = ref.watch(latestWeightProvider(petId));
    final vets = ref.watch(upcomingVetVisitsProvider(petId));

    return Row(
      children: [
        Expanded(
          child: _StatCard(
            label: 'Medications',
            value: meds.whenOrNull(data: (m) => '${m.length}') ?? '-',
            icon: Icons.medication,
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          child: _StatCard(
            label: 'Weight',
            value: weight.whenOrNull(
                    data: (w) => w != null ? '${w.weight}' : '-') ??
                '-',
            icon: Icons.monitor_weight,
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          child: _StatCard(
            label: 'Vet Visits',
            value: vets.whenOrNull(data: (v) => '${v.length}') ?? '-',
            icon: Icons.local_hospital,
          ),
        ),
      ],
    );
  }
}

class _InfoChip extends StatelessWidget {
  final IconData icon;
  final String label;

  const _InfoChip({required this.icon, required this.label});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 16, color: theme.colorScheme.primary),
        const SizedBox(width: 4),
        Text(label, style: theme.textTheme.bodySmall),
      ],
    );
  }
}

class _StatCard extends StatelessWidget {
  final String label;
  final String value;
  final IconData icon;

  const _StatCard({
    required this.label,
    required this.value,
    required this.icon,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
        child: Column(
          children: [
            Icon(icon, color: theme.colorScheme.primary, size: 20),
            const SizedBox(height: 4),
            Text(
              value,
              style: theme.textTheme.titleLarge?.copyWith(
                fontWeight: FontWeight.bold,
              ),
            ),
            Text(
              label,
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurface.withOpacity(0.6),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _FeatureTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  const _FeatureTile({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(icon, color: theme.colorScheme.primary),
        title: Text(title),
        subtitle: Text(subtitle),
        trailing: const Icon(Icons.chevron_right),
        onTap: onTap,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      ),
    );
  }
}
