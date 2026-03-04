import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../core/router/app_router.dart';
import '../../core/extensions/context_extensions.dart';
import '../../providers/child_provider.dart';
import '../../widgets/date_picker_field.dart';

class AddChildScreen extends ConsumerStatefulWidget {
  const AddChildScreen({super.key});

  @override
  ConsumerState<AddChildScreen> createState() => _AddChildScreenState();
}

class _AddChildScreenState extends ConsumerState<AddChildScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  DateTime? _dateOfBirth;
  String? _gender;
  bool _isSaving = false;

  @override
  void dispose() {
    _nameController.dispose();
    super.dispose();
  }

  Future<void> _saveChild() async {
    if (!_formKey.currentState!.validate() || _dateOfBirth == null) {
      if (_dateOfBirth == null) {
        context.showSnackBar('Please select date of birth', isError: true);
      }
      return;
    }

    setState(() => _isSaving = true);

    try {
      final child = await ref.read(childListProvider.notifier).addChild(
            name: _nameController.text.trim(),
            dateOfBirth: _dateOfBirth!,
            gender: _gender,
          );
      ref.read(activeChildIdProvider.notifier).state = child.id;

      if (mounted) {
        context.go(AppRoutes.dashboard);
      }
    } catch (e) {
      if (mounted) {
        context.showSnackBar('Failed to save: $e', isError: true);
      }
    } finally {
      if (mounted) {
        setState(() => _isSaving = false);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Add Your Child'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                "Let's get started!",
                style: theme.textTheme.headlineSmall,
              ),
              const SizedBox(height: 8),
              Text(
                "Tell us about your child so we can personalize the experience.",
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.onSurface.withValues(alpha: 0.7),
                ),
              ),
              const SizedBox(height: 32),
              TextFormField(
                controller: _nameController,
                decoration: const InputDecoration(
                  labelText: "Child's name",
                  prefixIcon: Icon(Icons.person_outline),
                ),
                textCapitalization: TextCapitalization.words,
                validator: (value) {
                  if (value == null || value.trim().isEmpty) {
                    return 'Please enter a name';
                  }
                  if (value.trim().length > 50) {
                    return 'Name is too long';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 20),
              DatePickerField(
                label: 'Date of birth',
                value: _dateOfBirth,
                firstDate: DateTime(2010),
                lastDate: DateTime.now(),
                onChanged: (date) {
                  setState(() => _dateOfBirth = date);
                },
              ),
              const SizedBox(height: 20),
              DropdownButtonFormField<String>(
                value: _gender,
                decoration: const InputDecoration(
                  labelText: 'Gender (optional)',
                  prefixIcon: Icon(Icons.wc),
                ),
                items: const [
                  DropdownMenuItem(value: 'boy', child: Text('Boy')),
                  DropdownMenuItem(value: 'girl', child: Text('Girl')),
                  DropdownMenuItem(
                      value: 'other', child: Text('Prefer not to say')),
                ],
                onChanged: (value) {
                  setState(() => _gender = value);
                },
              ),
              const SizedBox(height: 8),
              if (_dateOfBirth != null) ...[
                const SizedBox(height: 16),
                _AgePreview(dateOfBirth: _dateOfBirth!),
              ],
              const SizedBox(height: 40),
              SizedBox(
                width: double.infinity,
                child: FilledButton(
                  onPressed: _isSaving ? null : _saveChild,
                  style: FilledButton.styleFrom(
                    padding: const EdgeInsets.symmetric(vertical: 16),
                  ),
                  child: _isSaving
                      ? const SizedBox(
                          height: 20,
                          width: 20,
                          child: CircularProgressIndicator(strokeWidth: 2),
                        )
                      : const Text('Continue'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _AgePreview extends StatelessWidget {
  final DateTime dateOfBirth;

  const _AgePreview({required this.dateOfBirth});

  String get _ageStageLabel {
    final now = DateTime.now();
    final months =
        (now.year - dateOfBirth.year) * 12 + now.month - dateOfBirth.month;
    if (months < 12) return 'infant';
    if (months < 36) return 'toddler';
    if (months < 60) return 'preschooler';
    return 'school-age child';
  }

  String get _features {
    final now = DateTime.now();
    final months =
        (now.year - dateOfBirth.year) * 12 + now.month - dateOfBirth.month;
    if (months < 12) {
      return 'feeding, sleep, diaper tracking, and infant milestones';
    }
    if (months < 36) {
      return 'milestone checklists, potty training, and toddler activities';
    }
    if (months < 60) {
      return 'school readiness, activity logging, and preschool milestones';
    }
    return 'health records, activity schedules, and growth tracking';
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: theme.colorScheme.primaryContainer.withValues(alpha: 0.3),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          Icon(Icons.info_outline, color: theme.colorScheme.primary),
          const SizedBox(width: 12),
          Expanded(
            child: Text(
              "Your $_ageStageLabel will see $_features!",
              style: theme.textTheme.bodySmall,
            ),
          ),
        ],
      ),
    );
  }
}
