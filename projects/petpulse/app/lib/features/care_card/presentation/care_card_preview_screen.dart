import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:share_plus/share_plus.dart';

import '../../../shared/providers/feeding_providers.dart';
import '../../../shared/providers/medication_providers.dart';
import '../../../shared/providers/pet_providers.dart';
import '../../../shared/widgets/loading_indicator.dart';
import '../domain/care_card_service.dart';

class CareCardPreviewScreen extends ConsumerWidget {
  final int petId;

  const CareCardPreviewScreen({super.key, required this.petId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final petAsync = ref.watch(petByIdProvider(petId));
    final medsAsync = ref.watch(medicationsForPetProvider(petId));
    final feedingAsync = ref.watch(feedingSchedulesProvider(petId));
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Care Card'),
      ),
      body: petAsync.when(
        data: (pet) {
          if (pet == null) {
            return const Center(child: Text('Pet not found'));
          }

          final meds = medsAsync.valueOrNull ?? [];
          final feeding = feedingAsync.valueOrNull ?? [];
          final careCard = CareCardData(
            pet: pet,
            medications: meds,
            feedingSchedules: feeding,
          );

          return ListView(
            padding: const EdgeInsets.all(16),
            children: [
              Card(
                color: theme.colorScheme.primaryContainer,
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        pet.name,
                        style: theme.textTheme.headlineSmall?.copyWith(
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
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 16),

              // Medications
              if (meds.isNotEmpty) ...[
                _CareSection(
                  title: 'Medications',
                  icon: Icons.medication_outlined,
                  children: meds
                      .map((m) => _CareItem(
                            title: '${m.name} — ${m.dosage}',
                            subtitle: m.notes,
                            trailing: m.reminderHours
                                .map((h) =>
                                    '${h > 12 ? h - 12 : (h == 0 ? 12 : h)}${h >= 12 ? 'pm' : 'am'}')
                                .join(', '),
                          ))
                      .toList(),
                ),
                const SizedBox(height: 12),
              ],

              // Feeding
              if (feeding.isNotEmpty) ...[
                _CareSection(
                  title: 'Feeding Schedule',
                  icon: Icons.restaurant_outlined,
                  children: feeding
                      .map((s) => _CareItem(
                            title: '${s.foodType} — ${s.amount}',
                            trailing: s.feedingHours
                                .map((h) =>
                                    '${h > 12 ? h - 12 : (h == 0 ? 12 : h)}${h >= 12 ? 'pm' : 'am'}')
                                .join(', '),
                          ))
                      .toList(),
                ),
                const SizedBox(height: 12),
              ],

              // Emergency vet
              if (pet.emergencyVetName != null) ...[
                _CareSection(
                  title: 'Emergency Vet',
                  icon: Icons.local_hospital_outlined,
                  children: [
                    _CareItem(
                      title: pet.emergencyVetName!,
                      subtitle: pet.emergencyVetPhone,
                    ),
                  ],
                ),
                const SizedBox(height: 12),
              ],

              const SizedBox(height: 24),

              // Share button
              FilledButton.icon(
                onPressed: () {
                  SharePlus.instance.share(ShareParams(
                    text: careCard.toShareableText(),
                    subject: 'Care Card for ${pet.name}',
                  ));
                },
                icon: const Icon(Icons.share),
                label: const Text('Share Care Card'),
                style: FilledButton.styleFrom(
                  minimumSize: const Size.fromHeight(48),
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'Share this with pet sitters, family, or your vet.',
                textAlign: TextAlign.center,
                style: theme.textTheme.bodySmall?.copyWith(
                  color: theme.colorScheme.onSurface.withOpacity(0.5),
                ),
              ),
            ],
          );
        },
        loading: () => const LoadingIndicator(message: 'Building care card...'),
        error: (e, _) => Center(child: Text('Error: $e')),
      ),
    );
  }
}

class _CareSection extends StatelessWidget {
  final String title;
  final IconData icon;
  final List<Widget> children;

  const _CareSection({
    required this.title,
    required this.icon,
    required this.children,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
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
            ...children,
          ],
        ),
      ),
    );
  }
}

class _CareItem extends StatelessWidget {
  final String title;
  final String? subtitle;
  final String? trailing;

  const _CareItem({
    required this.title,
    this.subtitle,
    this.trailing,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Padding(
      padding: const EdgeInsets.only(bottom: 6),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: theme.textTheme.bodyMedium),
                if (subtitle != null)
                  Text(
                    subtitle!,
                    style: theme.textTheme.bodySmall?.copyWith(
                      color: theme.colorScheme.onSurface.withOpacity(0.6),
                    ),
                  ),
              ],
            ),
          ),
          if (trailing != null)
            Text(
              trailing!,
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.primary,
              ),
            ),
        ],
      ),
    );
  }
}
