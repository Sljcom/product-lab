import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/extensions/context_extensions.dart';
import '../../models/activity.dart';
import '../../providers/activity_provider.dart';
import '../../providers/child_provider.dart';

class FeedLogScreen extends ConsumerStatefulWidget {
  const FeedLogScreen({super.key});

  @override
  ConsumerState<FeedLogScreen> createState() => _FeedLogScreenState();
}

class _FeedLogScreenState extends ConsumerState<FeedLogScreen> {
  ActivityType _feedType = ActivityType.feedBreast;
  String? _side;
  final _amountController = TextEditingController();
  final _notesController = TextEditingController();
  DateTime _startTime = DateTime.now();
  DateTime? _endTime;
  bool _isSaving = false;

  @override
  void dispose() {
    _amountController.dispose();
    _notesController.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    final childId = ref.read(activeChildIdProvider);
    if (childId == null) return;

    setState(() => _isSaving = true);

    try {
      final logger = ref.read(activityLoggerProvider);
      switch (_feedType) {
        case ActivityType.feedBreast:
          await logger.logFeedBreast(
            childId: childId,
            startTime: _startTime,
            endTime: _endTime,
            side: _side,
            notes: _notesController.text.isEmpty
                ? null
                : _notesController.text,
          );
        case ActivityType.feedBottle:
          await logger.logFeedBottle(
            childId: childId,
            startTime: _startTime,
            amount: _amountController.text.isNotEmpty
                ? double.tryParse(_amountController.text)
                : null,
            notes: _notesController.text.isEmpty
                ? null
                : _notesController.text,
          );
        case ActivityType.feedSolid:
          await logger.logFeedSolid(
            childId: childId,
            startTime: _startTime,
            notes: _notesController.text.isEmpty
                ? null
                : _notesController.text,
          );
        default:
          break;
      }

      if (mounted) {
        context.showSnackBar('Feeding logged!');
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
        title: const Text('Log Feeding'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Type', style: theme.textTheme.titleSmall),
            const SizedBox(height: 8),
            SegmentedButton<ActivityType>(
              segments: const [
                ButtonSegment(
                  value: ActivityType.feedBreast,
                  label: Text('Breast'),
                  icon: Icon(Icons.woman),
                ),
                ButtonSegment(
                  value: ActivityType.feedBottle,
                  label: Text('Bottle'),
                  icon: Icon(Icons.local_drink),
                ),
                ButtonSegment(
                  value: ActivityType.feedSolid,
                  label: Text('Solid'),
                  icon: Icon(Icons.restaurant),
                ),
              ],
              selected: {_feedType},
              onSelectionChanged: (selected) {
                setState(() => _feedType = selected.first);
              },
            ),
            const SizedBox(height: 24),
            if (_feedType == ActivityType.feedBreast) ...[
              Text('Side', style: theme.textTheme.titleSmall),
              const SizedBox(height: 8),
              SegmentedButton<String>(
                segments: const [
                  ButtonSegment(value: 'left', label: Text('Left')),
                  ButtonSegment(value: 'right', label: Text('Right')),
                  ButtonSegment(value: 'both', label: Text('Both')),
                ],
                selected: _side != null ? {_side!} : {},
                emptySelectionAllowed: true,
                onSelectionChanged: (selected) {
                  setState(
                      () => _side = selected.isNotEmpty ? selected.first : null);
                },
              ),
              const SizedBox(height: 24),
            ],
            if (_feedType == ActivityType.feedBottle) ...[
              TextFormField(
                controller: _amountController,
                decoration: const InputDecoration(
                  labelText: 'Amount (ml)',
                  prefixIcon: Icon(Icons.water_drop),
                  suffixText: 'ml',
                ),
                keyboardType: TextInputType.number,
              ),
              const SizedBox(height: 24),
            ],
            // Time selection
            ListTile(
              leading: const Icon(Icons.access_time),
              title: const Text('Start time'),
              subtitle: Text(
                  '${_startTime.hour}:${_startTime.minute.toString().padLeft(2, '0')}'),
              onTap: () async {
                final time = await showTimePicker(
                  context: context,
                  initialTime: TimeOfDay.fromDateTime(_startTime),
                );
                if (time != null) {
                  setState(() {
                    _startTime = DateTime(
                      _startTime.year,
                      _startTime.month,
                      _startTime.day,
                      time.hour,
                      time.minute,
                    );
                  });
                }
              },
            ),
            if (_feedType != ActivityType.feedSolid)
              ListTile(
                leading: const Icon(Icons.timer_off),
                title: const Text('End time (optional)'),
                subtitle: Text(_endTime != null
                    ? '${_endTime!.hour}:${_endTime!.minute.toString().padLeft(2, '0')}'
                    : 'Tap to set'),
                onTap: () async {
                  final time = await showTimePicker(
                    context: context,
                    initialTime: TimeOfDay.fromDateTime(
                        _endTime ?? DateTime.now()),
                  );
                  if (time != null) {
                    setState(() {
                      _endTime = DateTime(
                        _startTime.year,
                        _startTime.month,
                        _startTime.day,
                        time.hour,
                        time.minute,
                      );
                    });
                  }
                },
              ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _notesController,
              decoration: const InputDecoration(
                labelText: 'Notes (optional)',
                prefixIcon: Icon(Icons.note),
              ),
              maxLines: 2,
            ),
            const SizedBox(height: 32),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: _isSaving ? null : _save,
                style: FilledButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 16),
                ),
                child: _isSaving
                    ? const SizedBox(
                        height: 20,
                        width: 20,
                        child: CircularProgressIndicator(strokeWidth: 2),
                      )
                    : const Text('Save'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
