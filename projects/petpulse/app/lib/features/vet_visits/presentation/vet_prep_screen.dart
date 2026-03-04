import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:share_plus/share_plus.dart';

import '../../../core/utils/date_utils.dart';
import '../../../shared/providers/health_record_providers.dart';
import '../../../shared/providers/medication_providers.dart';
import '../../../shared/providers/pet_providers.dart';
import '../../../shared/providers/vet_visit_providers.dart';
import '../../../shared/providers/weight_providers.dart';
import '../../../shared/widgets/loading_indicator.dart';

class VetPrepScreen extends ConsumerWidget {
  final int petId;

  const VetPrepScreen({super.key, required this.petId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final petAsync = ref.watch(petByIdProvider(petId));
    final medsAsync = ref.watch(medicationsForPetProvider(petId));
    final weightAsync = ref.watch(weightEntriesProvider(petId));
    final recordsAsync = ref.watch(healthRecordsForPetProvider(petId));
    final visitsAsync = ref.watch(vetVisitsForPetProvider(petId));
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Vet Visit Prep'),
        actions: [
          IconButton(
            icon: const Icon(Icons.share),
            tooltip: 'Share summary',
            onPressed: () {
              final summary = _buildTextSummary(ref);
              if (summary != null) {
                SharePlus.instance.share(ShareParams(
                  text: summary,
                  subject: 'Vet Visit Summary',
                ));
              }
            },
          ),
        ],
      ),
      body: petAsync.when(
        data: (pet) {
          if (pet == null) {
            return const Center(child: Text('Pet not found'));
          }

          return ListView(
            padding: const EdgeInsets.all(16),
            children: [
              // Pet info header
              Card(
                color: theme.colorScheme.primaryContainer,
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Vet Visit Summary for ${pet.name}',
                        style: theme.textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.bold,
                          color: theme.colorScheme.onPrimaryContainer,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        '${pet.species}${pet.breed != null ? ' · ${pet.breed}' : ''} · ${pet.ageDisplay}',
                        style: theme.textTheme.bodyMedium?.copyWith(
                          color: theme.colorScheme.onPrimaryContainer,
                        ),
                      ),
                      Text(
                        'Prepared: ${AppDateUtils.formatFull(DateTime.now())}',
                        style: theme.textTheme.bodySmall?.copyWith(
                          color: theme.colorScheme.onPrimaryContainer.withOpacity(0.7),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 16),

              // Weight trend
              _SectionCard(
                title: 'Weight Trend',
                icon: Icons.monitor_weight_outlined,
                child: weightAsync.when(
                  data: (entries) {
                    if (entries.isEmpty) {
                      return const Text('No weight entries recorded.');
                    }
                    final latest = entries.last;
                    final text = StringBuffer(
                      'Current: ${latest.weight} ${latest.unit}',
                    );
                    if (entries.length >= 2) {
                      final prev = entries[entries.length - 2];
                      final diff = latest.weight - prev.weight;
                      final sign = diff > 0 ? '+' : '';
                      text.write(
                        '\nChange: $sign${diff.toStringAsFixed(1)} ${latest.unit} since ${AppDateUtils.formatShort(prev.date)}',
                      );
                    }
                    return Text(text.toString());
                  },
                  loading: () => const LoadingIndicator(),
                  error: (e, _) => Text('Error: $e'),
                ),
              ),

              // Current medications
              _SectionCard(
                title: 'Current Medications',
                icon: Icons.medication_outlined,
                child: medsAsync.when(
                  data: (meds) {
                    if (meds.isEmpty) {
                      return const Text('No active medications.');
                    }
                    return Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: meds
                          .map((m) => Padding(
                                padding: const EdgeInsets.only(bottom: 4),
                                child: Text('• ${m.name} — ${m.dosage}'),
                              ))
                          .toList(),
                    );
                  },
                  loading: () => const LoadingIndicator(),
                  error: (e, _) => Text('Error: $e'),
                ),
              ),

              // Vaccination status
              _SectionCard(
                title: 'Vaccination Status',
                icon: Icons.vaccines_outlined,
                child: recordsAsync.when(
                  data: (records) {
                    final vaccinations = records
                        .where((r) => r.type == 'vaccination')
                        .toList();
                    if (vaccinations.isEmpty) {
                      return const Text('No vaccinations recorded.');
                    }
                    return Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: vaccinations
                          .take(10)
                          .map((r) {
                            final status = r.nextDueDate != null
                                ? (AppDateUtils.isOverdue(r.nextDueDate!)
                                    ? ' (OVERDUE)'
                                    : ' (next: ${AppDateUtils.formatShort(r.nextDueDate!)})')
                                : '';
                            return Padding(
                              padding: const EdgeInsets.only(bottom: 4),
                              child: Text(
                                '• ${r.title} — ${AppDateUtils.formatShort(r.date)}$status',
                              ),
                            );
                          })
                          .toList(),
                    );
                  },
                  loading: () => const LoadingIndicator(),
                  error: (e, _) => Text('Error: $e'),
                ),
              ),

              // Recent health notes
              _SectionCard(
                title: 'Recent Health Notes',
                icon: Icons.note_alt_outlined,
                child: recordsAsync.when(
                  data: (records) {
                    final notes = records
                        .where((r) => r.type == 'note')
                        .take(5)
                        .toList();
                    if (notes.isEmpty) {
                      return const Text('No recent health notes.');
                    }
                    return Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: notes
                          .map((r) => Padding(
                                padding: const EdgeInsets.only(bottom: 4),
                                child: Text(
                                  '• ${r.title} (${AppDateUtils.formatShort(r.date)})',
                                ),
                              ))
                          .toList(),
                    );
                  },
                  loading: () => const LoadingIndicator(),
                  error: (e, _) => Text('Error: $e'),
                ),
              ),

              // Last vet visit
              _SectionCard(
                title: 'Last Vet Visit',
                icon: Icons.local_hospital_outlined,
                child: visitsAsync.when(
                  data: (visits) {
                    final pastVisits = visits
                        .where((v) => !v.date.isAfter(DateTime.now()))
                        .toList();
                    if (pastVisits.isEmpty) {
                      return const Text('No previous vet visits recorded.');
                    }
                    final last = pastVisits.first;
                    return Text(
                      '${last.clinicName} — ${last.reason}\n${AppDateUtils.formatFull(last.date)}',
                    );
                  },
                  loading: () => const LoadingIndicator(),
                  error: (e, _) => Text('Error: $e'),
                ),
              ),

              const SizedBox(height: 24),
              Text(
                'Generated by PetPulse',
                textAlign: TextAlign.center,
                style: theme.textTheme.bodySmall?.copyWith(
                  color: theme.colorScheme.onSurface.withOpacity(0.4),
                ),
              ),
            ],
          );
        },
        loading: () => const Scaffold(
          body: LoadingIndicator(message: 'Preparing summary...'),
        ),
        error: (e, _) => Center(child: Text('Error: $e')),
      ),
    );
  }

  String? _buildTextSummary(WidgetRef ref) {
    final pet = ref.read(petByIdProvider(petId)).valueOrNull;
    if (pet == null) return null;

    final meds = ref.read(medicationsForPetProvider(petId)).valueOrNull ?? [];
    final records = ref.read(healthRecordsForPetProvider(petId)).valueOrNull ?? [];
    final weights = ref.read(weightEntriesProvider(petId)).valueOrNull ?? [];

    final buffer = StringBuffer();
    buffer.writeln('VET VISIT SUMMARY — ${pet.name}');
    buffer.writeln('${pet.species}${pet.breed != null ? ' · ${pet.breed}' : ''} · ${pet.ageDisplay}');
    buffer.writeln('Prepared: ${AppDateUtils.formatFull(DateTime.now())}');
    buffer.writeln();

    if (weights.isNotEmpty) {
      buffer.writeln('WEIGHT: ${weights.last.weight} ${weights.last.unit}');
      buffer.writeln();
    }

    if (meds.isNotEmpty) {
      buffer.writeln('MEDICATIONS:');
      for (final m in meds) {
        buffer.writeln('  • ${m.name} — ${m.dosage}');
      }
      buffer.writeln();
    }

    final vaccinations = records.where((r) => r.type == 'vaccination').toList();
    if (vaccinations.isNotEmpty) {
      buffer.writeln('VACCINATIONS:');
      for (final v in vaccinations.take(10)) {
        buffer.writeln('  • ${v.title} (${AppDateUtils.formatShort(v.date)})');
      }
      buffer.writeln();
    }

    buffer.writeln('— Generated by PetPulse');
    return buffer.toString();
  }
}

class _SectionCard extends StatelessWidget {
  final String title;
  final IconData icon;
  final Widget child;

  const _SectionCard({
    required this.title,
    required this.icon,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, size: 20, color: theme.colorScheme.primary),
                const SizedBox(width: 8),
                Text(
                  title,
                  style: theme.textTheme.titleSmall?.copyWith(
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            child,
          ],
        ),
      ),
    );
  }
}
