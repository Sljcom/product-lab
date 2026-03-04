import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_constants.dart';
import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/medication_providers.dart';
import '../../../shared/widgets/empty_state.dart';
import '../../../shared/widgets/loading_indicator.dart';
import '../domain/medication.dart';
import 'medication_confirm_sheet.dart';

class MedicationsScreen extends ConsumerWidget {
  final int petId;

  const MedicationsScreen({super.key, required this.petId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final medsAsync = ref.watch(medicationsForPetProvider(petId));
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Medications'),
      ),
      body: medsAsync.when(
        data: (meds) {
          if (meds.isEmpty) {
            return EmptyState(
              icon: Icons.medication_outlined,
              title: 'No medications',
              subtitle: 'Add medications to track doses and get reminders.',
              actionLabel: 'Add Medication',
              onAction: () => context.push('/pet/$petId/medication/add'),
            );
          }

          return ListView.builder(
            padding: const EdgeInsets.all(16),
            itemCount: meds.length,
            itemBuilder: (context, index) {
              final med = meds[index];
              return _MedicationCard(
                medication: med,
                petId: petId,
              );
            },
          );
        },
        loading: () => const LoadingIndicator(),
        error: (e, _) => Center(child: Text('Error: $e')),
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => context.push('/pet/$petId/medication/add'),
        icon: const Icon(Icons.add),
        label: const Text('Add Medication'),
      ),
    );
  }
}

class _MedicationCard extends ConsumerWidget {
  final Medication medication;
  final int petId;

  const _MedicationCard({required this.medication, required this.petId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final adherence = ref.watch(adherenceRateProvider(medication.id));

    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: InkWell(
        onTap: () => context.push('/pet/$petId/medication/${medication.id}/edit'),
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Icon(Icons.medication, color: theme.colorScheme.primary),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          medication.name,
                          style: theme.textTheme.titleMedium?.copyWith(
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        Text(
                          '${medication.dosage} · ${AppConstants.frequencyLabel(medication.frequency)}',
                          style: theme.textTheme.bodySmall?.copyWith(
                            color: theme.colorScheme.onSurface.withOpacity(0.6),
                          ),
                        ),
                      ],
                    ),
                  ),
                  adherence.when(
                    data: (rate) => _AdherenceBadge(rate: rate),
                    loading: () => const SizedBox.shrink(),
                    error: (_, __) => const SizedBox.shrink(),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Text(
                    'Reminders: ${medication.reminderHours.map((h) => '${h > 12 ? h - 12 : h}${h >= 12 ? 'pm' : 'am'}').join(', ')}',
                    style: theme.textTheme.bodySmall,
                  ),
                  const Spacer(),
                  FilledButton.tonal(
                    onPressed: () {
                      showModalBottomSheet<void>(
                        context: context,
                        builder: (context) => MedicationConfirmSheet(
                          medication: medication,
                        ),
                      );
                    },
                    child: const Text('Mark Given'),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _AdherenceBadge extends StatelessWidget {
  final double rate;

  const _AdherenceBadge({required this.rate});

  @override
  Widget build(BuildContext context) {
    final percentage = (rate * 100).round();
    final color = rate >= 0.9
        ? Colors.green
        : rate >= 0.7
            ? Colors.orange
            : Colors.red;

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: color.withOpacity(0.15),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(
        '$percentage%',
        style: TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.bold,
          color: color,
        ),
      ),
    );
  }
}
