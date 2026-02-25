export interface Recipe {
  id: string;
  name: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  dietaryType: string[];
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  prepTime: number;
  ingredients: string[];
  instructions: string;
  emoji: string;
}

export const MOCK_RECIPES: Recipe[] = [
  {
    id: 'r1', name: 'Avocado Toast with Poached Eggs', mealType: 'breakfast',
    dietaryType: ['vegetarian', 'gluten-free'],
    calories: 420, protein: 18, carbs: 38, fat: 22, prepTime: 10,
    emoji: '🥑',
    ingredients: ['2 slices whole grain bread', '1 ripe avocado', '2 eggs', 'cherry tomatoes', 'red pepper flakes', 'lemon juice', 'salt & pepper'],
    instructions: 'Toast bread. Mash avocado with lemon juice, salt, and pepper. Poach eggs for 3-4 minutes. Top toast with avocado, eggs, and tomatoes.',
  },
  {
    id: 'r2', name: 'Greek Yogurt Parfait', mealType: 'breakfast',
    dietaryType: ['vegetarian', 'gluten-free'],
    calories: 380, protein: 22, carbs: 45, fat: 10, prepTime: 5,
    emoji: '🫙',
    ingredients: ['200g Greek yogurt', '50g granola', '100g mixed berries', '1 tbsp honey', 'mint leaves'],
    instructions: 'Layer yogurt, granola, and berries in a glass. Drizzle with honey and garnish with mint.',
  },
  {
    id: 'r3', name: 'Overnight Oats', mealType: 'breakfast',
    dietaryType: ['vegan', 'vegetarian'],
    calories: 350, protein: 14, carbs: 55, fat: 8, prepTime: 5,
    emoji: '🥣',
    ingredients: ['80g rolled oats', '200ml almond milk', '1 tbsp chia seeds', '1 banana', '2 tbsp peanut butter', 'cinnamon'],
    instructions: 'Mix oats, milk, and chia seeds. Refrigerate overnight. Top with sliced banana and peanut butter.',
  },
  {
    id: 'r4', name: 'Spinach & Feta Omelette', mealType: 'breakfast',
    dietaryType: ['vegetarian', 'keto', 'gluten-free'],
    calories: 310, protein: 24, carbs: 8, fat: 20, prepTime: 12,
    emoji: '🍳',
    ingredients: ['3 eggs', '50g spinach', '30g feta cheese', '1 tbsp olive oil', 'fresh herbs', 'salt & pepper'],
    instructions: 'Whisk eggs. Cook spinach in olive oil. Pour eggs over spinach, add feta, fold and serve.',
  },
  {
    id: 'r5', name: 'Grilled Chicken Caesar Salad', mealType: 'lunch',
    dietaryType: ['gluten-free', 'paleo'],
    calories: 450, protein: 38, carbs: 22, fat: 18, prepTime: 15,
    emoji: '🥗',
    ingredients: ['200g chicken breast', 'romaine lettuce', 'parmesan', 'caesar dressing', 'croutons', 'lemon'],
    instructions: 'Grill chicken 6 min per side. Toss lettuce with dressing. Top with sliced chicken and parmesan.',
  },
  {
    id: 'r6', name: 'Quinoa Buddha Bowl', mealType: 'lunch',
    dietaryType: ['vegan', 'vegetarian', 'gluten-free'],
    calories: 520, protein: 20, carbs: 68, fat: 16, prepTime: 20,
    emoji: '🥙',
    ingredients: ['150g quinoa', '100g roasted chickpeas', '1 sweet potato', '100g kale', 'tahini', 'lemon', 'garlic'],
    instructions: 'Cook quinoa. Roast sweet potato and chickpeas at 200°C for 20 min. Massage kale. Assemble bowl with tahini dressing.',
  },
  {
    id: 'r7', name: 'Turkey & Avocado Wrap', mealType: 'lunch',
    dietaryType: ['dairy-free'],
    calories: 480, protein: 32, carbs: 45, fat: 14, prepTime: 10,
    emoji: '🌯',
    ingredients: ['1 whole wheat tortilla', '150g turkey breast', '1/2 avocado', 'lettuce', 'tomato', 'mustard', 'cucumber'],
    instructions: 'Spread mustard on tortilla. Layer turkey, avocado, lettuce, tomato, and cucumber. Roll tightly.',
  },
  {
    id: 'r8', name: 'Red Lentil Soup', mealType: 'lunch',
    dietaryType: ['vegan', 'vegetarian', 'gluten-free', 'dairy-free'],
    calories: 380, protein: 22, carbs: 52, fat: 6, prepTime: 30,
    emoji: '🍲',
    ingredients: ['200g red lentils', '2 carrots', '2 celery stalks', '1 onion', '2 tsp cumin', '1L vegetable broth', 'lemon'],
    instructions: 'Sauté onion, carrots, celery. Add lentils, broth, and cumin. Simmer 20 min. Blend partially. Serve with lemon.',
  },
  {
    id: 'r9', name: 'Salmon Poke Bowl', mealType: 'lunch',
    dietaryType: ['gluten-free', 'dairy-free'],
    calories: 560, protein: 35, carbs: 58, fat: 18, prepTime: 15,
    emoji: '🐟',
    ingredients: ['200g fresh salmon', '150g sushi rice', '100g edamame', '1/2 cucumber', '1/2 avocado', 'soy sauce', 'sesame oil', 'nori'],
    instructions: 'Cook rice. Cube salmon and marinate in soy sauce and sesame oil. Assemble bowl with all toppings.',
  },
  {
    id: 'r10', name: 'Baked Lemon Herb Salmon', mealType: 'dinner',
    dietaryType: ['gluten-free', 'dairy-free', 'paleo', 'keto'],
    calories: 520, protein: 42, carbs: 18, fat: 28, prepTime: 25,
    emoji: '🍋',
    ingredients: ['200g salmon fillet', '200g asparagus', '2 lemons', '3 garlic cloves', '2 tbsp olive oil', 'fresh dill', 'salt & pepper'],
    instructions: 'Preheat oven to 200°C. Place salmon and asparagus on baking sheet. Drizzle with olive oil, lemon, garlic. Bake 15-18 min.',
  },
  {
    id: 'r11', name: 'Chicken & Broccoli Stir-Fry', mealType: 'dinner',
    dietaryType: ['gluten-free', 'dairy-free'],
    calories: 480, protein: 36, carbs: 42, fat: 14, prepTime: 20,
    emoji: '🥦',
    ingredients: ['200g chicken breast', '200g broccoli', '2 bell peppers', '100g snap peas', '3 tbsp soy sauce', '1 tbsp ginger', '150g brown rice'],
    instructions: 'Cook rice. Stir-fry chicken in wok. Add vegetables and sauce. Cook 5-7 min until tender-crisp.',
  },
  {
    id: 'r12', name: 'Turkey Meatballs Zucchini Noodles', mealType: 'dinner',
    dietaryType: ['gluten-free', 'dairy-free', 'paleo'],
    calories: 420, protein: 38, carbs: 22, fat: 18, prepTime: 30,
    emoji: '🍝',
    ingredients: ['300g ground turkey', '3 zucchini', '200ml marinara sauce', '30g parmesan', 'Italian herbs', 'garlic', 'egg'],
    instructions: 'Mix turkey with herbs, garlic, egg. Form meatballs. Bake at 190°C for 20 min. Spiralize zucchini. Serve with sauce.',
  },
  {
    id: 'r13', name: 'Black Bean Tacos', mealType: 'dinner',
    dietaryType: ['vegan', 'vegetarian', 'gluten-free', 'dairy-free'],
    calories: 460, protein: 22, carbs: 58, fat: 14, prepTime: 15,
    emoji: '🌮',
    ingredients: ['400g black beans', '8 corn tortillas', '2 avocados', 'salsa', '2 limes', 'cilantro', 'red onion', 'cumin'],
    instructions: 'Season and heat beans with cumin. Warm tortillas. Assemble with beans, avocado, salsa, and toppings.',
  },
  {
    id: 'r14', name: 'Shrimp Coconut Curry', mealType: 'dinner',
    dietaryType: ['gluten-free', 'dairy-free'],
    calories: 490, protein: 32, carbs: 48, fat: 16, prepTime: 25,
    emoji: '🍛',
    ingredients: ['300g shrimp', '400ml coconut milk', '2 tbsp curry paste', '200g spinach', '150g basmati rice', 'ginger', 'garlic', 'lime'],
    instructions: 'Cook rice. Sauté ginger and garlic. Add curry paste, coconut milk. Add shrimp and spinach. Simmer 8 min.',
  },
  {
    id: 'r15', name: 'Beef & Vegetable Stew', mealType: 'dinner',
    dietaryType: ['gluten-free', 'dairy-free', 'paleo'],
    calories: 540, protein: 40, carbs: 35, fat: 22, prepTime: 45,
    emoji: '🥘',
    ingredients: ['300g beef chuck', '3 carrots', '3 potatoes', '2 celery stalks', '1 onion', 'beef broth', 'thyme', 'rosemary'],
    instructions: 'Brown beef. Add vegetables and broth. Simmer 35-40 min until tender. Season with herbs.',
  },
  {
    id: 'r16', name: 'Apple Almond Butter Snack', mealType: 'snack',
    dietaryType: ['vegan', 'vegetarian', 'gluten-free', 'dairy-free', 'paleo'],
    calories: 220, protein: 6, carbs: 28, fat: 10, prepTime: 2,
    emoji: '🍎',
    ingredients: ['1 large apple', '2 tbsp almond butter', 'cinnamon'],
    instructions: 'Slice apple. Serve with almond butter for dipping. Sprinkle with cinnamon.',
  },
  {
    id: 'r17', name: 'Hummus Veggie Platter', mealType: 'snack',
    dietaryType: ['vegan', 'vegetarian', 'gluten-free', 'dairy-free'],
    calories: 180, protein: 8, carbs: 22, fat: 7, prepTime: 5,
    emoji: '🫛',
    ingredients: ['100g hummus', '2 carrots', '2 celery stalks', '1 bell pepper', 'cucumber', 'cherry tomatoes'],
    instructions: 'Cut vegetables into sticks. Arrange around hummus for dipping.',
  },
  {
    id: 'r18', name: 'Trail Mix', mealType: 'snack',
    dietaryType: ['vegan', 'vegetarian', 'gluten-free', 'dairy-free', 'paleo'],
    calories: 240, protein: 7, carbs: 26, fat: 14, prepTime: 1,
    emoji: '🥜',
    ingredients: ['30g almonds', '20g walnuts', '20g dried cranberries', '15g pumpkin seeds', '10g dark chocolate chips'],
    instructions: 'Mix all ingredients together. Store in an airtight container.',
  },
  {
    id: 'r19', name: 'Cottage Cheese Berry Bowl', mealType: 'snack',
    dietaryType: ['vegetarian', 'gluten-free'],
    calories: 190, protein: 18, carbs: 20, fat: 4, prepTime: 3,
    emoji: '🫐',
    ingredients: ['200g cottage cheese', '100g strawberries', '50g blueberries', '1 tsp honey', 'mint'],
    instructions: 'Spoon cottage cheese into bowl. Top with berries and honey. Garnish with mint.',
  },
  {
    id: 'r20', name: 'Keto Egg Muffins', mealType: 'breakfast',
    dietaryType: ['keto', 'vegetarian', 'gluten-free'],
    calories: 280, protein: 20, carbs: 4, fat: 20, prepTime: 25,
    emoji: '🧁',
    ingredients: ['6 eggs', '50g cheddar cheese', '50g spinach', '4 strips bacon', 'salt & pepper', 'olive oil'],
    instructions: 'Preheat oven to 180°C. Grease muffin tin. Mix eggs with cheese, spinach, and bacon. Pour into tin. Bake 18-20 min.',
  },
  {
    id: 'r21', name: 'Vegan Protein Smoothie', mealType: 'breakfast',
    dietaryType: ['vegan', 'vegetarian', 'gluten-free', 'dairy-free'],
    calories: 320, protein: 24, carbs: 40, fat: 6, prepTime: 5,
    emoji: '🥤',
    ingredients: ['1 scoop vegan protein powder', '1 frozen banana', '200ml oat milk', '1 tbsp flaxseed', '50g spinach', '1 tbsp almond butter'],
    instructions: 'Blend all ingredients until smooth. Add ice if desired.',
  },
  {
    id: 'r22', name: 'Paleo Chicken Lettuce Wraps', mealType: 'lunch',
    dietaryType: ['paleo', 'gluten-free', 'dairy-free'],
    calories: 380, protein: 34, carbs: 18, fat: 16, prepTime: 15,
    emoji: '🥬',
    ingredients: ['250g ground chicken', 'butter lettuce leaves', 'water chestnuts', 'green onions', 'ginger', 'coconut aminos', 'sesame oil'],
    instructions: 'Cook chicken with ginger and coconut aminos. Add water chestnuts. Serve in lettuce cups with green onions.',
  },
];
