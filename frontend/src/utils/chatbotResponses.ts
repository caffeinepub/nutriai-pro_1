export interface BotResponse {
  message: string;
  quickReplies: string[];
}

interface IntentPattern {
  keywords: string[];
  responses: BotResponse[];
}

const INTENTS: IntentPattern[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'start', 'help', 'greet'],
    responses: [
      {
        message: "Hi there! 👋 I'm NutriBot, your personal AI nutrition assistant. I can help you with meal planning, calorie tracking, recipe ideas, and nutrition advice. What would you like to explore today?",
        quickReplies: ['Show my meal plan', 'Calculate my calories', 'Recipe ideas', 'Nutrition tips'],
      },
    ],
  },
  {
    keywords: ['calorie', 'calories', 'caloric', 'kcal', 'energy', 'intake'],
    responses: [
      {
        message: "Great question about calories! 🔥 Your daily caloric needs depend on your age, weight, height, and activity level. For most adults, a range of 1,800–2,400 calories is typical. Based on your profile, I'd recommend tracking your intake for a week to find your personal baseline. Would you like me to calculate your TDEE?",
        quickReplies: ['Calculate my TDEE', 'What are macros?', 'Best low-calorie foods', 'Track my calories'],
      },
    ],
  },
  {
    keywords: ['protein', 'muscle', 'strength', 'build', 'gains', 'amino'],
    responses: [
      {
        message: "Protein is essential for muscle building and repair! 💪 The general recommendation is 0.8–1.2g per pound of body weight for active individuals. Great protein sources include chicken breast (31g/100g), Greek yogurt (17g/100g), lentils (9g/100g), and eggs (13g/100g). Spreading protein intake across meals maximizes muscle protein synthesis.",
        quickReplies: ['High-protein meal ideas', 'Best protein sources', 'Post-workout nutrition', 'Protein timing'],
      },
    ],
  },
  {
    keywords: ['meal', 'plan', 'planning', 'schedule', 'week', 'prep'],
    responses: [
      {
        message: "Meal planning is one of the best habits for nutrition success! 📅 I recommend planning 5–7 days ahead, batch cooking proteins and grains on Sundays, and keeping healthy snacks prepped. Your personalized meal plan is available in the Meal Plan section. Would you like some meal prep tips?",
        quickReplies: ['View my meal plan', 'Meal prep tips', 'Quick meal ideas', 'Batch cooking guide'],
      },
    ],
  },
  {
    keywords: ['recipe', 'cook', 'make', 'prepare', 'dish', 'food'],
    responses: [
      {
        message: "I love sharing recipes! 🍳 Here are some quick, nutritious options: **Overnight Oats** (5 min prep), **Grilled Chicken Salad** (15 min), or **Salmon with Roasted Veggies** (25 min). All are packed with nutrients and easy to make. Check out the Recipe Library for 20+ detailed recipes!",
        quickReplies: ['Browse recipe library', 'Quick 15-min meals', 'Healthy breakfast ideas', 'High-protein dinners'],
      },
    ],
  },
  {
    keywords: ['weight', 'lose', 'loss', 'fat', 'slim', 'diet', 'cut'],
    responses: [
      {
        message: "Sustainable weight loss is about creating a moderate calorie deficit (300–500 cal/day) while maintaining adequate protein. 🎯 Focus on whole foods, vegetables, lean proteins, and fiber-rich carbs. Avoid crash diets — they often lead to muscle loss and rebound weight gain. Aim for 0.5–1 lb per week for lasting results.",
        quickReplies: ['Create a deficit plan', 'Best fat-loss foods', 'Exercise recommendations', 'Track my progress'],
      },
    ],
  },
  {
    keywords: ['vegan', 'vegetarian', 'plant', 'dairy-free', 'gluten', 'allergy', 'restriction'],
    responses: [
      {
        message: "Dietary restrictions are totally manageable with the right planning! 🌱 For vegans, focus on combining plant proteins (rice + beans, hummus + pita) and consider B12, iron, and omega-3 supplements. For gluten-free, quinoa, rice, and oats (certified GF) are great staples. I can customize your meal plan to fit your needs!",
        quickReplies: ['Vegan protein sources', 'Gluten-free meal ideas', 'Update my preferences', 'Supplement guide'],
      },
    ],
  },
  {
    keywords: ['water', 'hydration', 'drink', 'hydrate', 'fluid'],
    responses: [
      {
        message: "Hydration is often overlooked but crucial for metabolism, energy, and performance! 💧 The general guideline is 8 glasses (2L) per day, but active individuals need more — roughly 0.033L per kg of body weight. Signs of dehydration include fatigue, headaches, and dark urine. Try starting each morning with a large glass of water!",
        quickReplies: ['Hydration calculator', 'Best hydrating foods', 'Electrolyte tips', 'Morning routine tips'],
      },
    ],
  },
  {
    keywords: ['sleep', 'rest', 'recovery', 'tired', 'fatigue', 'energy'],
    responses: [
      {
        message: "Sleep is your secret nutrition weapon! 😴 Poor sleep increases hunger hormones (ghrelin) and decreases satiety hormones (leptin), making it harder to stick to your nutrition goals. Aim for 7–9 hours. Avoid heavy meals 2–3 hours before bed, and consider magnesium-rich foods like spinach, almonds, and dark chocolate to improve sleep quality.",
        quickReplies: ['Sleep-supporting foods', 'Evening meal ideas', 'Recovery nutrition', 'Stress management tips'],
      },
    ],
  },
  {
    keywords: ['motivat', 'stuck', 'plateau', 'progress', 'cheat', 'fail', 'give up'],
    responses: [
      {
        message: "You've got this! 🌟 Plateaus are completely normal — they're a sign your body has adapted. Try changing up your routine: adjust calories by 100–200, vary your exercise, or try intermittent fasting. Remember, consistency beats perfection. Even small daily improvements compound into massive results over time. What specific challenge are you facing?",
        quickReplies: ['Break a plateau', 'Cheat meal strategy', 'Track my streak', 'Set a new goal'],
      },
    ],
  },
  {
    keywords: ['supplement', 'vitamin', 'mineral', 'omega', 'creatine', 'whey'],
    responses: [
      {
        message: "Supplements can fill nutritional gaps but shouldn't replace whole foods! 💊 Evidence-backed options include: Vitamin D (most people are deficient), Omega-3s (anti-inflammatory), Creatine (muscle performance), and Magnesium (sleep & recovery). Always prioritize food first, and consult a healthcare provider before starting new supplements.",
        quickReplies: ['Essential supplements', 'Protein powder guide', 'Vitamin D sources', 'Natural alternatives'],
      },
    ],
  },
  {
    keywords: ['shopping', 'grocery', 'buy', 'store', 'list'],
    responses: [
      {
        message: "Smart grocery shopping is key to nutrition success! 🛒 My top tips: shop the perimeter of the store (fresh produce, proteins, dairy), buy in bulk for staples (oats, rice, lentils), and never shop hungry. Your personalized shopping list is auto-generated from your meal plan — check it out in the Shopping List section!",
        quickReplies: ['View shopping list', 'Budget-friendly foods', 'Pantry essentials', 'Meal prep staples'],
      },
    ],
  },
];

const DEFAULT_RESPONSE: BotResponse = {
  message: "That's a great question! 🤔 I'm here to help with all things nutrition. Could you tell me more about what you're looking for? I can help with meal planning, calorie tracking, recipe ideas, dietary restrictions, and general nutrition advice.",
  quickReplies: ['Meal planning help', 'Calorie information', 'Recipe ideas', 'Nutrition basics'],
};

export function getBotResponse(userMessage: string): BotResponse {
  const lower = userMessage.toLowerCase();

  for (const intent of INTENTS) {
    if (intent.keywords.some(kw => lower.includes(kw))) {
      const responses = intent.responses;
      return responses[Math.floor(Math.random() * responses.length)];
    }
  }

  return DEFAULT_RESPONSE;
}

export const WELCOME_MESSAGE: BotResponse = {
  message: "Welcome to NutriBot! 🥗 I'm your AI-powered nutrition assistant. I can help you with personalized meal planning, calorie tracking, recipe suggestions, and evidence-based nutrition advice. What's your nutrition goal today?",
  quickReplies: ['Help me lose weight', 'Build muscle', 'Improve my diet', 'Get a meal plan'],
};
