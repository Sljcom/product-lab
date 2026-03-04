import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/extensions/date_extensions.dart';
import '../../../models/milestone.dart';
import '../../../providers/milestone_provider.dart';
import 'milestone_tile.dart';

class MilestoneCategorySection extends ConsumerWidget {
  final MilestoneCategory category;
  final List<Milestone> milestones;
  final Color color;

  const MilestoneCategorySection({
    super.key,
    required this.category,
    required this.milestones,
    required this.color,
  });

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);

    if (milestones.isEmpty) return const SizedBox.shrink();

    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(6),
                  decoration: BoxDecoration(
                    color: color.withValues(alpha: 0.15),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: Icon(
                    _categoryIcon(category),
                    color: color,
                    size: 18,
                  ),
                ),
                const SizedBox(width: 10),
                Text(
                  category.displayName,
                  style: theme.textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            for (final milestone in milestones)
              MilestoneTile(
                milestone: milestone,
                onToggle: () async {
                  final repo = ref.read(milestoneRepositoryProvider);
                  if (milestone.isAchieved) {
                    await repo.save(milestone.copyWith(
                      achievedDate: null,
                    ));
                  } else {
                    await repo.save(milestone.copyWith(
                      achievedDate: DateTime.now(),
                    ));
                  }
                  ref.invalidate(milestonesProvider);
                  ref.invalidate(milestoneProgressProvider);
                },
              ),
          ],
        ),
      ),
    );
  }

  IconData _categoryIcon(MilestoneCategory category) {
    switch (category) {
      case MilestoneCategory.motor:
        return Icons.directions_run;
      case MilestoneCategory.communication:
        return Icons.chat_bubble_outline;
      case MilestoneCategory.cognitive:
        return Icons.psychology;
      case MilestoneCategory.socialEmotional:
        return Icons.favorite_outline;
    }
  }
}
