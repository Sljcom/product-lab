import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/feeding_providers.dart';
import '../domain/feeding_schedule.dart';

class AddFeedingScheduleSheet extends ConsumerStatefulWidget {
  final int petId;

  const AddFeedingScheduleSheet({super.key, required this.petId});

  @override
  ConsumerState<AddFeedingScheduleSheet> createState() =>
      _AddFeedingScheduleSheetState();
}

class _AddFeedingScheduleSheetState
    extends ConsumerState<AddFeedingScheduleSheet> {
  final _foodTypeController = TextEditingController();
  final _amountController = TextEditingController();
  List<int> _feedingHours = [7, 17];
  bool _isLoading = false;

  @override
  void dispose() {
    _foodTypeController.dispose();
    _amountController.dispose();
    super.dispose();
  }

  Future<void> _addFeedingTime() async {
    final picked = await showTimePicker(
      context: context,
      initialTime: TimeOfDay(hour: _feedingHours.lastOrNull ?? 12, minute: 0),
    );
    if (picked != null && !_feedingHours.contains(picked.hour)) {
      setState(() {
        _feedingHours.add(picked.hour);
        _feedingHours.sort();
      });
    }
  }

  Future<void> _save() async {
    if (_foodTypeController.text.trim().isEmpty) {
      context.showSnackBar('Please enter the food type', isError: true);
      return;
    }
    if (_amountController.text.trim().isEmpty) {
      context.showSnackBar('Please enter the amount', isError: true);
      return;
    }
    if (_feedingHours.isEmpty) {
      context.showSnackBar('Add at least one feeding time', isError: true);
      return;
    }

    setState(() => _isLoading = true);

    try {
      final repo = ref.read(feedingRepositoryProvider);
      final schedule = FeedingSchedule(
        id: 0,
        petId: widget.petId,
        foodType: _foodTypeController.text.trim(),
        amount: _amountController.text.trim(),
        feedingHours: List<int>.from(_feedingHours),
      );
      await repo.addSchedule(schedule);

      if (mounted) {
        ref.invalidate(feedingSchedulesProvider);
        context.showSnackBar('Feeding schedule added!');
        Navigator.of(context).pop();
      }
    } catch (e) {
      if (mounted) {
        context.showSnackBar('Error: $e', isError: true);
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Padding(
      padding: EdgeInsets.only(
        left: 24,
        right: 24,
        top: 24,
        bottom: MediaQuery.of(context).viewInsets.bottom + 24,
      ),
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text('Add Feeding Schedule', style: theme.textTheme.titleLarge),
            const SizedBox(height: 16),
            TextFormField(
              controller: _foodTypeController,
              decoration: const InputDecoration(
                labelText: 'Food type *',
                hintText: 'e.g., Dry kibble, Wet food, Raw',
                prefixIcon: Icon(Icons.restaurant),
              ),
              textCapitalization: TextCapitalization.words,
            ),
            const SizedBox(height: 12),
            TextFormField(
              controller: _amountController,
              decoration: const InputDecoration(
                labelText: 'Amount *',
                hintText: 'e.g., 1 cup, 1/2 can, 200g',
                prefixIcon: Icon(Icons.scale),
              ),
            ),
            const SizedBox(height: 16),
            Text('Feeding Times', style: theme.textTheme.titleSmall),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              children: [
                ..._feedingHours.map((hour) {
                  final label =
                      '${hour > 12 ? hour - 12 : (hour == 0 ? 12 : hour)}:00 ${hour >= 12 ? 'PM' : 'AM'}';
                  return Chip(
                    label: Text(label),
                    onDeleted: () {
                      setState(() => _feedingHours.remove(hour));
                    },
                  );
                }),
                ActionChip(
                  avatar: const Icon(Icons.add, size: 18),
                  label: const Text('Add time'),
                  onPressed: _addFeedingTime,
                ),
              ],
            ),
            const SizedBox(height: 24),
            FilledButton(
              onPressed: _isLoading ? null : _save,
              child: _isLoading
                  ? const SizedBox(
                      height: 20,
                      width: 20,
                      child: CircularProgressIndicator(strokeWidth: 2),
                    )
                  : const Text('Save Schedule'),
            ),
          ],
        ),
      ),
    );
  }
}
