import 'package:flutter/material.dart';

enum IngredientCategory {
  produce('Produce', Icons.eco),
  dairy('Dairy', Icons.egg),
  meat('Meat & Fish', Icons.restaurant),
  grains('Grains & Pasta', Icons.grain),
  spices('Spices', Icons.spa),
  canned('Canned & Jarred', Icons.inventory_2),
  frozen('Frozen', Icons.ac_unit),
  condiments('Condiments', Icons.water_drop);

  final String label;
  final IconData icon;

  const IngredientCategory(this.label, this.icon);
}

class CommonIngredients {
  static const Map<IngredientCategory, List<String>> byCategory = {
    IngredientCategory.produce: [
      'Tomato', 'Onion', 'Garlic', 'Potato', 'Carrot',
      'Bell Pepper', 'Broccoli', 'Spinach', 'Lettuce', 'Cucumber',
      'Mushroom', 'Zucchini', 'Avocado', 'Lemon', 'Lime',
      'Ginger', 'Celery', 'Corn', 'Green Beans', 'Cabbage',
    ],
    IngredientCategory.dairy: [
      'Eggs', 'Milk', 'Butter', 'Cheddar Cheese', 'Mozzarella',
      'Cream Cheese', 'Sour Cream', 'Yogurt', 'Parmesan', 'Heavy Cream',
    ],
    IngredientCategory.meat: [
      'Chicken Breast', 'Ground Beef', 'Bacon', 'Salmon', 'Shrimp',
      'Chicken Thigh', 'Pork Chop', 'Sausage', 'Turkey', 'Tuna',
    ],
    IngredientCategory.grains: [
      'Rice', 'Pasta', 'Bread', 'Flour', 'Oats',
      'Tortilla', 'Noodles', 'Quinoa', 'Couscous', 'Breadcrumbs',
    ],
    IngredientCategory.spices: [
      'Salt', 'Black Pepper', 'Cumin', 'Paprika', 'Oregano',
      'Basil', 'Thyme', 'Cinnamon', 'Chili Powder', 'Garlic Powder',
      'Turmeric', 'Cayenne', 'Italian Seasoning', 'Bay Leaves', 'Rosemary',
    ],
    IngredientCategory.canned: [
      'Canned Tomatoes', 'Tomato Paste', 'Chickpeas', 'Black Beans',
      'Coconut Milk', 'Kidney Beans', 'Corn', 'Tuna', 'Tomato Sauce',
      'Broth',
    ],
    IngredientCategory.frozen: [
      'Frozen Peas', 'Frozen Corn', 'Frozen Spinach', 'Frozen Berries',
      'Frozen Broccoli', 'Ice Cream',
    ],
    IngredientCategory.condiments: [
      'Olive Oil', 'Soy Sauce', 'Vinegar', 'Ketchup', 'Mustard',
      'Mayonnaise', 'Hot Sauce', 'Honey', 'Maple Syrup', 'Sesame Oil',
      'Worcestershire Sauce', 'Fish Sauce', 'Sriracha',
    ],
  };
}
