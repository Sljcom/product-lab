import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'core/theme/app_theme.dart';
import 'core/router/app_router.dart';
import 'providers/child_provider.dart';
import 'providers/theme_provider.dart';

class KidPulseApp extends ConsumerWidget {
  const KidPulseApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final themeMode = ref.watch(themeModeProvider);
    final children = ref.watch(childListProvider);
    final router = createRouter(hasChildren: children.isNotEmpty);

    return MaterialApp.router(
      title: 'KidPulse',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light(),
      darkTheme: AppTheme.dark(),
      themeMode: themeMode,
      routerConfig: router,
    );
  }
}
