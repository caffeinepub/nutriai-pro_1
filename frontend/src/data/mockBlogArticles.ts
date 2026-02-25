export interface BlogArticle {
  id: string;
  title: string;
  category: 'Nutrition' | 'Fitness' | 'Recipes' | 'Wellness';
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  emoji: string;
}

export const MOCK_BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'a1',
    title: 'The Science Behind Personalized Nutrition: Why One Size Doesn\'t Fit All',
    category: 'Nutrition',
    date: 'Feb 18, 2026',
    readTime: '6 min read',
    excerpt: 'Discover why your unique genetic makeup, gut microbiome, and lifestyle factors mean that the perfect diet is different for everyone — and how AI is changing the game.',
    author: 'Dr. Sarah Chen',
    authorRole: 'Chief Nutrition Scientist',
    emoji: '🧬',
    content: `Personalized nutrition is revolutionizing how we think about food and health. For decades, dietary guidelines were based on population averages — but emerging research shows that individual responses to the same foods can vary dramatically.\n\nYour gut microbiome, which contains trillions of bacteria, plays a crucial role in how you metabolize nutrients. Studies from the Weizmann Institute found that two people eating identical meals can have completely different blood sugar responses based on their microbiome composition.\n\nGenetics also plays a significant role. Variants in genes like MTHFR affect folate metabolism, while APOE variants influence how your body processes dietary fats. This is why some people thrive on high-fat diets while others see their cholesterol skyrocket.\n\nAI-powered nutrition platforms like NutriAI Pro analyze these individual factors to create truly personalized recommendations. By combining your health goals, dietary preferences, activity level, and metabolic data, we can generate meal plans that work specifically for your body.\n\nThe future of nutrition isn't about following the latest trend diet — it's about understanding your unique biology and fueling your body accordingly.`,
  },
  {
    id: 'a2',
    title: '10 High-Protein Breakfast Ideas to Fuel Your Morning',
    category: 'Recipes',
    date: 'Feb 15, 2026',
    readTime: '4 min read',
    excerpt: 'Starting your day with adequate protein sets the tone for better food choices, sustained energy, and improved body composition. Here are 10 delicious options.',
    author: 'Chef Marcus Rivera',
    authorRole: 'Head Recipe Developer',
    emoji: '🍳',
    content: `Protein at breakfast is one of the most evidence-backed nutrition strategies for weight management and sustained energy. Research shows that a high-protein breakfast reduces hunger hormones and increases satiety hormones for hours afterward.\n\nHere are 10 delicious high-protein breakfast options:\n\n1. **Greek Yogurt Parfait** (22g protein) — Layer Greek yogurt with granola and berries\n2. **Spinach & Feta Omelette** (24g protein) — Three eggs with wilted spinach and crumbled feta\n3. **Cottage Cheese Bowl** (28g protein) — Topped with fruit and a drizzle of honey\n4. **Smoked Salmon Bagel** (26g protein) — Whole grain bagel with cream cheese and salmon\n5. **Protein Smoothie** (30g protein) — Blend protein powder with banana and almond milk\n6. **Egg White Scramble** (22g protein) — With vegetables and whole grain toast\n7. **Overnight Oats with Protein** (20g protein) — Add protein powder to your overnight oats\n8. **Turkey Breakfast Burrito** (28g protein) — Scrambled eggs with turkey and vegetables\n9. **Chia Seed Pudding** (18g protein) — Made with protein-fortified milk\n10. **Avocado Egg Toast** (18g protein) — Two eggs on whole grain toast with avocado\n\nAim for 25-35g of protein at breakfast for optimal satiety and muscle protein synthesis.`,
  },
  {
    id: 'a3',
    title: 'How to Build a Sustainable Exercise Routine That Complements Your Diet',
    category: 'Fitness',
    date: 'Feb 12, 2026',
    readTime: '7 min read',
    excerpt: 'Exercise and nutrition are two sides of the same coin. Learn how to sync your workout schedule with your meal timing for maximum results.',
    author: 'Coach James Thompson',
    authorRole: 'Fitness & Nutrition Coach',
    emoji: '💪',
    content: `The relationship between exercise and nutrition is synergistic — each amplifies the benefits of the other. Yet many people treat them as separate endeavors, missing out on significant performance and body composition gains.\n\nPre-workout nutrition should focus on easily digestible carbohydrates and moderate protein, consumed 1-2 hours before training. A banana with Greek yogurt or oatmeal with berries are excellent choices.\n\nPost-workout nutrition is critical for recovery. The "anabolic window" — the 30-60 minutes after exercise — is when your muscles are most receptive to nutrients. Aim for 20-40g of protein and 40-80g of carbohydrates within this window.\n\nFor strength training, prioritize protein intake throughout the day (1.6-2.2g per kg body weight). For endurance sports, carbohydrate periodization — varying carb intake based on training intensity — can significantly improve performance.\n\nRest days are equally important. Don't drastically cut calories on rest days; your body is still repairing and adapting. Slightly reduce carbohydrates but maintain protein intake.\n\nConsistency is the ultimate key. A moderate plan followed consistently beats a perfect plan followed sporadically every time.`,
  },
  {
    id: 'a4',
    title: 'The Gut-Brain Connection: How Your Diet Affects Mental Health',
    category: 'Wellness',
    date: 'Feb 8, 2026',
    readTime: '5 min read',
    excerpt: 'Emerging research reveals a powerful bidirectional relationship between your gut microbiome and your brain. What you eat directly influences your mood, cognition, and mental wellbeing.',
    author: 'Dr. Sarah Chen',
    authorRole: 'Chief Nutrition Scientist',
    emoji: '🧠',
    content: `The gut-brain axis is one of the most exciting frontiers in nutritional science. Your gut contains over 100 million neurons — more than your spinal cord — and produces 95% of your body's serotonin, the "happiness neurotransmitter."\n\nA diet rich in fermented foods (yogurt, kefir, kimchi, sauerkraut) has been shown to reduce anxiety and depression symptoms by improving gut microbiome diversity. A landmark 2021 study found that a Mediterranean-style diet reduced depression risk by 33%.\n\nOmega-3 fatty acids, found in fatty fish, walnuts, and flaxseeds, are particularly important for brain health. They reduce neuroinflammation and support the production of brain-derived neurotrophic factor (BDNF), which promotes the growth of new brain cells.\n\nConversely, ultra-processed foods high in refined sugars and artificial additives have been linked to increased rates of depression and anxiety. The inflammatory compounds in these foods can cross the blood-brain barrier and disrupt neurotransmitter production.\n\nPractical steps: Add fermented foods daily, eat fatty fish 2-3 times per week, minimize ultra-processed foods, and ensure adequate magnesium intake (found in dark leafy greens, nuts, and seeds) for stress regulation.`,
  },
  {
    id: 'a5',
    title: 'Meal Prep Mastery: How to Prep a Week of Healthy Meals in 2 Hours',
    category: 'Recipes',
    date: 'Feb 5, 2026',
    readTime: '8 min read',
    excerpt: 'Meal prepping is the single most effective strategy for maintaining a healthy diet during a busy week. Here\'s our complete guide to efficient, delicious meal prep.',
    author: 'Chef Marcus Rivera',
    authorRole: 'Head Recipe Developer',
    emoji: '🥡',
    content: `Meal prepping transforms healthy eating from a daily struggle into a seamless habit. With just 2 hours on Sunday, you can have nutritious meals ready for the entire week.\n\nThe key is to prep components, not complete meals. Cook a large batch of grains (quinoa, brown rice), roast a variety of vegetables, and prepare 2-3 protein sources. Then mix and match throughout the week for variety.\n\nWeek 1 Prep Plan:\n- Cook 2 cups quinoa and 2 cups brown rice\n- Roast 2 sheet pans of mixed vegetables (broccoli, bell peppers, sweet potato)\n- Grill 6 chicken breasts and bake 4 salmon fillets\n- Hard-boil 12 eggs\n- Prepare overnight oats for 3 days\n- Wash and chop salad greens\n\nStorage tips: Use glass containers for better freshness. Most prepped foods last 4-5 days in the refrigerator. Freeze proteins in individual portions for longer storage.\n\nThe financial benefit is significant too — meal prepping reduces food waste and eliminates expensive takeout meals. Most people save $100-200 per month by meal prepping consistently.`,
  },
  {
    id: 'a6',
    title: 'Understanding Macronutrients: A Complete Guide to Protein, Carbs, and Fat',
    category: 'Nutrition',
    date: 'Jan 30, 2026',
    readTime: '9 min read',
    excerpt: 'Macronutrients are the foundation of your diet. Understanding how each one works in your body empowers you to make smarter food choices and reach your goals faster.',
    author: 'Dr. Sarah Chen',
    authorRole: 'Chief Nutrition Scientist',
    emoji: '⚖️',
    content: `Macronutrients — protein, carbohydrates, and fat — are the three main categories of nutrients that provide energy and building blocks for your body. Understanding each one is fundamental to optimizing your nutrition.\n\nProtein (4 calories/gram): The building block of muscle, enzymes, and hormones. Essential for tissue repair, immune function, and satiety. Aim for 1.6-2.2g per kg body weight for active individuals. Best sources: chicken, fish, eggs, legumes, Greek yogurt.\n\nCarbohydrates (4 calories/gram): Your body's preferred energy source, especially for the brain and high-intensity exercise. Not all carbs are equal — complex carbs (oats, quinoa, sweet potato) provide sustained energy, while simple carbs (sugar, white bread) cause rapid blood sugar spikes. Fiber, a type of carbohydrate, is crucial for gut health.\n\nFat (9 calories/gram): Essential for hormone production, vitamin absorption (A, D, E, K), and brain health. Focus on unsaturated fats (avocado, olive oil, nuts, fatty fish) and limit saturated fats. Avoid trans fats entirely.\n\nThe ideal macro ratio depends on your goals: weight loss (30% protein, 35% carbs, 35% fat), muscle gain (35% protein, 40% carbs, 25% fat), endurance (20% protein, 55% carbs, 25% fat). Use NutriAI Pro's consultation tool to get your personalized macro targets.`,
  },
  {
    id: 'a7',
    title: '5 Mindfulness Practices That Transform Your Relationship with Food',
    category: 'Wellness',
    date: 'Jan 25, 2026',
    readTime: '5 min read',
    excerpt: 'Mindful eating isn\'t just a trend — it\'s a scientifically validated approach to improving digestion, reducing overeating, and finding genuine enjoyment in food.',
    author: 'Dr. Priya Patel',
    authorRole: 'Behavioral Nutrition Specialist',
    emoji: '🧘',
    content: `Mindful eating is the practice of bringing full attention to the experience of eating — the taste, texture, smell, and satisfaction of food. Research shows it can reduce binge eating by 40% and improve overall dietary quality.\n\n5 Mindfulness Practices for Better Eating:\n\n1. **The Hunger Scale**: Before eating, rate your hunger from 1-10. Aim to eat at 3-4 (moderately hungry) and stop at 6-7 (comfortably satisfied). This prevents both undereating and overeating.\n\n2. **Eliminate Distractions**: Turn off screens during meals. Studies show people eat 25% more when distracted by TV or phones.\n\n3. **Chew Thoroughly**: Aim for 20-30 chews per bite. This improves digestion, slows eating pace, and gives satiety hormones time to signal fullness (which takes 20 minutes).\n\n4. **Gratitude Practice**: Take a moment before eating to appreciate your food — where it came from, who prepared it, and how it nourishes your body.\n\n5. **Emotional Check-In**: Before reaching for food, ask: "Am I physically hungry, or am I eating for emotional reasons?" Developing this awareness is the first step to breaking emotional eating patterns.`,
  },
  {
    id: 'a8',
    title: 'The Ultimate Anti-Inflammatory Diet Guide',
    category: 'Nutrition',
    date: 'Jan 20, 2026',
    readTime: '7 min read',
    excerpt: 'Chronic inflammation is linked to virtually every major disease. Discover which foods fight inflammation and which ones fuel it — and how to build an anti-inflammatory eating pattern.',
    author: 'Dr. Sarah Chen',
    authorRole: 'Chief Nutrition Scientist',
    emoji: '🫐',
    content: `Chronic low-grade inflammation is now recognized as a root cause of heart disease, type 2 diabetes, cancer, Alzheimer's, and autoimmune conditions. The good news: your diet is one of the most powerful tools for controlling inflammation.\n\nTop Anti-Inflammatory Foods:\n- Fatty fish (salmon, sardines, mackerel) — rich in omega-3s EPA and DHA\n- Berries (blueberries, strawberries, cherries) — packed with anthocyanins\n- Leafy greens (spinach, kale, arugula) — high in vitamin K and antioxidants\n- Olive oil — contains oleocanthal, which has similar effects to ibuprofen\n- Turmeric — curcumin is one of the most potent natural anti-inflammatories\n- Green tea — EGCG reduces inflammatory markers\n- Nuts (especially walnuts) — omega-3s and polyphenols\n\nPro-Inflammatory Foods to Limit:\n- Refined sugars and high-fructose corn syrup\n- Refined carbohydrates (white bread, pastries)\n- Vegetable oils high in omega-6 (corn, soybean, sunflower)\n- Processed meats\n- Alcohol (in excess)\n- Trans fats\n\nThe Mediterranean diet, which emphasizes anti-inflammatory foods, has the strongest evidence base for reducing chronic disease risk. Aim to incorporate at least 3-4 anti-inflammatory foods daily.`,
  },
];
