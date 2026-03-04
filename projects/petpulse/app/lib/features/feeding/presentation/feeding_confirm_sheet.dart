import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/extensions/context_extensions.dart';
import '../../../shared/providers/feeding_providers.dart';
import '../domain/feeding_log.dart';

class FeedingConfirmSheet extends ConsumerStatefulWidget {
  final int petId;

  const FeedingConfirmSheet({super.key, required this.petId});

  @override
  ConsumerState<FeedingConfirmSheet> createState() =>
      _FeedingConfirmSheetState();
}

class _FeedingConfirmSheetState extends ConsumerState<FeedingConfirmSheet> {
  final _fedByController = TextEditingController();
  bool _isLoading = false;

  @override
  void dispose() {
    _fedByController.dispose();
    super.dispose();
  }

  Future<void> _markAsFed() async {
    setState(() => _isLoading = true);

    try {
      final repo = ref.read(feedingRepositoryProvider);
      final fedByText = _fedByController.text.trim();
      final log = FeedingLog(
        id: 0,
        petId: widget.petId,
        fedAt: DateTime.now(),
        fedBy: fedByText.isEmpty ? null : fedByText,
      );
      await repo.addLog(log);

      if (mounted) {
        ref.invalidate(feedingLogsProvider);
        ref.invalidate(lastFeedingProvider);
        context.showSnackBar('Feeding logged!');
        Navigator.of(context).pop();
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

    return Padding(
      padding: EdgeInsets.only(
        left: 24,
        right: 24,
        top: 24,
        bottom: MediaQuery.of(context).viewInsets.bottom + 24,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Icon(Icons.restaurant, color: theme.colorScheme.primary),
              const SizedBox(width: 8),
              Text('Mark as Fed', style: theme.textTheme.titleLarge),
            ],
          ),
          const SizedBox(height: 16),
          TextFormField(
            controller: _fedByController,
            decoration: const InputDecoration(
              labelText: 'Fed by (optional)',
              hintText: 'Your name',
              prefixIcon: Icon(Icons.person_outline),
            ),
          ),
          const SizedBox(height: 24),
          FilledButton.icon(
            onPressed: _isLoading ? null : _markAsFed,
            icon: const Icon(Icons.check),
            label: const Text('Confirm — Fed Now'),
          ),
        ],
      ),
    );
  }
}
