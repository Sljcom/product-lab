import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../core/extensions/date_extensions.dart';
import '../../core/router/app_router.dart';
import '../../providers/health_provider.dart';
import '../../widgets/empty_state.dart';

class GrowthChartTab extends ConsumerWidget {
  const GrowthChartTab({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final entries = ref.watch(growthEntriesProvider);
    final latest = ref.watch(latestGrowthProvider);

    if (entries.isEmpty) {
      return EmptyState(
        icon: Icons.show_chart,
        title: 'No growth data yet',
        subtitle: 'Add height, weight, and head circumference measurements.',
        actionLabel: 'Add Measurement',
        onAction: () => context.push(AppRoutes.addMeasurement),
      );
    }

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Latest measurements summary
        if (latest != null)
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Text(
                        'Latest Measurements',
                        style: theme.textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                      const Spacer(),
                      Text(
                        latest.date.formattedDate,
                        style: theme.textTheme.bodySmall?.copyWith(
                          color: theme.colorScheme.onSurface
                              .withValues(alpha: 0.5),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      if (latest.weightKg != null)
                        Expanded(
                          child: _MeasurementTile(
                            icon: Icons.monitor_weight,
                            label: 'Weight',
                            value:
                                '${latest.weightKg!.toStringAsFixed(1)} kg',
                          ),
                        ),
                      if (latest.heightCm != null)
                        Expanded(
                          child: _MeasurementTile(
                            icon: Icons.straighten,
                            label: 'Height',
                            value:
                                '${latest.heightCm!.toStringAsFixed(1)} cm',
                          ),
                        ),
                      if (latest.headCircumferenceCm != null)
                        Expanded(
                          child: _MeasurementTile(
                            icon: Icons.circle_outlined,
                            label: 'Head',
                            value:
                                '${latest.headCircumferenceCm!.toStringAsFixed(1)} cm',
                          ),
                        ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        const SizedBox(height: 16),
        // Measurement history
        Text(
          'History',
          style: theme.textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.w600,
          ),
        ),
        const SizedBox(height: 8),
        for (final entry in entries.reversed)
          Card(
            margin: const EdgeInsets.only(bottom: 8),
            child: ListTile(
              leading: Icon(
                Icons.straighten,
                color: theme.colorScheme.primary,
              ),
              title: Text(entry.date.formattedDate),
              subtitle: Text([
                if (entry.weightKg != null)
                  '${entry.weightKg!.toStringAsFixed(1)} kg',
                if (entry.heightCm != null)
                  '${entry.heightCm!.toStringAsFixed(1)} cm',
                if (entry.headCircumferenceCm != null)
                  'Head: ${entry.headCircumferenceCm!.toStringAsFixed(1)} cm',
              ].join(' / ')),
            ),
          ),
        const SizedBox(height: 16),
        OutlinedButton.icon(
          onPressed: () => context.push(AppRoutes.addMeasurement),
          icon: const Icon(Icons.add),
          label: const Text('Add Measurement'),
        ),
      ],
    );
  }
}

class _MeasurementTile extends StatelessWidget {
  final IconData icon;
  final String label;
  final String value;

  const _MeasurementTile({
    required this.icon,
    required this.label,
    required this.value,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Column(
      children: [
        Icon(icon, color: theme.colorScheme.primary, size: 20),
        const SizedBox(height: 4),
        Text(label, style: theme.textTheme.labelSmall),
        const SizedBox(height: 2),
        Text(
          value,
          style: theme.textTheme.titleSmall?.copyWith(
            fontWeight: FontWeight.bold,
          ),
        ),
      ],
    );
  }
}
