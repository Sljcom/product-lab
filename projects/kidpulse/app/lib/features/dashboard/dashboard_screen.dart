import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../core/router/app_router.dart';
import '../../providers/child_provider.dart';
import '../../providers/activity_provider.dart';
import '../../widgets/child_avatar.dart';
import '../../widgets/empty_state.dart';
import 'widgets/child_summary_card.dart';
import 'widgets/today_log_summary.dart';
import 'widgets/quick_log_buttons.dart';

class DashboardScreen extends ConsumerWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final children = ref.watch(childListProvider);
    final activeChild = ref.watch(activeChildProvider);

    if (children.isEmpty) {
      return EmptyState(
        icon: Icons.child_care,
        title: 'No children added yet',
        subtitle: 'Add your child to start tracking milestones and activities.',
        actionLabel: 'Add Child',
        onAction: () => context.go(AppRoutes.addChild),
      );
    }

    return Scaffold(
      appBar: AppBar(
        title: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (activeChild != null) ...[
              ChildAvatar(
                name: activeChild.name,
                photoPath: activeChild.photoPath,
                radius: 16,
              ),
              const SizedBox(width: 8),
            ],
            Text(activeChild?.name ?? 'KidPulse'),
          ],
        ),
        actions: [
          if (children.length > 1)
            PopupMenuButton<String>(
              icon: const Icon(Icons.swap_horiz),
              tooltip: 'Switch child',
              onSelected: (childId) {
                ref.read(activeChildIdProvider.notifier).state = childId;
              },
              itemBuilder: (context) => children
                  .map((child) => PopupMenuItem<String>(
                        value: child.id,
                        child: Row(
                          children: [
                            ChildAvatar(
                                name: child.name,
                                photoPath: child.photoPath,
                                radius: 14),
                            const SizedBox(width: 8),
                            Text(child.name),
                            if (child.id == activeChild?.id) ...[
                              const Spacer(),
                              Icon(Icons.check,
                                  size: 18, color: theme.colorScheme.primary),
                            ],
                          ],
                        ),
                      ))
                  .toList(),
            ),
          IconButton(
            icon: const Icon(Icons.add),
            tooltip: 'Add child',
            onPressed: () => context.push(AppRoutes.addChild),
          ),
        ],
      ),
      body: activeChild == null
          ? const SizedBox.shrink()
          : RefreshIndicator(
              onRefresh: () async {
                ref.read(childListProvider.notifier).refresh();
              },
              child: ListView(
                padding: const EdgeInsets.all(16),
                children: [
                  ChildSummaryCard(child: activeChild),
                  const SizedBox(height: 16),
                  TodayLogSummary(childId: activeChild.id),
                  const SizedBox(height: 24),
                  QuickLogButtons(childId: activeChild.id),
                ],
              ),
            ),
    );
  }
}
