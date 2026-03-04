import 'package:flutter/material.dart';
import '../../../models/milestone.dart';
import '../../../providers/milestone_provider.dart';

class MilestoneProgressBar extends StatelessWidget {
  final MilestoneCategory category;
  final MilestoneProgress progress;
  final Color color;

  const MilestoneProgressBar({
    super.key,
    required this.category,
    required this.progress,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Row(
      children: [
        SizedBox(
          width: 80,
          child: Text(
            category.displayName,
            style: theme.textTheme.bodySmall,
          ),
        ),
        Expanded(
          child: ClipRRect(
            borderRadius: BorderRadius.circular(4),
            child: LinearProgressIndicator(
              value: progress.percentage,
              backgroundColor: color.withValues(alpha: 0.15),
              valueColor: AlwaysStoppedAnimation<Color>(color),
              minHeight: 8,
            ),
          ),
        ),
        const SizedBox(width: 8),
        SizedBox(
          width: 40,
          child: Text(
            '${progress.achieved}/${progress.total}',
            style: theme.textTheme.labelSmall,
            textAlign: TextAlign.end,
          ),
        ),
      ],
    );
  }
}
