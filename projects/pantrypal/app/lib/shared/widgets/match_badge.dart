import 'package:flutter/material.dart';
import 'package:pantrypal/core/theme/app_colors.dart';

class MatchBadge extends StatelessWidget {
  final double matchPercentage;
  final int matchedCount;
  final int totalCount;

  const MatchBadge({
    super.key,
    required this.matchPercentage,
    required this.matchedCount,
    required this.totalCount,
  });

  @override
  Widget build(BuildContext context) {
    final percentage = (matchPercentage * 100).round();

    final color = matchPercentage >= 0.8
        ? AppColors.matchHigh
        : matchPercentage >= 0.5
            ? AppColors.matchMedium
            : AppColors.matchLow;

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: color.withOpacity(0.15),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: color.withOpacity(0.4)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(
            matchPercentage >= 1.0 ? Icons.check_circle : Icons.pie_chart,
            size: 14,
            color: color,
          ),
          const SizedBox(width: 4),
          Text(
            '$percentage% ($matchedCount/$totalCount)',
            style: TextStyle(
              color: color,
              fontSize: 12,
              fontWeight: FontWeight.w600,
            ),
          ),
        ],
      ),
    );
  }
}
