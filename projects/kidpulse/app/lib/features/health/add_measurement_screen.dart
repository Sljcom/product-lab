import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:uuid/uuid.dart';
import '../../core/extensions/context_extensions.dart';
import '../../models/growth_entry.dart';
import '../../providers/child_provider.dart';
import '../../providers/health_provider.dart';
import '../../widgets/date_picker_field.dart';

class AddMeasurementScreen extends ConsumerStatefulWidget {
  const AddMeasurementScreen({super.key});

  @override
  ConsumerState<AddMeasurementScreen> createState() =>
      _AddMeasurementScreenState();
}

class _AddMeasurementScreenState
    extends ConsumerState<AddMeasurementScreen> {
  final _weightController = TextEditingController();
  final _heightController = TextEditingController();
  final _headController = TextEditingController();
  final _notesController = TextEditingController();
  DateTime _date = DateTime.now();
  bool _isSaving = false;

  static const _uuid = Uuid();

  @override
  void dispose() {
    _weightController.dispose();
    _heightController.dispose();
    _headController.dispose();
    _notesController.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    final childId = ref.read(activeChildIdProvider);
    if (childId == null) return;

    final weight = double.tryParse(_weightController.text);
    final height = double.tryParse(_heightController.text);
    final head = double.tryParse(_headController.text);

    if (weight == null && height == null && head == null) {
      context.showSnackBar(
        'Please enter at least one measurement',
        isError: true,
      );
      return;
    }

    setState(() => _isSaving = true);

    try {
      final repo = ref.read(healthRepositoryProvider);
      await repo.saveGrowthEntry(GrowthEntry(
        id: _uuid.v4(),
        childId: childId,
        date: _date,
        weightKg: weight,
        heightCm: height,
        headCircumferenceCm: head,
        notes: _notesController.text.isEmpty
            ? null
            : _notesController.text,
      ));
      ref.invalidate(growthEntriesProvider);
      ref.invalidate(latestGrowthProvider);

      if (mounted) {
        context.showSnackBar('Measurement saved!');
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
    return Scaffold(
      appBar: AppBar(
        title: const Text('Add Measurement'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            DatePickerField(
              label: 'Date',
              value: _date,
              firstDate: DateTime(2010),
              lastDate: DateTime.now(),
              onChanged: (date) => setState(() => _date = date),
            ),
            const SizedBox(height: 20),
            TextFormField(
              controller: _weightController,
              decoration: const InputDecoration(
                labelText: 'Weight',
                prefixIcon: Icon(Icons.monitor_weight),
                suffixText: 'kg',
              ),
              keyboardType: const TextInputType.numberWithOptions(
                  decimal: true),
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _heightController,
              decoration: const InputDecoration(
                labelText: 'Height / Length',
                prefixIcon: Icon(Icons.straighten),
                suffixText: 'cm',
              ),
              keyboardType: const TextInputType.numberWithOptions(
                  decimal: true),
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _headController,
              decoration: const InputDecoration(
                labelText: 'Head Circumference',
                prefixIcon: Icon(Icons.circle_outlined),
                suffixText: 'cm',
              ),
              keyboardType: const TextInputType.numberWithOptions(
                  decimal: true),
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
