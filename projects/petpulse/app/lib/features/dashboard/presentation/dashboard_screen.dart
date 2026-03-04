import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../shared/providers/pet_providers.dart';
import '../../../shared/widgets/empty_state.dart';
import '../../../shared/widgets/loading_indicator.dart';
import 'pet_summary_card.dart';

class DashboardScreen extends ConsumerWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final petsAsync = ref.watch(allPetsProvider);
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: Row(
          children: [
            Icon(Icons.pets, color: theme.colorScheme.primary),
            const SizedBox(width: 8),
            const Text('PetPulse'),
          ],
        ),
      ),
      body: petsAsync.when(
        data: (pets) {
          if (pets.isEmpty) {
            return EmptyState(
              icon: Icons.pets,
              title: 'No pets yet',
              subtitle: 'Add your first pet to get started!',
              actionLabel: 'Add Pet',
              onAction: () => context.push('/pet/add'),
            );
          }

          return ListView.builder(
            padding: const EdgeInsets.all(16),
            itemCount: pets.length,
            itemBuilder: (context, index) {
              return Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: PetSummaryCard(pet: pets[index]),
              );
            },
          );
        },
        loading: () => const LoadingIndicator(message: 'Loading your pets...'),
        error: (error, _) => Center(
          child: Text('Error loading pets: $error'),
        ),
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => context.push('/pet/add'),
        icon: const Icon(Icons.add),
        label: const Text('Add Pet'),
      ),
    );
  }
}
