import { useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const FEATURES = [
  {
    icon: '🧠',
    title: 'AI-Powered Meal Planning',
    description: 'Our advanced AI analyzes your health goals, dietary preferences, activity level, and metabolic data to generate truly personalized weekly meal plans. No two plans are the same.',
    highlights: ['Personalized to your biology', 'Adapts as you progress', 'Considers 50+ dietary factors'],
  },
  {
    icon: '📚',
    title: 'Recipe Library',
    description: 'Access 100+ chef-crafted, nutritionist-approved recipes with detailed macro breakdowns, prep times, and step-by-step instructions. Filter by dietary type, meal category, and more.',
    highlights: ['100+ healthy recipes', 'Detailed macro info', 'Multiple dietary filters'],
  },
  {
    icon: '📊',
    title: 'Progress Tracking',
    description: 'Visualize your health journey with beautiful charts tracking weight, calories, and macros over time. Earn milestone badges and maintain streaks to stay motivated.',
    highlights: ['Visual progress charts', 'Milestone badges', 'Streak tracking'],
  },
  {
    icon: '🛒',
    title: 'Smart Shopping Lists',
    description: 'Automatically generate consolidated grocery lists from your weekly meal plan, organized by store section. Check off items as you shop and add custom items.',
    highlights: ['Auto-generated from meal plan', 'Organized by category', 'Custom item support'],
  },
  {
    icon: '💬',
    title: 'NutriBot AI Chat',
    description: 'Get instant answers to your nutrition questions 24/7 from NutriBot, your AI nutrition assistant. Covers everything from calorie queries to recipe suggestions.',
    highlights: ['24/7 availability', '10+ intent categories', 'Personalized responses'],
  },
  {
    icon: '⚙️',
    title: 'Dietary Customization',
    description: 'Full support for 10+ dietary preferences including vegan, vegetarian, keto, paleo, gluten-free, and dairy-free. Allergy management built in.',
    highlights: ['10+ dietary types', 'Allergy management', 'Flexible preferences'],
  },
  {
    icon: '📅',
    title: 'Weekly Meal Schedule',
    description: 'View your entire week at a glance with our intuitive meal schedule grid. Regenerate individual meals with one click if something doesn\'t appeal to you.',
    highlights: ['7-day overview', 'One-click regeneration', 'Meal detail view'],
  },
  {
    icon: '🔒',
    title: 'Secure & Private',
    description: 'Your health data is encrypted and stored securely on the Internet Computer blockchain. You own your data — we never sell it to third parties.',
    highlights: ['Blockchain security', 'Data ownership', 'No data selling'],
  },
  {
    icon: '📱',
    title: 'Mobile-First Design',
    description: 'Fully responsive design that works beautifully on any device. Access your meal plan, shopping list, and progress tracking from anywhere.',
    highlights: ['Works on all devices', 'Fast & responsive', 'Offline-friendly'],
  },
];

function FadeCard({ feature, delay }: { feature: typeof FEATURES[0]; delay: number }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="bg-white rounded-2xl shadow-neu p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms, box-shadow 0.3s, translate 0.3s`,
      }}
    >
      <div className="text-4xl mb-4">{feature.icon}</div>
      <h3 className="font-heading font-bold text-lg mb-2">{feature.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">{feature.description}</p>
      <ul className="space-y-1.5">
        {feature.highlights.map((h, i) => (
          <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            {h}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FeaturesPage() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-heading font-black text-5xl mb-4">
            Everything You Need to{' '}
            <span className="gradient-text-green-blue">Eat Better</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            NutriAI Pro combines cutting-edge AI with evidence-based nutrition science to give you a complete health transformation toolkit.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <FadeCard key={i} feature={f} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-brand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-black text-4xl text-white mb-4">
            Ready to Experience All These Features?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Start your free AI consultation today — no credit card required.
          </p>
          <Button
            onClick={() => navigate({ to: '/consultation' })}
            size="lg"
            className="bg-white text-primary hover:bg-white/90 font-heading font-bold text-base px-10"
          >
            Start Free Consultation <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
