import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/medication_providers.dart';
import '../domain/medication.dart';
import '../domain/medication_log.dart';

class MedicationConfirmSheet extends ConsumerStatefulWidget {
  final Medication medication;

  const MedicationConfirmSheet({super.key, required this.medication});

  @override
  ConsumerState<MedicationConfirmSheet> createState() =>
      _MedicationConfirmSheetState();
}

class _MedicationConfirmSheetState
    extends ConsumerState<MedicationConfirmSheet> {
  final _givenByController = TextEditingController();
  bool _isLoading = false;

  @override
  void dispose() {
    _givenByController.dispose();
    super.dispose();
  }

  Future<void> _markAsGiven() async {
    setState(() => _isLoading = true);

    try {
      final repo = ref.read(medicationRepositoryProvider);
      final trimmedGivenBy = _givenByController.text.trim();
      final log = MedicationLog(
        id: 0,
        medicationId: widget.medication.id,
        scheduledTime: DateTime.now(),
        givenTime: DateTime.now(),
        wasGiven: true,
        givenBy: trimmedGivenBy.isEmpty ? null : trimmedGivenBy,
      );
      await repo.addLog(log);

      if (mounted) {
        ref.invalidate(medicationLogsProvider);
        ref.invalidate(adherenceRateProvider);
        context.showSnackBar('${widget.medication.name} marked as given!');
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

  Future<void> _markAsMissed() async {
    setState(() => _isLoading = true);

    try {
      final repo = ref.read(medicationRepositoryProvider);
      final log = MedicationLog(
        id: 0,
        medicationId: widget.medication.id,
        scheduledTime: DateTime.now(),
        wasGiven: false,
      );
      await repo.addLog(log);

      if (mounted) {
        ref.invalidate(medicationLogsProvider);
        ref.invalidate(adherenceRateProvider);
        context.showSnackBar('${widget.medication.name} marked as missed');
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
          Row(
            children: [
              Icon(Icons.medication, color: theme.colorScheme.primary),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  widget.medication.name,
                  style: theme.textTheme.titleLarge,
                ),
              ),
            ],
          ),
          const SizedBox(height: 4),
          Text(
            'Dosage: ${widget.medication.dosage}',
            style: theme.textTheme.bodyMedium?.copyWith(
              color: theme.colorScheme.onSurface.withOpacity(0.6),
            ),
          ),
          const SizedBox(height: 16),
          TextFormField(
            controller: _givenByController,
            decoration: const InputDecoration(
              labelText: 'Given by (optional)',
              hintText: 'Your name',
              prefixIcon: Icon(Icons.person_outline),
            ),
          ),
          const SizedBox(height: 24),
          Row(
            children: [
              Expanded(
                child: OutlinedButton(
                  onPressed: _isLoading ? null : _markAsMissed,
                  style: OutlinedButton.styleFrom(
                    foregroundColor: theme.colorScheme.error,
                  ),
                  child: const Text('Missed'),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                flex: 2,
                child: FilledButton.icon(
                  onPressed: _isLoading ? null : _markAsGiven,
                  icon: const Icon(Icons.check),
                  label: const Text('Mark as Given'),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
