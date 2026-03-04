import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:image_picker/image_picker.dart';

import '../../../core/constants/app_constants.dart';
import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/pet_providers.dart';
import '../../../shared/widgets/pet_avatar.dart';
import '../domain/pet.dart';

class AddEditPetScreen extends ConsumerStatefulWidget {
  final int? petId;

  const AddEditPetScreen({super.key, this.petId});

  @override
  ConsumerState<AddEditPetScreen> createState() => _AddEditPetScreenState();
}

class _AddEditPetScreenState extends ConsumerState<AddEditPetScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _breedController = TextEditingController();
  final _customSpeciesController = TextEditingController();
  final _emergencyVetNameController = TextEditingController();
  final _emergencyVetPhoneController = TextEditingController();

  String _selectedSpecies = AppConstants.defaultSpecies.first;
  bool _isCustomSpecies = false;
  DateTime? _birthdate;
  String? _photoPath;
  bool _isLoading = false;

  bool get _isEditing => widget.petId != null;

  @override
  void initState() {
    super.initState();
    if (_isEditing) {
      _loadPet();
    }
  }

  Future<void> _loadPet() async {
    final repo = ref.read(petRepositoryProvider);
    final pet = await repo.getById(widget.petId!);
    if (pet != null && mounted) {
      setState(() {
        _nameController.text = pet.name;
        _breedController.text = pet.breed ?? '';
        _birthdate = pet.birthdate;
        _photoPath = pet.photoPath;
        _emergencyVetNameController.text = pet.emergencyVetName ?? '';
        _emergencyVetPhoneController.text = pet.emergencyVetPhone ?? '';

        if (AppConstants.defaultSpecies.contains(pet.species)) {
          _selectedSpecies = pet.species;
          _isCustomSpecies = false;
        } else {
          _isCustomSpecies = true;
          _customSpeciesController.text = pet.species;
        }
      });
    }
  }

  @override
  void dispose() {
    _nameController.dispose();
    _breedController.dispose();
    _customSpeciesController.dispose();
    _emergencyVetNameController.dispose();
    _emergencyVetPhoneController.dispose();
    super.dispose();
  }

  Future<void> _pickPhoto() async {
    final picker = ImagePicker();
    final image = await picker.pickImage(
      source: ImageSource.gallery,
      maxWidth: 800,
      maxHeight: 800,
      imageQuality: 85,
    );
    if (image != null) {
      setState(() => _photoPath = image.path);
    }
  }

  Future<void> _pickBirthdate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _birthdate ?? DateTime.now(),
      firstDate: DateTime(2000),
      lastDate: DateTime.now(),
    );
    if (picked != null) {
      setState(() => _birthdate = picked);
    }
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isLoading = true);

    try {
      final repo = ref.read(petRepositoryProvider);
      final species = _isCustomSpecies
          ? _customSpeciesController.text.trim()
          : _selectedSpecies;

      final trimmedBreed = _breedController.text.trim();
      final trimmedVetName = _emergencyVetNameController.text.trim();
      final trimmedVetPhone = _emergencyVetPhoneController.text.trim();

      if (_isEditing) {
        final existing = await repo.getById(widget.petId!);
        if (existing != null) {
          final updated = existing.copyWith(
            name: _nameController.text.trim(),
            species: species,
            breed: trimmedBreed.isEmpty ? null : trimmedBreed,
            birthdate: _birthdate,
            photoPath: _photoPath,
            emergencyVetName: trimmedVetName.isEmpty ? null : trimmedVetName,
            emergencyVetPhone: trimmedVetPhone.isEmpty ? null : trimmedVetPhone,
          );
          await repo.update(updated);
        }
      } else {
        final pet = Pet(
          id: 0,
          name: _nameController.text.trim(),
          species: species,
          breed: trimmedBreed.isEmpty ? null : trimmedBreed,
          birthdate: _birthdate,
          photoPath: _photoPath,
          createdAt: DateTime.now(),
          emergencyVetName: trimmedVetName.isEmpty ? null : trimmedVetName,
          emergencyVetPhone: trimmedVetPhone.isEmpty ? null : trimmedVetPhone,
        );
        await repo.add(pet);
      }

      if (mounted) {
        ref.invalidate(allPetsProvider);
        ref.invalidate(petByIdProvider);
        context.showSnackBar(
          _isEditing ? 'Pet updated!' : 'Pet added!',
        );
        context.pop();
      }
    } catch (e) {
      if (mounted) {
        context.showSnackBar('Error saving pet: $e', isError: true);
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: Text(_isEditing ? 'Edit Pet' : 'Add Pet'),
      ),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            // Photo picker
            Center(
              child: GestureDetector(
                onTap: _pickPhoto,
                child: Stack(
                  children: [
                    PetAvatar(
                      photoPath: _photoPath,
                      species: _selectedSpecies,
                      name: _nameController.text.isEmpty ? 'Pet' : _nameController.text,
                      radius: 48,
                    ),
                    Positioned(
                      bottom: 0,
                      right: 0,
                      child: CircleAvatar(
                        radius: 16,
                        backgroundColor: theme.colorScheme.primary,
                        child: Icon(
                          Icons.camera_alt,
                          size: 16,
                          color: theme.colorScheme.onPrimary,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 24),

            // Name
            TextFormField(
              controller: _nameController,
              decoration: const InputDecoration(
                labelText: 'Name *',
                prefixIcon: Icon(Icons.pets),
              ),
              textCapitalization: TextCapitalization.words,
              validator: (value) {
                if (value == null || value.trim().isEmpty) {
                  return 'Please enter a name';
                }
                return null;
              },
            ),
            const SizedBox(height: 16),

            // Species dropdown
            DropdownButtonFormField<String>(
              value: _isCustomSpecies ? 'Custom' : _selectedSpecies,
              decoration: const InputDecoration(
                labelText: 'Species *',
                prefixIcon: Icon(Icons.category),
              ),
              items: [
                ...AppConstants.defaultSpecies.map((s) => DropdownMenuItem(
                      value: s,
                      child: Text(s),
                    )),
                const DropdownMenuItem(
                  value: 'Custom',
                  child: Text('Other...'),
                ),
              ],
              onChanged: (value) {
                setState(() {
                  if (value == 'Custom') {
                    _isCustomSpecies = true;
                  } else {
                    _isCustomSpecies = false;
                    _selectedSpecies = value!;
                  }
                });
              },
            ),

            if (_isCustomSpecies) ...[
              const SizedBox(height: 16),
              TextFormField(
                controller: _customSpeciesController,
                decoration: const InputDecoration(
                  labelText: 'Species name *',
                  hintText: 'e.g., Turtle, Ferret',
                ),
                validator: (value) {
                  if (_isCustomSpecies && (value == null || value.trim().isEmpty)) {
                    return 'Please enter the species';
                  }
                  return null;
                },
              ),
            ],
            const SizedBox(height: 16),

            // Breed
            TextFormField(
              controller: _breedController,
              decoration: const InputDecoration(
                labelText: 'Breed (optional)',
                prefixIcon: Icon(Icons.info_outline),
              ),
              textCapitalization: TextCapitalization.words,
            ),
            const SizedBox(height: 16),

            // Birthdate
            ListTile(
              leading: const Icon(Icons.cake_outlined),
              title: Text(_birthdate == null
                  ? 'Set birthdate (optional)'
                  : 'Born: ${_birthdate!.month}/${_birthdate!.day}/${_birthdate!.year}'),
              trailing: _birthdate != null
                  ? IconButton(
                      icon: const Icon(Icons.clear),
                      onPressed: () => setState(() => _birthdate = null),
                    )
                  : null,
              onTap: _pickBirthdate,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
                side: BorderSide(
                  color: theme.colorScheme.outline.withOpacity(0.3),
                ),
              ),
            ),
            const SizedBox(height: 24),

            // Emergency vet info
            Text(
              'Emergency Vet (optional)',
              style: theme.textTheme.titleSmall,
            ),
            const SizedBox(height: 8),
            TextFormField(
              controller: _emergencyVetNameController,
              decoration: const InputDecoration(
                labelText: 'Vet/Clinic name',
                prefixIcon: Icon(Icons.local_hospital_outlined),
              ),
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _emergencyVetPhoneController,
              decoration: const InputDecoration(
                labelText: 'Phone number',
                prefixIcon: Icon(Icons.phone_outlined),
              ),
              keyboardType: TextInputType.phone,
            ),
            const SizedBox(height: 32),

            // Save button
            FilledButton(
              onPressed: _isLoading ? null : _save,
              child: _isLoading
                  ? const SizedBox(
                      height: 20,
                      width: 20,
                      child: CircularProgressIndicator(strokeWidth: 2),
                    )
                  : Text(_isEditing ? 'Save Changes' : 'Add Pet'),
            ),
          ],
        ),
      ),
    );
  }
}
