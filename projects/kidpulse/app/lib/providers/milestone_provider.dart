import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../data/repositories/milestone_repository.dart';
import '../models/milestone.dart';
import 'child_provider.dart';

final milestoneRepositoryProvider = Provider<MilestoneRepository>((ref) {
  return MilestoneRepository();
});

final milestonesProvider = Provider<List<Milestone>>((ref) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(milestoneRepositoryProvider);
  return repository.getForChild(childId);
});

final milestonesByAgeProvider =
    Provider.family<List<Milestone>, int>((ref, ageMonths) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(milestoneRepositoryProvider);
  return repository.getForChildByAge(childId, ageMonths);
});

final milestonesByCategoryProvider =
    Provider.family<List<Milestone>, MilestoneCategory>((ref, category) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(milestoneRepositoryProvider);
  return repository.getForChildByCategory(childId, category);
});

final achievedMilestonesProvider = Provider<List<Milestone>>((ref) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(milestoneRepositoryProvider);
  return repository.getAchievedForChild(childId);
});

final milestoneProgressProvider =
    Provider<Map<MilestoneCategory, MilestoneProgress>>((ref) {
  final milestones = ref.watch(milestonesProvider);
  final Map<MilestoneCategory, MilestoneProgress> progress = {};

  for (final category in MilestoneCategory.values) {
    final categoryMilestones =
        milestones.where((m) => m.category == category).toList();
    final achieved = categoryMilestones.where((m) => m.isAchieved).length;
    progress[category] = MilestoneProgress(
      total: categoryMilestones.length,
      achieved: achieved,
    );
  }

  return progress;
});

class MilestoneProgress {
  final int total;
  final int achieved;

  const MilestoneProgress({required this.total, required this.achieved});

  double get percentage => total == 0 ? 0.0 : achieved / total;
}
