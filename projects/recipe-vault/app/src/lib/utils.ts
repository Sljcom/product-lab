import { type ClassValue, clsx } from 'clsx';
import type { GroceryCategory } from '../types/grocery';

/**
 * Merge class names with clsx.
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/**
 * Generate a unique ID using timestamp + random string.
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

/**
 * Format a duration in minutes as a human-readable string.
 * Examples: 45 -> "45m", 75 -> "1h 15m", 120 -> "2h", 0 -> "0m"
 */
export function formatTime(minutes: number): string {
  if (minutes <= 0) return '0m';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

/**
 * Scale an ingredient quantity from one serving size to another.
 * Returns null if the input quantity is null.
 */
export function scaleIngredient(
  quantity: number | null,
  originalServings: number,
  newServings: number,
): number | null {
  if (quantity === null) return null;
  if (originalServings <= 0) return quantity;
  return (quantity / originalServings) * newServings;
}

/**
 * Convert a decimal number to a fraction string.
 * Supports common fractions: 1/4, 1/3, 1/2, 2/3, 3/4.
 * Examples: 0.5 -> "1/2", 1.5 -> "1 1/2", 2.0 -> "2", 0.333 -> "1/3"
 */
export function decimalToFraction(decimal: number): string {
  if (decimal < 0) return `-${decimalToFraction(-decimal)}`;
  if (decimal === 0) return '0';

  const wholeNumber = Math.floor(decimal);
  const fractionalPart = decimal - wholeNumber;

  // If it's a whole number (or effectively one), return it directly
  if (fractionalPart < 0.01) {
    return wholeNumber.toString();
  }

  const fractionMap: Array<[number, string]> = [
    [1 / 4, '1/4'],
    [1 / 3, '1/3'],
    [1 / 2, '1/2'],
    [2 / 3, '2/3'],
    [3 / 4, '3/4'],
  ];

  for (const [value, label] of fractionMap) {
    if (Math.abs(fractionalPart - value) < 0.03) {
      return wholeNumber > 0 ? `${wholeNumber} ${label}` : label;
    }
  }

  // Fallback: round to two decimal places
  return decimal.toFixed(2).replace(/\.?0+$/, '');
}

/**
 * Display a quantity as a fraction string.
 * Returns an empty string for null quantities.
 */
export function formatQuantity(quantity: number | null): string {
  if (quantity === null) return '';
  return decimalToFraction(quantity);
}

/**
 * Get the Monday of the week for any given date.
 * Returns an ISO date string (YYYY-MM-DD).
 */
export function getMonday(date: Date = new Date()): string {
  const d = new Date(date);
  const day = d.getDay(); // 0 = Sunday, 1 = Monday, ...
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const dayOfMonth = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${dayOfMonth}`;
}

/**
 * Heuristic to categorize an ingredient name into a GroceryCategory.
 */
export function categorizeIngredient(name: string): GroceryCategory {
  const lower = name.toLowerCase().trim();

  // Produce
  const produceTerms = [
    'lettuce', 'tomato', 'onion', 'garlic', 'pepper', 'carrot', 'celery',
    'potato', 'broccoli', 'spinach', 'kale', 'cucumber', 'zucchini',
    'mushroom', 'avocado', 'lemon', 'lime', 'orange', 'apple', 'banana',
    'berry', 'blueberry', 'strawberry', 'raspberry', 'grape', 'mango',
    'pineapple', 'peach', 'pear', 'corn', 'bean sprout', 'cabbage',
    'cauliflower', 'asparagus', 'eggplant', 'squash', 'sweet potato',
    'ginger', 'cilantro', 'parsley', 'basil', 'mint', 'dill', 'thyme',
    'rosemary', 'chive', 'scallion', 'green onion', 'shallot', 'leek',
    'radish', 'beet', 'turnip', 'artichoke', 'fennel', 'jalape',
    'serrano', 'habanero', 'poblano', 'bell pepper', 'arugula', 'romaine',
    'watercress', 'chard', 'collard', 'bok choy', 'endive',
  ];

  // Dairy
  const dairyTerms = [
    'milk', 'cheese', 'butter', 'cream', 'yogurt', 'sour cream',
    'cream cheese', 'mozzarella', 'cheddar', 'parmesan', 'ricotta',
    'feta', 'gouda', 'brie', 'gruyere', 'provolone', 'swiss',
    'cottage cheese', 'whipping cream', 'half and half', 'half & half',
    'egg', 'eggs', 'ghee', 'buttermilk', 'mascarpone', 'queso',
  ];

  // Meat & Seafood
  const meatTerms = [
    'chicken', 'beef', 'pork', 'turkey', 'lamb', 'steak', 'ground meat',
    'bacon', 'sausage', 'ham', 'prosciutto', 'salami', 'pepperoni',
    'salmon', 'tuna', 'shrimp', 'cod', 'tilapia', 'halibut', 'crab',
    'lobster', 'scallop', 'mussel', 'clam', 'oyster', 'anchovy',
    'sardine', 'trout', 'bass', 'mahi', 'swordfish', 'duck', 'veal',
    'bison', 'venison', 'ground beef', 'ground turkey', 'ground pork',
    'chicken breast', 'chicken thigh', 'pork chop', 'ribs', 'brisket',
    'fish', 'seafood', 'meat',
  ];

  // Frozen
  const frozenTerms = [
    'frozen', 'ice cream', 'popsicle', 'frozen pizza', 'frozen vegetable',
    'frozen fruit', 'frozen dinner', 'frozen pie', 'sorbet', 'gelato',
  ];

  // Pantry
  const pantryTerms = [
    'flour', 'sugar', 'salt', 'pepper', 'oil', 'olive oil', 'vegetable oil',
    'canola oil', 'coconut oil', 'sesame oil', 'vinegar', 'soy sauce',
    'hot sauce', 'ketchup', 'mustard', 'mayonnaise', 'honey', 'maple syrup',
    'vanilla', 'baking soda', 'baking powder', 'yeast', 'cornstarch',
    'cocoa', 'chocolate', 'chip', 'nut', 'almond', 'walnut', 'pecan',
    'cashew', 'peanut', 'peanut butter', 'jelly', 'jam', 'preserves',
    'rice', 'pasta', 'noodle', 'bread', 'tortilla', 'wrap', 'cracker',
    'cereal', 'oat', 'granola', 'quinoa', 'couscous', 'barley', 'lentil',
    'chickpea', 'black bean', 'kidney bean', 'can', 'canned', 'broth',
    'stock', 'bouillon', 'tomato sauce', 'tomato paste', 'diced tomato',
    'crushed tomato', 'coconut milk', 'condensed', 'evaporated',
    'spice', 'cumin', 'paprika', 'cinnamon', 'nutmeg', 'oregano',
    'turmeric', 'chili powder', 'cayenne', 'bay leaf', 'clove',
    'cardamom', 'coriander', 'curry', 'saffron', 'allspice',
    'breadcrumb', 'panko', 'crouton', 'dried', 'extract',
    'worcestershire', 'fish sauce', 'oyster sauce', 'hoisin',
    'sriracha', 'tabasco', 'salsa', 'enchilada sauce',
  ];

  for (const term of frozenTerms) {
    if (lower.includes(term)) return 'frozen';
  }
  for (const term of meatTerms) {
    if (lower.includes(term)) return 'meat';
  }
  for (const term of dairyTerms) {
    if (lower.includes(term)) return 'dairy';
  }
  for (const term of produceTerms) {
    if (lower.includes(term)) return 'produce';
  }
  for (const term of pantryTerms) {
    if (lower.includes(term)) return 'pantry';
  }

  return 'other';
}
