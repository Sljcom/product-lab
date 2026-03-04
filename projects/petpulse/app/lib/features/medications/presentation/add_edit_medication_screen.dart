import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_constants.dart';
import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/medication_providers.dart';
import '../../../shared/services/notification_service.dart';
import '../domain/medication.dart';

class AddEditMedicationScreen extends ConsumerStatefulWidget {
  final int petId;
  final int? medicationId;

  const AddEditMedicationScreen({
    super.key,
    required this.petId,
    this.medicationId,
  });

  @override
  ConsumerState<AddEditMedicationScreen> createState() =>
      _AddEditMedicationScreenState();
}

class _AddEditMedicationScreenState
    extends ConsumerState<AddEditMedicationScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _dosageController = TextEditingController();
  final _notesController = TextEditingController();
  final _customIntervalController = TextEditingController();

  String _frequency = AppConstants.daily;
  List<int> _reminderHours = [8];
  DateTime _startDate = DateTime.now();
  DateTime? _endDate;
  bool _isLoading = false;

  bool get _isEditing => widget.medicationId != null;

  @override
  void initState() {
    super.initState();
    if (_isEditing) {
      _loadMedication();
    }
  }

  Future<void> _loadMedication() async {
    final repo = ref.read(medicationRepositoryProvider);
    final med = await repo.getById(widget.medicationId!);
    if (med != null && mounted) {
      setState(() {
        _nameController.text = med.name;
        _dosageController.text = med.dosage;
        _notesController.text = med.notes ?? '';
        _frequency = med.frequency;
        _reminderHours = List<int>.from(med.reminderHours);
        _startDate = med.startDate;
        _endDate = med.endDate;
        if (med.customIntervalDays != null) {
          _customIntervalController.text = '${med.customIntervalDays}';
        }
      });
    }
  }

  @override
  void dispose() {
    _nameController.dispose();
    _dosageController.dispose();
    _notesController.dispose();
    _customIntervalController.dispose();
    super.dispose();
  }

  Future<void> _addReminderTime() async {
    final picked = await showTimePicker(
      context: context,
      initialTime: TimeOfDay(hour: _reminderHours.lastOrNull ?? 8, minute: 0),
    );
    if (picked != null && !_reminderHours.contains(picked.hour)) {
      setState(() {
        _reminderHours.add(picked.hour);
        _reminderHours.sort();
      });
    }
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;
    if (_reminderHours.isEmpty) {
      context.showSnackBar('Add at least one reminder time', isError: true);
      return;
    }

    setState(() => _isLoading = true);

    try {
      final repo = ref.read(medicationRepositoryProvider);

      final trimmedNotes = _notesController.text.trim();
      final customInterval = _frequency == AppConstants.custom
          ? int.tryParse(_customIntervalController.text)
          : null;

      if (_isEditing) {
        final existing = await repo.getById(widget.medicationId!);
        if (existing != null) {
          final updated = existing.copyWith(
            name: _nameController.text.trim(),
            dosage: _dosageController.text.trim(),
            frequency: _frequency,
            reminderHours: List<int>.from(_reminderHours),
            startDate: _startDate,
            endDate: _endDate,
            notes: trimmedNotes.isEmpty ? null : trimmedNotes,
            customIntervalDays: customInterval,
          );
          await repo.update(updated);
        }
      } else {
        final med = Medication(
          id: 0,
          petId: widget.petId,
          name: _nameController.text.trim(),
          dosage: _dosageController.text.trim(),
          frequency: _frequency,
          reminderHours: List<int>.from(_reminderHours),
          startDate: _startDate,
          endDate: _endDate,
          isActive: true,
          notes: trimmedNotes.isEmpty ? null : trimmedNotes,
          customIntervalDays: customInterval,
        );
        await repo.add(med);
      }

      if (mounted) {
        ref.invalidate(medicationsForPetProvider);
        context.showSnackBar(_isEditing ? 'Medication updated!' : 'Medication added!');
        context.pop();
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

    return Scaffold(
      appBar: AppBar(
        title: Text(_isEditing ? 'Edit Medication' : 'Add Medication'),
        actions: [
          if (_isEditing)
            IconButton(
              icon: Icon(Icons.delete_outline, color: theme.colorScheme.error),
              onPressed: () async {
                final confirm = await context.showConfirmDialog(
                  title: 'Delete medication?',
                  message: 'This will permanently delete this medication and its history.',
                  confirmText: 'Delete',
                  isDestructive: true,
                );
                if (confirm == true) {
                  final repo = ref.read(medicationRepositoryProvider);
                  await repo.delete(widget.medicationId!);
                  if (mounted) {
                    ref.invalidate(medicationsForPetProvider);
                    context.showSnackBar('Medication deleted');
                    context.pop();
                  }
                }
              },
            ),
        ],
      ),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            TextFormField(
              controller: _nameController,
              decoration: const InputDecoration(
                labelText: 'Medication name *',
                hintText: 'e.g., Insulin, Heartworm Pill',
                prefixIcon: Icon(Icons.medication),
              ),
              textCapitalization: TextCapitalization.words,
              validator: (v) =>
                  v == null || v.trim().isEmpty ? 'Required' : null,
            ),
            const SizedBox(height: 16),

            TextFormField(
              controller: _dosageController,
              decoration: const InputDecoration(
                labelText: 'Dosage *',
                hintText: 'e.g., 2 units, 1 tablet, 5ml',
                prefixIcon: Icon(Icons.scale),
              ),
              validator: (v) =>
                  v == null || v.trim().isEmpty ? 'Required' : null,
            ),
            const SizedBox(height: 16),

            // Frequency
            DropdownButtonFormField<String>(
              value: _frequency,
              decoration: const InputDecoration(
                labelText: 'Frequency *',
                prefixIcon: Icon(Icons.repeat),
              ),
              items: AppConstants.medicationFrequencies
                  .map((f) => DropdownMenuItem(
                        value: f,
                        child: Text(AppConstants.frequencyLabel(f)),
                      ))
                  .toList(),
              onChanged: (v) => setState(() => _frequency = v!),
            ),
            const SizedBox(height: 16),

            if (_frequency == AppConstants.custom)
              TextFormField(
                controller: _customIntervalController,
                decoration: const InputDecoration(
                  labelText: 'Every X days *',
                  prefixIcon: Icon(Icons.calendar_today),
                ),
                keyboardType: TextInputType.number,
                validator: (v) {
                  if (_frequency != AppConstants.custom) return null;
                  if (v == null || v.isEmpty) return 'Required';
                  final n = int.tryParse(v);
                  if (n == null || n < 1) return 'Enter a valid number';
                  return null;
                },
              ),

            // Reminder times
            const SizedBox(height: 24),
            Text('Reminder Times', style: theme.textTheme.titleSmall),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              children: [
                ..._reminderHours.map((hour) {
                  final label = '${hour > 12 ? hour - 12 : (hour == 0 ? 12 : hour)}:00 ${hour >= 12 ? 'PM' : 'AM'}';
                  return Chip(
                    label: Text(label),
                    onDeleted: () {
                      setState(() => _reminderHours.remove(hour));
                    },
                  );
                }),
                ActionChip(
                  avatar: const Icon(Icons.add, size: 18),
                  label: const Text('Add time'),
                  onPressed: _addReminderTime,
                ),
              ],
            ),
            const SizedBox(height: 16),

            TextFormField(
              controller: _notesController,
              decoration: const InputDecoration(
                labelText: 'Notes (optional)',
                hintText: 'e.g., Give with food',
                prefixIcon: Icon(Icons.notes),
              ),
              maxLines: 3,
            ),
            const SizedBox(height: 32),

            FilledButton(
              onPressed: _isLoading ? null : _save,
              child: _isLoading
                  ? const SizedBox(
                      height: 20,
                      width: 20,
                      child: CircularProgressIndicator(strokeWidth: 2),
                    )
                  : Text(_isEditing ? 'Save Changes' : 'Add Medication'),
            ),
          ],
        ),
      ),
    );
  }
}
