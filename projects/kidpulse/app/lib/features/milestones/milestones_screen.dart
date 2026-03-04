import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../core/router/app_router.dart';
import '../../core/theme/app_colors.dart';
import '../../models/milestone.dart';
import '../../providers/child_provider.dart';
import '../../providers/milestone_provider.dart';
import '../../widgets/empty_state.dart';
import 'widgets/milestone_category_section.dart';
import 'widgets/milestone_progress_bar.dart';

class MilestonesScreen extends ConsumerWidget {
  const MilestonesScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final child = ref.watch(activeChildProvider);
    final milestones = ref.watch(milestonesProvider);
    final progress = ref.watch(milestoneProgressProvider);

    if (child == null) {
      return const EmptyState(
        icon: Icons.emoji_events,
        title: 'No child selected',
        subtitle: 'Add a child to start tracking milestones.',
      );
    }

    return Scaffold(
      appBar: AppBar(
        title: Text('${child.name}\'s Milestones'),
        actions: [
          IconButton(
            icon: const Icon(Icons.add),
            tooltip: 'Add custom milestone',
            onPressed: () => context.push(AppRoutes.addMilestone),
          ),
        ],
      ),
      body: milestones.isEmpty
          ? EmptyState(
              icon: Icons.emoji_events,
              title: 'No milestones yet',
              subtitle:
                  'Milestones will appear based on ${child.name}\'s age.',
              actionLabel: 'Add Custom Milestone',
              onAction: () => context.push(AppRoutes.addMilestone),
            )
          : ListView(
              padding: const EdgeInsets.all(16),
              children: [
                // Overall progress
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Overall Progress',
                          style: theme.textTheme.titleMedium?.copyWith(
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        const SizedBox(height: 16),
                        for (final category
                            in MilestoneCategory.values) ...[
                          MilestoneProgressBar(
                            category: category,
                            progress: progress[category] ??
                                const MilestoneProgress(
                                    total: 0, achieved: 0),
                            color: _categoryColor(category),
                          ),
                          const SizedBox(height: 8),
                        ],
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                // Milestones by category
                for (final category in MilestoneCategory.values)
                  MilestoneCategorySection(
                    category: category,
                    milestones: milestones
                        .where((m) => m.category == category)
                        .toList(),
                    color: _categoryColor(category),
                  ),
              ],
            ),
    );
  }

  Color _categoryColor(MilestoneCategory category) {
    switch (category) {
      case MilestoneCategory.motor:
        return AppColors.motorColor;
      case MilestoneCategory.communication:
        return AppColors.communicationColor;
      case MilestoneCategory.cognitive:
        return AppColors.cognitiveColor;
      case MilestoneCategory.socialEmotional:
        return AppColors.socialEmotionalColor;
    }
  }
}
