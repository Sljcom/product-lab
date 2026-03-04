import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/extensions/date_extensions.dart';
import '../../models/vaccination.dart';
import '../../providers/health_provider.dart';
import '../../widgets/empty_state.dart';

class VaccinationsTab extends ConsumerWidget {
  const VaccinationsTab({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final vaccinations = ref.watch(vaccinationsProvider);

    if (vaccinations.isEmpty) {
      return const EmptyState(
        icon: Icons.vaccines,
        title: 'No vaccination records',
        subtitle:
            'Vaccination schedule will be populated based on your child\'s age.',
      );
    }

    final grouped = <String, List<Vaccination>>{};
    for (final v in vaccinations) {
      final key = _ageGroupLabel(v.scheduledAgeMonths);
      grouped.putIfAbsent(key, () => []).add(v);
    }

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        for (final entry in grouped.entries) ...[
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 8),
            child: Text(
              entry.key,
              style: theme.textTheme.titleSmall?.copyWith(
                fontWeight: FontWeight.w600,
                color: theme.colorScheme.primary,
              ),
            ),
          ),
          for (final vaccine in entry.value)
            Card(
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                leading: Icon(
                  vaccine.isGiven ? Icons.check_circle : Icons.circle_outlined,
                  color: vaccine.isGiven
                      ? Colors.green
                      : vaccine.status == VaccinationStatus.skipped
                          ? Colors.orange
                          : theme.colorScheme.outline,
                ),
                title: Text(vaccine.name),
                subtitle: Text(vaccine.isGiven && vaccine.givenDate != null
                    ? 'Given: ${vaccine.givenDate!.formattedDate}'
                    : vaccine.status.displayName),
                trailing: PopupMenuButton<VaccinationStatus>(
                  onSelected: (status) async {
                    final repo = ref.read(healthRepositoryProvider);
                    await repo.saveVaccination(vaccine.copyWith(
                      status: status,
                      givenDate: status == VaccinationStatus.given
                          ? DateTime.now()
                          : null,
                    ));
                    ref.invalidate(vaccinationsProvider);
                  },
                  itemBuilder: (context) => VaccinationStatus.values
                      .map((s) => PopupMenuItem(
                            value: s,
                            child: Text(s.displayName),
                          ))
                      .toList(),
                ),
              ),
            ),
        ],
      ],
    );
  }

  String _ageGroupLabel(int months) {
    if (months == 0) return 'Birth';
    if (months < 12) return '$months months';
    if (months < 24) return '${months ~/ 12} year${months >= 24 ? 's' : ''}';
    return '${months ~/ 12} years';
  }
}
