import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/extensions/date_extensions.dart';
import '../../../core/theme/app_colors.dart';
import '../../../models/activity.dart';
import '../../../providers/activity_provider.dart';

class TodayLogSummary extends ConsumerWidget {
  final String childId;

  const TodayLogSummary({super.key, required this.childId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final todayActivities = ref.watch(todayActivitiesProvider);

    final feedCount = todayActivities
        .where((a) =>
            a.type == ActivityType.feedBreast ||
            a.type == ActivityType.feedBottle ||
            a.type == ActivityType.feedSolid)
        .length;

    final sleepActivities = todayActivities
        .where((a) => a.type == ActivityType.sleep)
        .toList();
    final totalSleepMinutes = sleepActivities.fold<int>(
        0, (sum, a) => sum + (a.duration?.inMinutes ?? 0));

    final diaperCount = todayActivities
        .where((a) =>
            a.type == ActivityType.diaperWet ||
            a.type == ActivityType.diaperDirty ||
            a.type == ActivityType.diaperBoth)
        .length;

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Text(
                  "Today's Summary",
                  style: theme.textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const Spacer(),
                Text(
                  DateTime.now().formattedDate,
                  style: theme.textTheme.bodySmall?.copyWith(
                    color:
                        theme.colorScheme.onSurface.withValues(alpha: 0.5),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: _SummaryTile(
                    icon: Icons.restaurant,
                    label: 'Feeds',
                    value: '$feedCount',
                    color: AppColors.feedColor,
                  ),
                ),
                Expanded(
                  child: _SummaryTile(
                    icon: Icons.nightlight,
                    label: 'Sleep',
                    value: totalSleepMinutes > 0
                        ? '${totalSleepMinutes ~/ 60}h ${totalSleepMinutes % 60}m'
                        : '0h',
                    color: AppColors.sleepColor,
                  ),
                ),
                Expanded(
                  child: _SummaryTile(
                    icon: Icons.baby_changing_station,
                    label: 'Diapers',
                    value: '$diaperCount',
                    color: AppColors.diaperColor,
                  ),
                ),
              ],
            ),
            if (todayActivities.isNotEmpty) ...[
              const SizedBox(height: 12),
              const Divider(),
              const SizedBox(height: 8),
              Text(
                'Last: ${todayActivities.first.typeDisplayName} at ${todayActivities.first.startTime.formattedTime}',
                style: theme.textTheme.bodySmall?.copyWith(
                  color: theme.colorScheme.onSurface.withValues(alpha: 0.6),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}

class _SummaryTile extends StatelessWidget {
  final IconData icon;
  final String label;
  final String value;
  final Color color;

  const _SummaryTile({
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
        Container(
          padding: const EdgeInsets.all(8),
          decoration: BoxDecoration(
            color: color.withValues(alpha: 0.15),
            shape: BoxShape.circle,
          ),
          child: Icon(icon, color: color, size: 20),
        ),
        const SizedBox(height: 6),
        Text(
          value,
          style: theme.textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.bold,
          ),
        ),
        Text(
          label,
          style: theme.textTheme.labelSmall?.copyWith(
            color: theme.colorScheme.onSurface.withValues(alpha: 0.6),
          ),
        ),
      ],
    );
  }
}
