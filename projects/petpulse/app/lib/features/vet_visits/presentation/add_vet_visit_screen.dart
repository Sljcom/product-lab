import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/vet_visit_providers.dart';
import '../domain/vet_visit.dart';

class AddVetVisitScreen extends ConsumerStatefulWidget {
  final int petId;

  const AddVetVisitScreen({super.key, required this.petId});

  @override
  ConsumerState<AddVetVisitScreen> createState() => _AddVetVisitScreenState();
}

class _AddVetVisitScreenState extends ConsumerState<AddVetVisitScreen> {
  final _formKey = GlobalKey<FormState>();
  final _clinicController = TextEditingController();
  final _reasonController = TextEditingController();
  final _notesController = TextEditingController();
  final _costController = TextEditingController();

  DateTime _date = DateTime.now();
  bool _isLoading = false;

  @override
  void dispose() {
    _clinicController.dispose();
    _reasonController.dispose();
    _notesController.dispose();
    _costController.dispose();
    super.dispose();
  }

  Future<void> _pickDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _date,
      firstDate: DateTime(2000),
      lastDate: DateTime(2035),
    );
    if (picked != null) {
      setState(() => _date = picked);
    }
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isLoading = true);

    try {
      final repo = ref.read(vetVisitRepositoryProvider);
      final trimmedNotes = _notesController.text.trim();
      final trimmedCost = _costController.text.trim();
      final visit = VetVisit(
        id: 0,
        petId: widget.petId,
        date: _date,
        clinicName: _clinicController.text.trim(),
        reason: _reasonController.text.trim(),
        notes: trimmedNotes.isEmpty ? null : trimmedNotes,
        cost: trimmedCost.isEmpty ? null : double.tryParse(trimmedCost),
        isUpcoming: _date.isAfter(DateTime.now()),
      );
      await repo.add(visit);

      if (mounted) {
        ref.invalidate(vetVisitsForPetProvider);
        ref.invalidate(upcomingVetVisitsProvider);
        context.showSnackBar('Vet visit added!');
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
    return Scaffold(
      appBar: AppBar(title: const Text('Add Vet Visit')),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            TextFormField(
              controller: _clinicController,
              decoration: const InputDecoration(
                labelText: 'Vet/Clinic name *',
                prefixIcon: Icon(Icons.local_hospital),
              ),
              textCapitalization: TextCapitalization.words,
              validator: (v) =>
                  v == null || v.trim().isEmpty ? 'Required' : null,
            ),
            const SizedBox(height: 16),

            TextFormField(
              controller: _reasonController,
              decoration: const InputDecoration(
                labelText: 'Reason *',
                hintText: 'e.g., Annual checkup, Vaccination, Illness',
                prefixIcon: Icon(Icons.description),
              ),
              textCapitalization: TextCapitalization.sentences,
              validator: (v) =>
                  v == null || v.trim().isEmpty ? 'Required' : null,
            ),
            const SizedBox(height: 16),

            ListTile(
              leading: const Icon(Icons.calendar_today),
              title: Text('Date: ${_date.month}/${_date.day}/${_date.year}'),
              onTap: _pickDate,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
                side: BorderSide(
                  color: Theme.of(context).colorScheme.outline.withOpacity(0.3),
                ),
              ),
            ),
            const SizedBox(height: 16),

            TextFormField(
              controller: _notesController,
              decoration: const InputDecoration(
                labelText: 'Notes (optional)',
                prefixIcon: Icon(Icons.notes),
              ),
              maxLines: 3,
            ),
            const SizedBox(height: 16),

            TextFormField(
              controller: _costController,
              decoration: const InputDecoration(
                labelText: 'Cost (optional)',
                prefixIcon: Icon(Icons.attach_money),
              ),
              keyboardType: const TextInputType.numberWithOptions(decimal: true),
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
                  : const Text('Save Visit'),
            ),
          ],
        ),
      ),
    );
  }
}
