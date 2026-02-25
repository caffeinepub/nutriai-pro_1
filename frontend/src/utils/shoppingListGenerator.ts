import type { ShoppingListItem } from '../backend';
import type { MockMeal } from './mealGenerator';

const INGREDIENT_CATEGORIES: Record<string, string> = {
  // Produce
  apple: 'Produce', banana: 'Produce', berries: 'Produce', spinach: 'Produce',
  kale: 'Produce', broccoli: 'Produce', asparagus: 'Produce', 'bell pepper': 'Produce',
  'cherry tomatoes': 'Produce', cucumber: 'Produce', avocado: 'Produce', lemon: 'Produce',
  lime: 'Produce', ginger: 'Produce', garlic: 'Produce', onion: 'Produce',
  carrot: 'Produce', celery: 'Produce', 'sweet potato': 'Produce', zucchini: 'Produce',
  'snap peas': 'Produce', edamame: 'Produce', cilantro: 'Produce', herbs: 'Produce',
  'mixed greens': 'Produce', lettuce: 'Produce', tomato: 'Produce', strawberries: 'Produce',
  blueberries: 'Produce', 'mixed berries': 'Produce',
  // Protein
  'chicken breast': 'Protein', salmon: 'Protein', 'salmon fillet': 'Protein',
  shrimp: 'Protein', 'turkey breast': 'Protein', 'ground turkey': 'Protein',
  eggs: 'Protein', 'black beans': 'Protein', lentils: 'Protein', 'red lentils': 'Protein',
  chickpeas: 'Protein', 'roasted chickpeas': 'Protein', hummus: 'Protein',
  // Dairy
  'Greek yogurt': 'Dairy', 'cottage cheese': 'Dairy', 'feta cheese': 'Dairy',
  parmesan: 'Dairy', 'almond milk': 'Dairy', 'coconut milk': 'Dairy',
  // Grains
  granola: 'Grains', 'rolled oats': 'Grains', 'whole grain bread': 'Grains',
  'whole wheat tortilla': 'Grains', quinoa: 'Grains', 'brown rice': 'Grains',
  'basmati rice': 'Grains', 'sushi rice': 'Grains', 'corn tortillas': 'Grains',
  'protein bar': 'Grains',
  // Pantry
  honey: 'Pantry', 'peanut butter': 'Pantry', 'almond butter': 'Pantry',
  'olive oil': 'Pantry', 'soy sauce': 'Pantry', 'curry paste': 'Pantry',
  'marinara sauce': 'Pantry', 'tahini dressing': 'Pantry', 'red pepper flakes': 'Pantry',
  'chia seeds': 'Pantry', almonds: 'Pantry', walnuts: 'Pantry',
  'pumpkin seeds': 'Pantry', 'dried cranberries': 'Pantry', 'mixed nuts': 'Pantry',
  'protein powder': 'Pantry', mustard: 'Pantry', salsa: 'Pantry',
  'vegetable broth': 'Pantry', cumin: 'Pantry', dill: 'Pantry',
};

function categorize(ingredient: string): string {
  const lower = ingredient.toLowerCase();
  for (const [key, cat] of Object.entries(INGREDIENT_CATEGORIES)) {
    if (lower.includes(key)) return cat;
  }
  return 'Pantry';
}

export function generateShoppingListFromMeals(meals: MockMeal[]): ShoppingListItem[] {
  const seen = new Set<string>();
  const items: ShoppingListItem[] = [];

  for (const meal of meals) {
    for (const ingredient of meal.ingredients) {
      const key = ingredient.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        items.push({
          name: ingredient,
          category: categorize(ingredient),
          quantity: '1 serving',
          purchased: false,
        });
      }
    }
  }

  return items;
}
