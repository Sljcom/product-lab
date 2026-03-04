import 'package:flutter/material.dart';
import '../../core/theme/app_colors.dart';

enum TaskBadgeType { dueToday, overdue, upcoming, completed }

class TaskBadge extends StatelessWidget {
  final TaskBadgeType type;
  final String? customLabel;

  const TaskBadge({
    super.key,
    required this.type,
    this.customLabel,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
      decoration: BoxDecoration(
        color: _backgroundColor,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(
        customLabel ?? _label,
        style: TextStyle(
          fontSize: 11,
          fontWeight: FontWeight.w600,
          color: _textColor,
        ),
      ),
    );
  }

  String get _label {
    switch (type) {
      case TaskBadgeType.dueToday:
        return 'Due today';
      case TaskBadgeType.overdue:
        return 'Overdue';
      case TaskBadgeType.upcoming:
        return 'Upcoming';
      case TaskBadgeType.completed:
        return 'Done';
    }
  }

  Color get _backgroundColor {
    switch (type) {
      case TaskBadgeType.dueToday:
        return AppColors.warning.withOpacity(0.15);
      case TaskBadgeType.overdue:
        return AppColors.overdue.withOpacity(0.15);
      case TaskBadgeType.upcoming:
        return AppColors.primarySeed.withOpacity(0.15);
      case TaskBadgeType.completed:
        return AppColors.success.withOpacity(0.15);
    }
  }

  Color get _textColor {
    switch (type) {
      case TaskBadgeType.dueToday:
        return AppColors.warning;
      case TaskBadgeType.overdue:
        return AppColors.overdue;
      case TaskBadgeType.upcoming:
        return AppColors.primarySeed;
      case TaskBadgeType.completed:
        return AppColors.success;
    }
  }
}
