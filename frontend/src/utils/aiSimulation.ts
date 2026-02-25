export interface IntakeData {
  goals: string[];
  dietaryRestrictions: string[];
  allergies: string[];
  activityLevel: string;
  age: number;
  weight: number;
  height: number;
  gender: string;
}

export interface NutritionSummary {
  dailyCalories: number;
  protein: number;
  carbs: number;
  fat: number;
  proteinPct: number;
  carbsPct: number;
  fatPct: number;
  recommendations: string[];
  mealTimings: string[];
  hydration: number;
}

const BMR_MULTIPLIERS: Record<string, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
};

export function calculateNutritionSummary(data: IntakeData): NutritionSummary {
  // Mifflin-St Jeor BMR
  let bmr: number;
  if (data.gender === 'female') {
    bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age - 161;
  } else {
    bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age + 5;
  }

  const multiplier = BMR_MULTIPLIERS[data.activityLevel] || 1.55;
  let tdee = Math.round(bmr * multiplier);

  // Adjust for goals
  if (data.goals.includes('lose_weight')) tdee -= 500;
  if (data.goals.includes('gain_muscle')) tdee += 300;
  if (data.goals.includes('maintain')) tdee = tdee;

  const dailyCalories = Math.max(1200, tdee);

  // Macro split based on goals
  let proteinPct = 0.25;
  let carbsPct = 0.45;
  let fatPct = 0.30;

  if (data.goals.includes('gain_muscle')) {
    proteinPct = 0.35; carbsPct = 0.40; fatPct = 0.25;
  } else if (data.goals.includes('lose_weight')) {
    proteinPct = 0.30; carbsPct = 0.35; fatPct = 0.35;
  } else if (data.dietaryRestrictions.includes('keto')) {
    proteinPct = 0.25; carbsPct = 0.05; fatPct = 0.70;
  }

  const protein = Math.round((dailyCalories * proteinPct) / 4);
  const carbs = Math.round((dailyCalories * carbsPct) / 4);
  const fat = Math.round((dailyCalories * fatPct) / 9);

  const recommendations: string[] = [];

  if (data.goals.includes('lose_weight')) {
    recommendations.push('Focus on high-volume, low-calorie foods like vegetables and lean proteins.');
    recommendations.push('Eat slowly and mindfully to improve satiety signals.');
  }
  if (data.goals.includes('gain_muscle')) {
    recommendations.push('Prioritize protein intake within 30 minutes post-workout.');
    recommendations.push('Ensure adequate carbohydrate intake to fuel training sessions.');
  }
  if (data.dietaryRestrictions.includes('vegan')) {
    recommendations.push('Combine plant proteins (rice + beans) to get all essential amino acids.');
    recommendations.push('Consider B12, iron, and omega-3 supplementation.');
  }
  if (data.activityLevel === 'active' || data.activityLevel === 'veryActive') {
    recommendations.push('Prioritize carbohydrate timing around workouts for optimal performance.');
  }
  recommendations.push('Aim for 7-9 hours of quality sleep to support recovery and metabolism.');
  recommendations.push('Include a variety of colorful vegetables for micronutrient diversity.');

  const mealTimings = [
    'Breakfast: 7:00–8:00 AM — Break your overnight fast with protein and complex carbs.',
    'Lunch: 12:00–1:00 PM — Largest meal of the day with balanced macros.',
    'Snack: 3:00–4:00 PM — Light protein + healthy fat to maintain energy.',
    'Dinner: 6:00–7:00 PM — Lighter meal focused on protein and vegetables.',
  ];

  return {
    dailyCalories,
    protein,
    carbs,
    fat,
    proteinPct: Math.round(proteinPct * 100),
    carbsPct: Math.round(carbsPct * 100),
    fatPct: Math.round(fatPct * 100),
    recommendations: recommendations.slice(0, 4),
    mealTimings,
    hydration: Math.round(data.weight * 0.033),
  };
}
