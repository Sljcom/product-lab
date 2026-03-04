import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_constants.dart';
import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/preferences_providers.dart';
import '../../../shared/providers/weight_providers.dart';
import '../domain/weight_entry.dart';

class AddWeightEntrySheet extends ConsumerStatefulWidget {
  final int petId;

  const AddWeightEntrySheet({super.key, required this.petId});

  @override
  ConsumerState<AddWeightEntrySheet> createState() =>
      _AddWeightEntrySheetState();
}

class _AddWeightEntrySheetState extends ConsumerState<AddWeightEntrySheet> {
  final _weightController = TextEditingController();
  DateTime _date = DateTime.now();
  String _unit = AppConstants.lbs;
  bool _isLoading = false;

  @override
  void initState() {
    super.initState();
    _unit = ref.read(weightUnitProvider);
  }

  @override
  void dispose() {
    _weightController.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    final weight = double.tryParse(_weightController.text.trim());
    if (weight == null || weight <= 0) {
      context.showSnackBar('Please enter a valid weight', isError: true);
      return;
    }

    setState(() => _isLoading = true);

    try {
      final repo = ref.read(weightRepositoryProvider);
      final entry = WeightEntry(
        id: 0,
        petId: widget.petId,
        weight: weight,
        unit: _unit,
        date: _date,
      );
      await repo.add(entry);

      if (mounted) {
        ref.invalidate(weightEntriesProvider);
        ref.invalidate(latestWeightProvider);
        context.showSnackBar('Weight recorded!');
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
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text('Add Weight', style: theme.textTheme.titleLarge),
          const SizedBox(height: 16),
          Row(
            children: [
              Expanded(
                flex: 3,
                child: TextFormField(
                  controller: _weightController,
                  decoration: const InputDecoration(
                    labelText: 'Weight',
                    prefixIcon: Icon(Icons.monitor_weight),
                  ),
                  keyboardType: const TextInputType.numberWithOptions(decimal: true),
                  autofocus: true,
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: SegmentedButton<String>(
                  segments: AppConstants.weightUnits
                      .map((u) => ButtonSegment(value: u, label: Text(u)))
                      .toList(),
                  selected: {_unit},
                  onSelectionChanged: (v) => setState(() => _unit = v.first),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          ListTile(
            contentPadding: EdgeInsets.zero,
            leading: const Icon(Icons.calendar_today),
            title: Text('Date: ${_date.month}/${_date.day}/${_date.year}'),
            onTap: () async {
              final picked = await showDatePicker(
                context: context,
                initialDate: _date,
                firstDate: DateTime(2000),
                lastDate: DateTime.now(),
              );
              if (picked != null) setState(() => _date = picked);
            },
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
                : const Text('Save'),
          ),
        ],
      ),
    );
  }
}
