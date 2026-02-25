export interface MockMeal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  prepTime: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  ingredients: string[];
}

const BREAKFASTS: MockMeal[] = [
  { id: 'b1', name: 'Greek Yogurt Parfait', calories: 380, protein: 22, carbs: 45, fat: 10, prepTime: '5 min', mealType: 'breakfast', ingredients: ['Greek yogurt', 'granola', 'mixed berries', 'honey'] },
  { id: 'b2', name: 'Avocado Toast with Eggs', calories: 420, protein: 18, carbs: 38, fat: 22, prepTime: '10 min', mealType: 'breakfast', ingredients: ['whole grain bread', 'avocado', 'eggs', 'cherry tomatoes', 'red pepper flakes'] },
  { id: 'b3', name: 'Overnight Oats', calories: 350, protein: 14, carbs: 55, fat: 8, prepTime: '5 min', mealType: 'breakfast', ingredients: ['rolled oats', 'almond milk', 'chia seeds', 'banana', 'peanut butter'] },
  { id: 'b4', name: 'Spinach Omelette', calories: 310, protein: 24, carbs: 8, fat: 20, prepTime: '12 min', mealType: 'breakfast', ingredients: ['eggs', 'spinach', 'feta cheese', 'olive oil', 'herbs'] },
  { id: 'b5', name: 'Protein Smoothie Bowl', calories: 400, protein: 28, carbs: 48, fat: 9, prepTime: '8 min', mealType: 'breakfast', ingredients: ['protein powder', 'frozen banana', 'almond milk', 'granola', 'blueberries'] },
];

const LUNCHES: MockMeal[] = [
  { id: 'l1', name: 'Grilled Chicken Salad', calories: 450, protein: 38, carbs: 22, fat: 18, prepTime: '15 min', mealType: 'lunch', ingredients: ['chicken breast', 'mixed greens', 'cherry tomatoes', 'cucumber', 'olive oil', 'lemon'] },
  { id: 'l2', name: 'Quinoa Buddha Bowl', calories: 520, protein: 20, carbs: 68, fat: 16, prepTime: '20 min', mealType: 'lunch', ingredients: ['quinoa', 'roasted chickpeas', 'sweet potato', 'kale', 'tahini dressing'] },
  { id: 'l3', name: 'Turkey Wrap', calories: 480, protein: 32, carbs: 45, fat: 14, prepTime: '10 min', mealType: 'lunch', ingredients: ['whole wheat tortilla', 'turkey breast', 'avocado', 'lettuce', 'tomato', 'mustard'] },
  { id: 'l4', name: 'Lentil Soup', calories: 380, protein: 22, carbs: 52, fat: 6, prepTime: '30 min', mealType: 'lunch', ingredients: ['red lentils', 'carrots', 'celery', 'onion', 'cumin', 'vegetable broth'] },
  { id: 'l5', name: 'Salmon Poke Bowl', calories: 560, protein: 35, carbs: 58, fat: 18, prepTime: '15 min', mealType: 'lunch', ingredients: ['salmon', 'sushi rice', 'edamame', 'cucumber', 'avocado', 'soy sauce'] },
];

const DINNERS: MockMeal[] = [
  { id: 'd1', name: 'Baked Salmon with Asparagus', calories: 520, protein: 42, carbs: 18, fat: 28, prepTime: '25 min', mealType: 'dinner', ingredients: ['salmon fillet', 'asparagus', 'lemon', 'garlic', 'olive oil', 'dill'] },
  { id: 'd2', name: 'Chicken Stir-Fry', calories: 480, protein: 36, carbs: 42, fat: 14, prepTime: '20 min', mealType: 'dinner', ingredients: ['chicken breast', 'broccoli', 'bell peppers', 'snap peas', 'soy sauce', 'ginger', 'brown rice'] },
  { id: 'd3', name: 'Turkey Meatballs with Zucchini Noodles', calories: 420, protein: 38, carbs: 22, fat: 18, prepTime: '30 min', mealType: 'dinner', ingredients: ['ground turkey', 'zucchini', 'marinara sauce', 'parmesan', 'herbs'] },
  { id: 'd4', name: 'Black Bean Tacos', calories: 460, protein: 22, carbs: 58, fat: 14, prepTime: '15 min', mealType: 'dinner', ingredients: ['black beans', 'corn tortillas', 'avocado', 'salsa', 'lime', 'cilantro'] },
  { id: 'd5', name: 'Shrimp & Vegetable Curry', calories: 490, protein: 32, carbs: 48, fat: 16, prepTime: '25 min', mealType: 'dinner', ingredients: ['shrimp', 'coconut milk', 'curry paste', 'spinach', 'basmati rice', 'ginger'] },
];

const SNACKS: MockMeal[] = [
  { id: 's1', name: 'Apple with Almond Butter', calories: 220, protein: 6, carbs: 28, fat: 10, prepTime: '2 min', mealType: 'snack', ingredients: ['apple', 'almond butter'] },
  { id: 's2', name: 'Hummus & Veggie Sticks', calories: 180, protein: 8, carbs: 22, fat: 7, prepTime: '5 min', mealType: 'snack', ingredients: ['hummus', 'carrots', 'celery', 'bell pepper'] },
  { id: 's3', name: 'Protein Bar', calories: 200, protein: 20, carbs: 22, fat: 6, prepTime: '0 min', mealType: 'snack', ingredients: ['protein bar'] },
  { id: 's4', name: 'Mixed Nuts & Dried Fruit', calories: 240, protein: 7, carbs: 26, fat: 14, prepTime: '1 min', mealType: 'snack', ingredients: ['almonds', 'walnuts', 'dried cranberries', 'pumpkin seeds'] },
  { id: 's5', name: 'Cottage Cheese with Berries', calories: 190, protein: 18, carbs: 20, fat: 4, prepTime: '3 min', mealType: 'snack', ingredients: ['cottage cheese', 'strawberries', 'blueberries', 'honey'] },
];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateMeal(mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'): MockMeal {
  switch (mealType) {
    case 'breakfast': return { ...randomFrom(BREAKFASTS), id: `b_${Date.now()}` };
    case 'lunch': return { ...randomFrom(LUNCHES), id: `l_${Date.now()}` };
    case 'dinner': return { ...randomFrom(DINNERS), id: `d_${Date.now()}` };
    case 'snack': return { ...randomFrom(SNACKS), id: `s_${Date.now()}` };
  }
}

export function generateWeeklyMealPlan(): Record<number, { breakfast: MockMeal; lunch: MockMeal; dinner: MockMeal; snack: MockMeal }> {
  const plan: Record<number, { breakfast: MockMeal; lunch: MockMeal; dinner: MockMeal; snack: MockMeal }> = {};
  for (let day = 0; day < 7; day++) {
    plan[day] = {
      breakfast: { ...randomFrom(BREAKFASTS) },
      lunch: { ...randomFrom(LUNCHES) },
      dinner: { ...randomFrom(DINNERS) },
      snack: { ...randomFrom(SNACKS) },
    };
  }
  return plan;
}

export { BREAKFASTS, LUNCHES, DINNERS, SNACKS };
