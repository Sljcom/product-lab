import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../core/router/app_router.dart';
import '../../providers/child_provider.dart';
import '../../widgets/empty_state.dart';
import 'growth_chart_screen.dart';
import 'vaccinations_screen.dart';
import 'medications_screen.dart';
import 'visits_screen.dart';

class HealthScreen extends ConsumerWidget {
  const HealthScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final child = ref.watch(activeChildProvider);

    if (child == null) {
      return const EmptyState(
        icon: Icons.favorite,
        title: 'No child selected',
        subtitle: 'Add a child to track health records.',
      );
    }

    return DefaultTabController(
      length: 4,
      child: Scaffold(
        appBar: AppBar(
          title: Text('${child.name}\'s Health'),
          bottom: const TabBar(
            tabs: [
              Tab(icon: Icon(Icons.show_chart), text: 'Growth'),
              Tab(icon: Icon(Icons.vaccines), text: 'Vaccines'),
              Tab(icon: Icon(Icons.medication), text: 'Meds'),
              Tab(icon: Icon(Icons.local_hospital), text: 'Visits'),
            ],
          ),
        ),
        body: const TabBarView(
          children: [
            GrowthChartTab(),
            VaccinationsTab(),
            MedicationsTab(),
            VisitsTab(),
          ],
        ),
      ),
    );
  }
}
