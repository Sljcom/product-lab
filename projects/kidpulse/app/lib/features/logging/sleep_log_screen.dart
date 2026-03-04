import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/extensions/context_extensions.dart';
import '../../providers/activity_provider.dart';
import '../../providers/child_provider.dart';

class SleepLogScreen extends ConsumerStatefulWidget {
  const SleepLogScreen({super.key});

  @override
  ConsumerState<SleepLogScreen> createState() => _SleepLogScreenState();
}

class _SleepLogScreenState extends ConsumerState<SleepLogScreen> {
  DateTime? _startTime;
  DateTime? _endTime;
  final _notesController = TextEditingController();
  bool _isTimerRunning = false;
  Timer? _displayTimer;
  bool _isSaving = false;

  @override
  void dispose() {
    _notesController.dispose();
    _displayTimer?.cancel();
    super.dispose();
  }

  void _startTimer() {
    setState(() {
      _startTime = DateTime.now();
      _isTimerRunning = true;
      _endTime = null;
    });
    _displayTimer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (mounted) setState(() {});
    });
  }

  void _stopTimer() {
    _displayTimer?.cancel();
    setState(() {
      _endTime = DateTime.now();
      _isTimerRunning = false;
    });
  }

  String get _elapsedDisplay {
    if (_startTime == null) return '00:00:00';
    final end = _endTime ?? DateTime.now();
    final duration = end.difference(_startTime!);
    final hours = duration.inHours;
    final minutes = duration.inMinutes % 60;
    final seconds = duration.inSeconds % 60;
    return '${hours.toString().padLeft(2, '0')}:'
        '${minutes.toString().padLeft(2, '0')}:'
        '${seconds.toString().padLeft(2, '0')}';
  }

  Future<void> _save() async {
    final childId = ref.read(activeChildIdProvider);
    if (childId == null || _startTime == null) return;

    if (_isTimerRunning) _stopTimer();

    setState(() => _isSaving = true);

    try {
      final logger = ref.read(activityLoggerProvider);
      await logger.logSleep(
        childId: childId,
        startTime: _startTime!,
        endTime: _endTime,
        notes:
            _notesController.text.isEmpty ? null : _notesController.text,
      );

      if (mounted) {
        context.showSnackBar('Sleep logged!');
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
        title: const Text('Log Sleep'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            const SizedBox(height: 24),
            // Timer display
            Container(
              padding: const EdgeInsets.all(32),
              decoration: BoxDecoration(
                color: theme.colorScheme.primaryContainer.withValues(alpha: 0.3),
                shape: BoxShape.circle,
              ),
              child: Column(
                children: [
                  Icon(
                    _isTimerRunning ? Icons.nightlight : Icons.nightlight_outlined,
                    size: 48,
                    color: theme.colorScheme.primary,
                  ),
                  const SizedBox(height: 16),
                  Text(
                    _elapsedDisplay,
                    style: theme.textTheme.displaySmall?.copyWith(
                      fontWeight: FontWeight.w300,
                      fontFamily: 'monospace',
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 32),
            // Timer controls
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                if (!_isTimerRunning && _startTime == null)
                  FilledButton.icon(
                    onPressed: _startTimer,
                    icon: const Icon(Icons.play_arrow),
                    label: const Text('Start Sleep'),
                    style: FilledButton.styleFrom(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 32, vertical: 16),
                    ),
                  )
                else if (_isTimerRunning)
                  FilledButton.tonalIcon(
                    onPressed: _stopTimer,
                    icon: const Icon(Icons.stop),
                    label: const Text('Stop'),
                    style: FilledButton.styleFrom(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 32, vertical: 16),
                    ),
                  )
                else ...[
                  OutlinedButton(
                    onPressed: () {
                      setState(() {
                        _startTime = null;
                        _endTime = null;
                      });
                    },
                    child: const Text('Reset'),
                  ),
                ],
              ],
            ),
            const SizedBox(height: 24),
            // Manual time entry
            if (!_isTimerRunning) ...[
              const Divider(),
              const SizedBox(height: 16),
              Text(
                'Or enter times manually',
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.onSurface.withValues(alpha: 0.6),
                ),
              ),
              const SizedBox(height: 12),
              ListTile(
                leading: const Icon(Icons.access_time),
                title: const Text('Start time'),
                subtitle: Text(_startTime != null
                    ? '${_startTime!.hour}:${_startTime!.minute.toString().padLeft(2, '0')}'
                    : 'Tap to set'),
                onTap: () async {
                  final time = await showTimePicker(
                    context: context,
                    initialTime: TimeOfDay.fromDateTime(
                        _startTime ?? DateTime.now()),
                  );
                  if (time != null) {
                    final now = DateTime.now();
                    setState(() {
                      _startTime = DateTime(
                          now.year, now.month, now.day, time.hour, time.minute);
                    });
                  }
                },
              ),
              ListTile(
                leading: const Icon(Icons.timer_off),
                title: const Text('End time'),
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
                    final now = DateTime.now();
                    setState(() {
                      _endTime = DateTime(
                          now.year, now.month, now.day, time.hour, time.minute);
                    });
                  }
                },
              ),
            ],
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
            if (_startTime != null && !_isTimerRunning)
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
