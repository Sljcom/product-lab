import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_constants.dart';
import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/pet_providers.dart';
import '../../pets/domain/pet.dart';

class AddFirstPetPage extends ConsumerStatefulWidget {
  final VoidCallback onPetAdded;

  const AddFirstPetPage({super.key, required this.onPetAdded});

  @override
  ConsumerState<AddFirstPetPage> createState() => _AddFirstPetPageState();
}

class _AddFirstPetPageState extends ConsumerState<AddFirstPetPage> {
  final _nameController = TextEditingController();
  String _selectedSpecies = AppConstants.defaultSpecies.first;
  bool _isLoading = false;

  @override
  void dispose() {
    _nameController.dispose();
    super.dispose();
  }

  Future<void> _addPet() async {
    if (_nameController.text.trim().isEmpty) {
      context.showSnackBar('Please enter your pet\'s name', isError: true);
      return;
    }

    setState(() => _isLoading = true);

    try {
      final repo = ref.read(petRepositoryProvider);
      final name = _nameController.text.trim();
      final pet = Pet(
        id: 0,
        name: name,
        species: _selectedSpecies,
        createdAt: DateTime.now(),
      );
      await repo.add(pet);

      if (mounted) {
        ref.invalidate(allPetsProvider);
        context.showSnackBar('$name added!');
        widget.onPetAdded();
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

    return SingleChildScrollView(
      padding: const EdgeInsets.all(32),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const SizedBox(height: 16),
          Icon(
            Icons.add_circle_outline,
            size: 64,
            color: theme.colorScheme.primary,
          ),
          const SizedBox(height: 16),
          Text(
            'Add Your First Pet',
            style: theme.textTheme.headlineSmall?.copyWith(
              fontWeight: FontWeight.bold,
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 8),
          Text(
            'You can always add more pets and details later.',
            style: theme.textTheme.bodyMedium?.copyWith(
              color: theme.colorScheme.onSurface.withOpacity(0.6),
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 32),

          TextFormField(
            controller: _nameController,
            decoration: const InputDecoration(
              labelText: 'Pet\'s name',
              prefixIcon: Icon(Icons.pets),
            ),
            textCapitalization: TextCapitalization.words,
          ),
          const SizedBox(height: 16),

          Text('Species', style: theme.textTheme.titleSmall),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: AppConstants.defaultSpecies
                .map((species) => ChoiceChip(
                      label: Text(species),
                      selected: _selectedSpecies == species,
                      onSelected: (selected) {
                        if (selected) {
                          setState(() => _selectedSpecies = species);
                        }
                      },
                    ))
                .toList(),
          ),
          const SizedBox(height: 32),

          FilledButton.icon(
            onPressed: _isLoading ? null : _addPet,
            icon: _isLoading
                ? const SizedBox(
                    height: 20,
                    width: 20,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                : const Icon(Icons.check),
            label: const Text('Add Pet'),
          ),
        ],
      ),
    );
  }
}
