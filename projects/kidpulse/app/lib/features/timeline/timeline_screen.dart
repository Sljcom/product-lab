import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/extensions/date_extensions.dart';
import '../../core/theme/app_colors.dart';
import '../../models/activity.dart';
import '../../models/milestone.dart';
import '../../providers/child_provider.dart';
import '../../providers/activity_provider.dart';
import '../../providers/milestone_provider.dart';
import '../../widgets/empty_state.dart';

class TimelineScreen extends ConsumerWidget {
  const TimelineScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final child = ref.watch(activeChildProvider);
    final activities = ref.watch(allActivitiesProvider);
    final achievedMilestones = ref.watch(achievedMilestonesProvider);

    if (child == null) {
      return const EmptyState(
        icon: Icons.timeline,
        title: 'No child selected',
        subtitle: 'Add a child to see their timeline.',
      );
    }

    // Combine activities and milestones into a single timeline
    final List<_TimelineItem> items = [
      ...activities.map((a) => _TimelineItem(
            date: a.startTime,
            type: _TimelineType.activity,
            activity: a,
          )),
      ...achievedMilestones.map((m) => _TimelineItem(
            date: m.achievedDate!,
            type: _TimelineType.milestone,
            milestone: m,
          )),
    ]..sort((a, b) => b.date.compareTo(a.date));

    if (items.isEmpty) {
      return const EmptyState(
        icon: Icons.timeline,
        title: 'Timeline is empty',
        subtitle: 'Log activities and milestones to build the timeline.',
      );
    }

    return Scaffold(
      appBar: AppBar(
        title: Text('${child.name}\'s Timeline'),
      ),
      body: ListView.builder(
        padding: const EdgeInsets.all(16),
        itemCount: items.length,
        itemBuilder: (context, index) {
          final item = items[index];
          final showDateHeader = index == 0 ||
              !_sameDay(items[index - 1].date, item.date);

          return Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              if (showDateHeader) ...[
                if (index > 0) const SizedBox(height: 16),
                Padding(
                  padding: const EdgeInsets.only(bottom: 8),
                  child: Text(
                    item.date.relativeDate,
                    style: theme.textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w600,
                      color: theme.colorScheme.primary,
                    ),
                  ),
                ),
              ],
              _TimelineCard(item: item),
            ],
          );
        },
      ),
    );
  }

  bool _sameDay(DateTime a, DateTime b) {
    return a.year == b.year && a.month == b.month && a.day == b.day;
  }
}

enum _TimelineType { activity, milestone }

class _TimelineItem {
  final DateTime date;
  final _TimelineType type;
  final Activity? activity;
  final Milestone? milestone;

  const _TimelineItem({
    required this.date,
    required this.type,
    this.activity,
    this.milestone,
  });
}

class _TimelineCard extends StatelessWidget {
  final _TimelineItem item;

  const _TimelineCard({required this.item});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    if (item.type == _TimelineType.milestone && item.milestone != null) {
      return Card(
        margin: const EdgeInsets.only(bottom: 6),
        color: theme.colorScheme.primaryContainer.withValues(alpha: 0.3),
        child: ListTile(
          leading: Container(
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(
              color: theme.colorScheme.primary.withValues(alpha: 0.15),
              shape: BoxShape.circle,
            ),
            child: Icon(
              Icons.emoji_events,
              color: theme.colorScheme.primary,
              size: 20,
            ),
          ),
          title: Text(
            item.milestone!.title,
            style: const TextStyle(fontWeight: FontWeight.w600),
          ),
          subtitle: Text(item.date.formattedTime),
          trailing: const Icon(Icons.star, color: Colors.amber, size: 18),
        ),
      );
    }

    final activity = item.activity!;
    return Card(
      margin: const EdgeInsets.only(bottom: 4),
      child: ListTile(
        dense: true,
        leading: Container(
          padding: const EdgeInsets.all(6),
          decoration: BoxDecoration(
            color: _activityColor(activity.type).withValues(alpha: 0.15),
            shape: BoxShape.circle,
          ),
          child: Icon(
            _activityIcon(activity.type),
            color: _activityColor(activity.type),
            size: 16,
          ),
        ),
        title: Text(activity.typeDisplayName),
        subtitle: Text([
          activity.startTime.formattedTime,
          if (activity.duration != null) activity.durationDisplay,
          if (activity.notes != null && activity.notes!.isNotEmpty)
            activity.notes!,
        ].join(' - ')),
      ),
    );
  }

  Color _activityColor(ActivityType type) {
    switch (type) {
      case ActivityType.feedBreast:
      case ActivityType.feedBottle:
      case ActivityType.feedSolid:
        return AppColors.feedColor;
      case ActivityType.sleep:
        return AppColors.sleepColor;
      case ActivityType.diaperWet:
      case ActivityType.diaperDirty:
      case ActivityType.diaperBoth:
        return AppColors.diaperColor;
    }
  }

  IconData _activityIcon(ActivityType type) {
    switch (type) {
      case ActivityType.feedBreast:
      case ActivityType.feedBottle:
      case ActivityType.feedSolid:
        return Icons.restaurant;
      case ActivityType.sleep:
        return Icons.nightlight;
      case ActivityType.diaperWet:
      case ActivityType.diaperDirty:
      case ActivityType.diaperBoth:
        return Icons.baby_changing_station;
    }
  }
}
