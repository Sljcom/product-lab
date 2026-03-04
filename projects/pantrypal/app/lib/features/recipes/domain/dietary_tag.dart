enum DietaryTag {
  vegetarian('Vegetarian'),
  vegan('Vegan'),
  glutenFree('Gluten-Free'),
  dairyFree('Dairy-Free'),
  nutFree('Nut-Free'),
  halal('Halal'),
  kosher('Kosher'),
  lowCarb('Low-Carb'),
  pescatarian('Pescatarian');

  final String label;
  const DietaryTag(this.label);
}
