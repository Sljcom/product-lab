import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../models/child.dart';
import '../../../providers/milestone_provider.dart';
import '../../../providers/health_provider.dart';
import '../../../widgets/child_avatar.dart';

class ChildSummaryCard extends ConsumerWidget {
  final Child child;

  const ChildSummaryCard({super.key, required this.child});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final milestoneProgress = ref.watch(milestoneProgressProvider);
    final upcomingVaccinations = ref.watch(upcomingVaccinationsProvider);

    final totalAchieved = milestoneProgress.values
        .fold<int>(0, (sum, p) => sum + p.achieved);
    final totalMilestones = milestoneProgress.values
        .fold<int>(0, (sum, p) => sum + p.total);

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                ChildAvatar(
                  name: child.name,
                  photoPath: child.photoPath,
                  radius: 28,
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        child.name,
                        style: theme.textTheme.titleLarge?.copyWith(
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        child.ageDisplay,
                        style: theme.textTheme.bodyMedium?.copyWith(
                          color: theme.colorScheme.primary,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            const Divider(),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: _InfoTile(
                    icon: Icons.emoji_events,
                    label: 'Milestones',
                    value: totalMilestones > 0
                        ? '$totalAchieved / $totalMilestones'
                        : 'None yet',
                    color: theme.colorScheme.primary,
                  ),
                ),
                Expanded(
                  child: _InfoTile(
                    icon: Icons.vaccines,
                    label: 'Next vaccine',
                    value: upcomingVaccinations.isNotEmpty
                        ? upcomingVaccinations.first.name
                            .split(' ')
                            .first
                        : 'All done',
                    color: theme.colorScheme.tertiary,
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _InfoTile extends StatelessWidget {
  final IconData icon;
  final String label;
  final String value;
  final Color color;

  const _InfoTile({
    required this.icon,
    required this.label,
    required this.value,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Column(
      children: [
        Icon(icon, color: color, size: 20),
        const SizedBox(height: 4),
        Text(
          label,
          style: theme.textTheme.labelSmall?.copyWith(
            color: theme.colorScheme.onSurface.withValues(alpha: 0.6),
          ),
        ),
        const SizedBox(height: 2),
        Text(
          value,
          style: theme.textTheme.bodySmall?.copyWith(
            fontWeight: FontWeight.w600,
          ),
          textAlign: TextAlign.center,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
        ),
      ],
    );
  }
}
