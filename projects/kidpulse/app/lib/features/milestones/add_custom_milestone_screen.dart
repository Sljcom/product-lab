import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:uuid/uuid.dart';
import '../../core/extensions/context_extensions.dart';
import '../../models/milestone.dart';
import '../../providers/child_provider.dart';
import '../../providers/milestone_provider.dart';

class AddCustomMilestoneScreen extends ConsumerStatefulWidget {
  const AddCustomMilestoneScreen({super.key});

  @override
  ConsumerState<AddCustomMilestoneScreen> createState() =>
      _AddCustomMilestoneScreenState();
}

class _AddCustomMilestoneScreenState
    extends ConsumerState<AddCustomMilestoneScreen> {
  final _formKey = GlobalKey<FormState>();
  final _titleController = TextEditingController();
  final _notesController = TextEditingController();
  MilestoneCategory _category = MilestoneCategory.motor;
  DateTime _achievedDate = DateTime.now();
  bool _isSaving = false;

  static const _uuid = Uuid();

  @override
  void dispose() {
    _titleController.dispose();
    _notesController.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;

    final childId = ref.read(activeChildIdProvider);
    final child = ref.read(activeChildProvider);
    if (childId == null || child == null) return;

    setState(() => _isSaving = true);

    try {
      final milestone = Milestone(
        id: _uuid.v4(),
        childId: childId,
        title: _titleController.text.trim(),
        category: _category,
        ageMonthsExpected: child.ageInMonths,
        achievedDate: _achievedDate,
        isCustom: true,
        notes: _notesController.text.isEmpty
            ? null
            : _notesController.text,
      );

      final repo = ref.read(milestoneRepositoryProvider);
      await repo.save(milestone);
      ref.invalidate(milestonesProvider);
      ref.invalidate(milestoneProgressProvider);

      if (mounted) {
        context.showSnackBar('Milestone added!');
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
        title: const Text('Add Custom Milestone'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              TextFormField(
                controller: _titleController,
                decoration: const InputDecoration(
                  labelText: 'Milestone title',
                  hintText: 'e.g., First word: Mama',
                  prefixIcon: Icon(Icons.emoji_events),
                ),
                validator: (value) {
                  if (value == null || value.trim().isEmpty) {
                    return 'Please enter a title';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 20),
              Text('Category', style: theme.textTheme.titleSmall),
              const SizedBox(height: 8),
              SegmentedButton<MilestoneCategory>(
                segments: MilestoneCategory.values
                    .map((c) => ButtonSegment(
                          value: c,
                          label: Text(c.displayName),
                        ))
                    .toList(),
                selected: {_category},
                onSelectionChanged: (selected) {
                  setState(() => _category = selected.first);
                },
              ),
              const SizedBox(height: 20),
              ListTile(
                leading: const Icon(Icons.calendar_today),
                title: const Text('Date achieved'),
                subtitle: Text(
                    '${_achievedDate.month}/${_achievedDate.day}/${_achievedDate.year}'),
                onTap: () async {
                  final date = await showDatePicker(
                    context: context,
                    initialDate: _achievedDate,
                    firstDate: DateTime(2010),
                    lastDate: DateTime.now(),
                  );
                  if (date != null) {
                    setState(() => _achievedDate = date);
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
                      : const Text('Save Milestone'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
