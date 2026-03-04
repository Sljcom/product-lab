class VaccinePreset {
  final String name;
  final String species;
  final int? intervalMonths; // typical re-vaccination interval

  const VaccinePreset({
    required this.name,
    required this.species,
    this.intervalMonths,
  });
}

class CommonVaccines {
  CommonVaccines._();

  static const List<VaccinePreset> dog = [
    VaccinePreset(name: 'Rabies', species: 'Dog', intervalMonths: 12),
    VaccinePreset(name: 'DHPP (Distemper)', species: 'Dog', intervalMonths: 12),
    VaccinePreset(name: 'Bordetella', species: 'Dog', intervalMonths: 12),
    VaccinePreset(name: 'Leptospirosis', species: 'Dog', intervalMonths: 12),
    VaccinePreset(name: 'Canine Influenza', species: 'Dog', intervalMonths: 12),
    VaccinePreset(name: 'Lyme Disease', species: 'Dog', intervalMonths: 12),
  ];

  static const List<VaccinePreset> cat = [
    VaccinePreset(name: 'Rabies', species: 'Cat', intervalMonths: 12),
    VaccinePreset(name: 'FVRCP', species: 'Cat', intervalMonths: 12),
    VaccinePreset(name: 'FeLV (Feline Leukemia)', species: 'Cat', intervalMonths: 12),
    VaccinePreset(name: 'FIV', species: 'Cat', intervalMonths: 12),
  ];

  static List<VaccinePreset> forSpecies(String species) {
    switch (species.toLowerCase()) {
      case 'dog':
        return dog;
      case 'cat':
        return cat;
      default:
        return [];
    }
  }
}
