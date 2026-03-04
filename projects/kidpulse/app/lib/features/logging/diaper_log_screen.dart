import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/extensions/context_extensions.dart';
import '../../core/theme/app_colors.dart';
import '../../models/activity.dart';
import '../../providers/activity_provider.dart';
import '../../providers/child_provider.dart';

class DiaperLogScreen extends ConsumerStatefulWidget {
  const DiaperLogScreen({super.key});

  @override
  ConsumerState<DiaperLogScreen> createState() => _DiaperLogScreenState();
}

class _DiaperLogScreenState extends ConsumerState<DiaperLogScreen> {
  final _notesController = TextEditingController();
  bool _isSaving = false;

  @override
  void dispose() {
    _notesController.dispose();
    super.dispose();
  }

  Future<void> _log(ActivityType type) async {
    final childId = ref.read(activeChildIdProvider);
    if (childId == null) return;

    setState(() => _isSaving = true);

    try {
      final logger = ref.read(activityLoggerProvider);
      await logger.logDiaper(
        childId: childId,
        type: type,
        notes:
            _notesController.text.isEmpty ? null : _notesController.text,
      );

      if (mounted) {
        context.showSnackBar('Diaper logged!');
        Navigator.pop(context);
      }
    } catch (e) {
      if (mounted) {
        context.showSnackBar('Failed to save: $e', isError: true);
      }
    } finally {
      if (mounted) setState(() => _isSaving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Log Diaper'),
      ),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Quick tap to log:',
              style: theme.textTheme.titleMedium,
            ),
            const SizedBox(height: 24),
            Row(
              children: [
                Expanded(
                  child: _DiaperButton(
                    icon: Icons.water_drop,
                    label: 'Wet',
                    color: Colors.blue,
                    onTap: _isSaving
                        ? null
                        : () => _log(ActivityType.diaperWet),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: _DiaperButton(
                    icon: Icons.circle,
                    label: 'Dirty',
                    color: Colors.brown,
                    onTap: _isSaving
                        ? null
                        : () => _log(ActivityType.diaperDirty),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: _DiaperButton(
                    icon: Icons.join_full,
                    label: 'Both',
                    color: AppColors.diaperColor,
                    onTap: _isSaving
                        ? null
                        : () => _log(ActivityType.diaperBoth),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 32),
            TextFormField(
              controller: _notesController,
              decoration: const InputDecoration(
                labelText: 'Notes (optional)',
                hintText: 'Color, consistency, any concerns...',
                prefixIcon: Icon(Icons.note),
              ),
              maxLines: 3,
            ),
            if (_isSaving) ...[
              const SizedBox(height: 24),
              const Center(child: CircularProgressIndicator()),
            ],
          ],
        ),
      ),
    );
  }
}

class _DiaperButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;
  final VoidCallback? onTap;

  const _DiaperButton({
    required this.icon,
    required this.label,
    required this.color,
    this.onTap,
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
          padding: const EdgeInsets.symmetric(vertical: 28),
          child: Column(
            children: [
              Icon(icon, color: color, size: 36),
              const SizedBox(height: 8),
              Text(
                label,
                style: theme.textTheme.titleMedium?.copyWith(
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
