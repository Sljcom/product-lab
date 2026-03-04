import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/extensions/context_extensions.dart';
import '../../providers/child_provider.dart';
import '../../widgets/confirm_dialog.dart';
import '../../widgets/date_picker_field.dart';

class EditChildScreen extends ConsumerStatefulWidget {
  final String? childId;

  const EditChildScreen({super.key, this.childId});

  @override
  ConsumerState<EditChildScreen> createState() => _EditChildScreenState();
}

class _EditChildScreenState extends ConsumerState<EditChildScreen> {
  late TextEditingController _nameController;
  late DateTime _dateOfBirth;
  String? _gender;
  bool _initialized = false;
  bool _isSaving = false;

  @override
  void dispose() {
    _nameController.dispose();
    super.dispose();
  }

  void _initFromChild() {
    if (_initialized) return;

    final children = ref.read(childListProvider);
    final child = widget.childId != null
        ? children.where((c) => c.id == widget.childId).firstOrNull
        : null;

    if (child != null) {
      _nameController = TextEditingController(text: child.name);
      _dateOfBirth = child.dateOfBirth;
      _gender = child.gender;
    } else {
      _nameController = TextEditingController();
      _dateOfBirth = DateTime.now();
    }
    _initialized = true;
  }

  Future<void> _save() async {
    if (_nameController.text.trim().isEmpty) {
      context.showSnackBar('Please enter a name', isError: true);
      return;
    }

    final children = ref.read(childListProvider);
    final child = widget.childId != null
        ? children.where((c) => c.id == widget.childId).firstOrNull
        : null;

    if (child == null) return;

    setState(() => _isSaving = true);

    try {
      await ref.read(childListProvider.notifier).updateChild(
            child.copyWith(
              name: _nameController.text.trim(),
              dateOfBirth: _dateOfBirth,
              gender: _gender,
            ),
          );

      if (mounted) {
        context.showSnackBar('Child updated!');
        Navigator.pop(context);
      }
    } catch (e) {
      if (mounted) {
        context.showSnackBar('Failed to save: $e', isError: true);
      }
    } finally {
      if (mounted) setState(() => _isSaving = false);
    }
  }

  Future<void> _delete() async {
    final confirmed = await ConfirmDialog.show(
      context,
      title: 'Delete Child',
      message:
          'This will permanently delete all data for this child. This cannot be undone.',
      confirmText: 'Delete',
      isDestructive: true,
    );

    if (confirmed != true || widget.childId == null) return;

    // Second confirmation
    final doubleConfirmed = await ConfirmDialog.show(
      context,
      title: 'Are you sure?',
      message:
          'All milestones, activities, health records, and photos will be permanently deleted.',
      confirmText: 'Yes, Delete Everything',
      isDestructive: true,
    );

    if (doubleConfirmed != true) return;

    await ref.read(childListProvider.notifier).deleteChild(widget.childId!);

    if (mounted) {
      context.showSnackBar('Child data deleted');
      Navigator.pop(context);
    }
  }

  @override
  Widget build(BuildContext context) {
    _initFromChild();
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Edit Child'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            TextFormField(
              controller: _nameController,
              decoration: const InputDecoration(
                labelText: 'Name',
                prefixIcon: Icon(Icons.person),
              ),
              textCapitalization: TextCapitalization.words,
            ),
            const SizedBox(height: 20),
            DatePickerField(
              label: 'Date of birth',
              value: _dateOfBirth,
              firstDate: DateTime(2010),
              lastDate: DateTime.now(),
              onChanged: (date) => setState(() => _dateOfBirth = date),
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
              onChanged: (value) => setState(() => _gender = value),
            ),
            const SizedBox(height: 32),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: _isSaving ? null : _save,
                style: FilledButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 16),
                ),
                child: _isSaving
                    ? const SizedBox(
                        height: 20,
                        width: 20,
                        child: CircularProgressIndicator(strokeWidth: 2),
                      )
                    : const Text('Save Changes'),
              ),
            ),
            const SizedBox(height: 32),
            const Divider(),
            const SizedBox(height: 16),
            SizedBox(
              width: double.infinity,
              child: OutlinedButton.icon(
                onPressed: _delete,
                icon: const Icon(Icons.delete_forever),
                label: const Text('Delete Child & All Data'),
                style: OutlinedButton.styleFrom(
                  foregroundColor: theme.colorScheme.error,
                  side: BorderSide(color: theme.colorScheme.error),
                  padding: const EdgeInsets.symmetric(vertical: 16),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
