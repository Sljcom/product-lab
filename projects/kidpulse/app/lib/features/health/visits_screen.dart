import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:uuid/uuid.dart';
import '../../core/extensions/date_extensions.dart';
import '../../models/medical_visit.dart';
import '../../providers/child_provider.dart';
import '../../providers/health_provider.dart';
import '../../widgets/empty_state.dart';

class VisitsTab extends ConsumerWidget {
  const VisitsTab({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final visits = ref.watch(medicalVisitsProvider);

    return Scaffold(
      body: visits.isEmpty
          ? const EmptyState(
              icon: Icons.local_hospital,
              title: 'No medical visits logged',
              subtitle: 'Tap + to log a pediatrician visit.',
            )
          : ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: visits.length,
              itemBuilder: (context, index) {
                final visit = visits[index];
                return Card(
                  margin: const EdgeInsets.only(bottom: 8),
                  child: ListTile(
                    leading: Icon(
                      Icons.local_hospital,
                      color: theme.colorScheme.primary,
                    ),
                    title: Text(visit.reason),
                    subtitle: Text([
                      visit.date.formattedDate,
                      if (visit.provider != null) visit.provider!,
                      if (visit.notes != null && visit.notes!.isNotEmpty)
                        visit.notes!,
                    ].join(' - ')),
                    isThreeLine:
                        visit.provider != null || visit.notes != null,
                  ),
                );
              },
            ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => _showAddVisitDialog(context, ref),
        child: const Icon(Icons.add),
      ),
    );
  }

  void _showAddVisitDialog(BuildContext context, WidgetRef ref) {
    final reasonController = TextEditingController();
    final providerController = TextEditingController();
    final notesController = TextEditingController();
    DateTime visitDate = DateTime.now();

    showDialog<void>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (context, setDialogState) => AlertDialog(
          title: const Text('Log Medical Visit'),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: reasonController,
                  decoration: const InputDecoration(
                    labelText: 'Reason for visit',
                    hintText: 'e.g., 6-month well visit',
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: providerController,
                  decoration: const InputDecoration(
                    labelText: 'Provider (optional)',
                    hintText: 'e.g., Dr. Smith',
                  ),
                ),
                const SizedBox(height: 12),
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  leading: const Icon(Icons.calendar_today),
                  title: Text(visitDate.formattedDate),
                  onTap: () async {
                    final date = await showDatePicker(
                      context: context,
                      initialDate: visitDate,
                      firstDate: DateTime(2010),
                      lastDate: DateTime.now(),
                    );
                    if (date != null) {
                      setDialogState(() => visitDate = date);
                    }
                  },
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: notesController,
                  decoration: const InputDecoration(
                    labelText: 'Notes (optional)',
                  ),
                  maxLines: 2,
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
                if (reasonController.text.trim().isEmpty) return;
                final childId = ref.read(activeChildIdProvider);
                if (childId == null) return;

                final repo = ref.read(healthRepositoryProvider);
                await repo.saveMedicalVisit(MedicalVisit(
                  id: const Uuid().v4(),
                  childId: childId,
                  date: visitDate,
                  reason: reasonController.text.trim(),
                  provider: providerController.text.isEmpty
                      ? null
                      : providerController.text.trim(),
                  notes: notesController.text.isEmpty
                      ? null
                      : notesController.text.trim(),
                ));
                ref.invalidate(medicalVisitsProvider);

                if (dialogContext.mounted) {
                  Navigator.pop(dialogContext);
                }
              },
              child: const Text('Save'),
            ),
          ],
        ),
      ),
    );
  }
}
