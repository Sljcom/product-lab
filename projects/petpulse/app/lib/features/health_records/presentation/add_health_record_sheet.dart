import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/common_vaccines.dart';
import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/health_record_providers.dart';
import '../../../shared/providers/pet_providers.dart';
import '../domain/health_record.dart';

class AddHealthRecordSheet extends ConsumerStatefulWidget {
  final int petId;

  const AddHealthRecordSheet({super.key, required this.petId});

  @override
  ConsumerState<AddHealthRecordSheet> createState() =>
      _AddHealthRecordSheetState();
}

class _AddHealthRecordSheetState extends ConsumerState<AddHealthRecordSheet> {
  final _formKey = GlobalKey<FormState>();
  final _titleController = TextEditingController();
  final _descriptionController = TextEditingController();
  final _vetClinicController = TextEditingController();

  String _type = 'vaccination';
  DateTime _date = DateTime.now();
  DateTime? _nextDueDate;
  bool _isLoading = false;

  @override
  void dispose() {
    _titleController.dispose();
    _descriptionController.dispose();
    _vetClinicController.dispose();
    super.dispose();
  }

  Future<void> _pickDate({bool isNextDue = false}) async {
    final picked = await showDatePicker(
      context: context,
      initialDate: isNextDue ? (_nextDueDate ?? DateTime.now()) : _date,
      firstDate: isNextDue ? DateTime.now() : DateTime(2000),
      lastDate: isNextDue ? DateTime(2035) : DateTime.now(),
    );
    if (picked != null) {
      setState(() {
        if (isNextDue) {
          _nextDueDate = picked;
        } else {
          _date = picked;
        }
      });
    }
  }

  void _selectPresetVaccine(String vaccineName) {
    setState(() {
      _titleController.text = vaccineName;
    });
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isLoading = true);

    try {
      final repo = ref.read(healthRecordRepositoryProvider);
      final trimmedDesc = _descriptionController.text.trim();
      final trimmedClinic = _vetClinicController.text.trim();
      final record = HealthRecord(
        id: 0,
        petId: widget.petId,
        type: _type,
        title: _titleController.text.trim(),
        description: trimmedDesc.isEmpty ? null : trimmedDesc,
        date: _date,
        nextDueDate: _type == 'vaccination' ? _nextDueDate : null,
        vetClinic: trimmedClinic.isEmpty ? null : trimmedClinic,
      );
      await repo.add(record);

      if (mounted) {
        ref.invalidate(healthRecordsForPetProvider);
        ref.invalidate(upcomingVaccinationsProvider);
        context.showSnackBar('Record added!');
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
    final petAsync = ref.watch(petByIdProvider(widget.petId));
    final species = petAsync.whenOrNull(data: (p) => p?.species) ?? 'Dog';
    final presets = CommonVaccines.forSpecies(species);

    return Padding(
      padding: EdgeInsets.only(
        left: 24,
        right: 24,
        top: 24,
        bottom: MediaQuery.of(context).viewInsets.bottom + 24,
      ),
      child: Form(
        key: _formKey,
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text('Add Health Record', style: theme.textTheme.titleLarge),
              const SizedBox(height: 16),

              SegmentedButton<String>(
                segments: const [
                  ButtonSegment(
                    value: 'vaccination',
                    label: Text('Vaccination'),
                    icon: Icon(Icons.vaccines),
                  ),
                  ButtonSegment(
                    value: 'note',
                    label: Text('Health Note'),
                    icon: Icon(Icons.note_alt_outlined),
                  ),
                ],
                selected: {_type},
                onSelectionChanged: (selected) {
                  setState(() => _type = selected.first);
                },
              ),
              const SizedBox(height: 16),

              if (_type == 'vaccination' && presets.isNotEmpty) ...[
                Text('Common vaccines:', style: theme.textTheme.bodySmall),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 8,
                  runSpacing: 4,
                  children: presets
                      .map((v) => ActionChip(
                            label: Text(v.name),
                            onPressed: () => _selectPresetVaccine(v.name),
                          ))
                      .toList(),
                ),
                const SizedBox(height: 12),
              ],

              TextFormField(
                controller: _titleController,
                decoration: InputDecoration(
                  labelText: _type == 'vaccination'
                      ? 'Vaccine name *'
                      : 'Title *',
                  hintText: _type == 'vaccination'
                      ? 'e.g., Rabies, DHPP'
                      : 'e.g., Limping on left leg',
                ),
                textCapitalization: TextCapitalization.words,
                validator: (v) =>
                    v == null || v.trim().isEmpty ? 'Required' : null,
              ),
              const SizedBox(height: 12),

              TextFormField(
                controller: _descriptionController,
                decoration: const InputDecoration(labelText: 'Notes (optional)'),
                maxLines: 3,
              ),
              const SizedBox(height: 12),

              ListTile(
                contentPadding: EdgeInsets.zero,
                leading: const Icon(Icons.calendar_today),
                title: Text('Date: ${_date.month}/${_date.day}/${_date.year}'),
                onTap: () => _pickDate(),
              ),

              if (_type == 'vaccination') ...[
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  leading: const Icon(Icons.event),
                  title: Text(_nextDueDate != null
                      ? 'Next due: ${_nextDueDate!.month}/${_nextDueDate!.day}/${_nextDueDate!.year}'
                      : 'Set next due date (optional)'),
                  trailing: _nextDueDate != null
                      ? IconButton(
                          icon: const Icon(Icons.clear),
                          onPressed: () => setState(() => _nextDueDate = null),
                        )
                      : null,
                  onTap: () => _pickDate(isNextDue: true),
                ),
              ],

              TextFormField(
                controller: _vetClinicController,
                decoration: const InputDecoration(
                  labelText: 'Vet/Clinic (optional)',
                  prefixIcon: Icon(Icons.local_hospital_outlined),
                ),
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
                    : const Text('Save Record'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
