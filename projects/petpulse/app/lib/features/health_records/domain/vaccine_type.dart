class VaccineType {
  final String name;
  final int? typicalIntervalMonths;

  const VaccineType({
    required this.name,
    this.typicalIntervalMonths,
  });

  DateTime? suggestNextDueDate(DateTime givenDate) {
    if (typicalIntervalMonths == null) return null;
    return DateTime(
      givenDate.year,
      givenDate.month + typicalIntervalMonths!,
      givenDate.day,
    );
  }
}
