import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:uuid/uuid.dart';
import '../../core/extensions/context_extensions.dart';
import '../../core/extensions/date_extensions.dart';
import '../../models/medication.dart';
import '../../providers/child_provider.dart';
import '../../providers/health_provider.dart';
import '../../widgets/empty_state.dart';

class MedicationsTab extends ConsumerWidget {
  const MedicationsTab({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final medications = ref.watch(medicationsProvider);
    final activeMeds = ref.watch(activeMedicationsProvider);

    return Scaffold(
      body: medications.isEmpty
          ? const EmptyState(
              icon: Icons.medication,
              title: 'No medications',
              subtitle: 'Tap + to add a medication.',
            )
          : ListView(
              padding: const EdgeInsets.all(16),
              children: [
                if (activeMeds.isNotEmpty) ...[
                  Text(
                    'Active',
                    style: theme.textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                  const SizedBox(height: 8),
                  for (final med in activeMeds)
                    _MedicationCard(medication: med),
                  const SizedBox(height: 16),
                ],
                if (medications.length > activeMeds.length) ...[
                  Text(
                    'Past',
                    style: theme.textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w600,
                      color: theme.colorScheme.onSurface
                          .withValues(alpha: 0.6),
                    ),
                  ),
                  const SizedBox(height: 8),
                  for (final med
                      in medications.where((m) => !m.isActive))
                    _MedicationCard(medication: med, isPast: true),
                ],
              ],
            ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => _showAddMedicationDialog(context, ref),
        child: const Icon(Icons.add),
      ),
    );
  }

  void _showAddMedicationDialog(BuildContext context, WidgetRef ref) {
    final nameController = TextEditingController();
    final dosageController = TextEditingController();
    final frequencyController = TextEditingController();

    showDialog<void>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: const Text('Add Medication'),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: nameController,
                decoration: const InputDecoration(labelText: 'Medication name'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: dosageController,
                decoration: const InputDecoration(
                  labelText: 'Dosage',
                  hintText: 'e.g., 5ml',
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: frequencyController,
                decoration: const InputDecoration(
                  labelText: 'Frequency',
                  hintText: 'e.g., Twice daily',
                ),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () async {
              if (nameController.text.trim().isEmpty) return;
              final childId = ref.read(activeChildIdProvider);
              if (childId == null) return;

              final repo = ref.read(healthRepositoryProvider);
              await repo.saveMedication(Medication(
                id: const Uuid().v4(),
                childId: childId,
                name: nameController.text.trim(),
                dosage: dosageController.text.trim(),
                frequency: frequencyController.text.trim(),
                startDate: DateTime.now(),
              ));
              ref.invalidate(medicationsProvider);
              ref.invalidate(activeMedicationsProvider);

              if (dialogContext.mounted) {
                Navigator.pop(dialogContext);
              }
            },
            child: const Text('Save'),
          ),
        ],
      ),
    );
  }
}

class _MedicationCard extends StatelessWidget {
  final Medication medication;
  final bool isPast;

  const _MedicationCard({
    required this.medication,
    this.isPast = false,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(
          Icons.medication,
          color: isPast
              ? theme.colorScheme.outline
              : theme.colorScheme.primary,
        ),
        title: Text(
          medication.name,
          style: isPast
              ? TextStyle(
                  color: theme.colorScheme.onSurface.withValues(alpha: 0.5))
              : null,
        ),
        subtitle: Text(
          '${medication.dosage} - ${medication.frequency}\nStarted: ${medication.startDate.formattedDate}',
        ),
        isThreeLine: true,
      ),
    );
  }
}
