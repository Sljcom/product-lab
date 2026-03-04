import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../../core/router/app_router.dart';
import '../../../core/theme/app_colors.dart';

class QuickLogButtons extends StatelessWidget {
  final String childId;

  const QuickLogButtons({super.key, required this.childId});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Quick Log',
          style: theme.textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.w600,
          ),
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: _QuickLogButton(
                icon: Icons.restaurant,
                label: 'Feed',
                color: AppColors.feedColor,
                onTap: () => context.push(AppRoutes.feedLog),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: _QuickLogButton(
                icon: Icons.nightlight,
                label: 'Sleep',
                color: AppColors.sleepColor,
                onTap: () => context.push(AppRoutes.sleepLog),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: _QuickLogButton(
                icon: Icons.baby_changing_station,
                label: 'Diaper',
                color: AppColors.diaperColor,
                onTap: () => context.push(AppRoutes.diaperLog),
              ),
            ),
          ],
        ),
      ],
    );
  }
}

class _QuickLogButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;
  final VoidCallback onTap;

  const _QuickLogButton({
    required this.icon,
    required this.label,
    required this.color,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Material(
      color: color.withValues(alpha: 0.1),
      borderRadius: BorderRadius.circular(16),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 20),
          child: Column(
            children: [
              Icon(icon, color: color, size: 32),
              const SizedBox(height: 8),
              Text(
                label,
                style: theme.textTheme.labelLarge?.copyWith(
                  color: color,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
