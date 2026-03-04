import 'package:flutter/material.dart';

enum SpeciesType {
  dog(Icons.pets, 'Dog'),
  cat(Icons.pets, 'Cat'),
  bird(Icons.flutter_dash, 'Bird'),
  reptile(Icons.pest_control, 'Reptile'),
  fish(Icons.water, 'Fish'),
  rabbit(Icons.cruelty_free, 'Rabbit'),
  hamster(Icons.cruelty_free, 'Hamster'),
  guineaPig(Icons.cruelty_free, 'Guinea Pig'),
  other(Icons.pets, 'Other');

  final IconData icon;
  final String label;

  const SpeciesType(this.icon, this.label);

  static SpeciesType fromString(String species) {
    switch (species.toLowerCase()) {
      case 'dog':
        return SpeciesType.dog;
      case 'cat':
        return SpeciesType.cat;
      case 'bird':
        return SpeciesType.bird;
      case 'reptile':
        return SpeciesType.reptile;
      case 'fish':
        return SpeciesType.fish;
      case 'rabbit':
        return SpeciesType.rabbit;
      case 'hamster':
        return SpeciesType.hamster;
      case 'guinea pig':
        return SpeciesType.guineaPig;
      default:
        return SpeciesType.other;
    }
  }
}
