import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import PricingCard from '../components/PricingCard';
import FAQAccordion from '../components/FAQAccordion';

const PLANS = {
  monthly: [
    {
      name: 'Free',
      price: 0,
      period: 'month',
      description: 'Perfect for getting started with healthy eating.',
      features: [
        'AI Nutrition Consultation (1/month)',
        'Basic meal plan (3 days)',
        'Recipe library (20 recipes)',
        'Basic progress tracking',
        'Community support',
      ],
      cta: 'Get Started Free',
      recommended: false,
    },
    {
      name: 'Pro',
      price: 12,
      period: 'month',
      description: 'Everything you need for a complete nutrition transformation.',
      features: [
        'Unlimited AI consultations',
        'Full 7-day meal plans',
        'Complete recipe library (100+)',
        'Advanced progress tracking',
        'Smart shopping lists',
        'NutriBot AI chat',
        'Priority support',
      ],
      cta: 'Start Pro Trial',
      recommended: true,
    },
    {
      name: 'Premium',
      price: 24,
      period: 'month',
      description: 'For serious health enthusiasts who want the best.',
      features: [
        'Everything in Pro',
        'Personalized macro coaching',
        'Weekly plan regeneration',
        'Advanced analytics & insights',
        'Meal prep video guides',
        'Dedicated nutritionist chat',
        'White-glove onboarding',
      ],
      cta: 'Go Premium',
      recommended: false,
    },
  ],
  annual: [
    {
      name: 'Free',
      price: 0,
      period: 'year',
      description: 'Perfect for getting started with healthy eating.',
      features: [
        'AI Nutrition Consultation (1/month)',
        'Basic meal plan (3 days)',
        'Recipe library (20 recipes)',
        'Basic progress tracking',
        'Community support',
      ],
      cta: 'Get Started Free',
      recommended: false,
      annualDiscount: 0,
    },
    {
      name: 'Pro',
      price: 96,
      period: 'year',
      description: 'Everything you need for a complete nutrition transformation.',
      features: [
        'Unlimited AI consultations',
        'Full 7-day meal plans',
        'Complete recipe library (100+)',
        'Advanced progress tracking',
        'Smart shopping lists',
        'NutriBot AI chat',
        'Priority support',
      ],
      cta: 'Start Pro Trial',
      recommended: true,
      annualDiscount: 33,
    },
    {
      name: 'Premium',
      price: 192,
      period: 'year',
      description: 'For serious health enthusiasts who want the best.',
      features: [
        'Everything in Pro',
        'Personalized macro coaching',
        'Weekly plan regeneration',
        'Advanced analytics & insights',
        'Meal prep video guides',
        'Dedicated nutritionist chat',
        'White-glove onboarding',
      ],
      cta: 'Go Premium',
      recommended: false,
      annualDiscount: 33,
    },
  ],
};

const FAQ_ITEMS = [
  { question: 'Is there a free trial?', answer: 'Yes! Our Free plan is available forever with no credit card required. You can upgrade to Pro or Premium at any time.' },
  { question: 'Can I cancel my subscription anytime?', answer: 'Absolutely. You can cancel your subscription at any time from your Settings page. You\'ll retain access until the end of your billing period.' },
  { question: 'How does the AI generate my meal plan?', answer: 'Our AI uses your health goals, dietary preferences, activity level, age, weight, and height to calculate your caloric needs and macro targets, then generates a personalized weekly meal plan from our recipe database.' },
  { question: 'Is my health data secure?', answer: 'Yes. Your data is stored securely on the Internet Computer blockchain, which means you own your data. We never sell or share your personal health information with third parties.' },
  { question: 'Can I change my dietary preferences after signing up?', answer: 'Yes! You can update your dietary preferences, allergies, and health goals at any time from the Settings page. Your meal plan will be regenerated to reflect your new preferences.' },
  { question: 'What dietary types are supported?', answer: 'We support vegan, vegetarian, keto, paleo, gluten-free, dairy-free, and many more. You can also specify allergies to nuts, shellfish, eggs, soy, wheat, fish, and milk.' },
  { question: 'How often is my meal plan updated?', answer: 'Your meal plan is generated fresh each week. Pro and Premium users can also regenerate individual meals at any time with one click.' },
  { question: 'Is NutriAI Pro a substitute for medical advice?', answer: 'No. NutriAI Pro provides general nutrition guidance based on established dietary science. Always consult a qualified healthcare provider or registered dietitian for medical nutrition therapy.' },
];

export default function PricingPage() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const navigate = useNavigate();
  const plans = PLANS[billing];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-heading font-black text-5xl mb-4">
            Simple, <span className="gradient-text-green-blue">Transparent</span> Pricing
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Start free, upgrade when you're ready. No hidden fees.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-white rounded-full p-1.5 shadow-neu-sm">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 rounded-full text-sm font-heading font-semibold transition-all ${
                billing === 'monthly' ? 'bg-primary text-primary-foreground shadow-brand-green' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('annual')}
              className={`px-5 py-2 rounded-full text-sm font-heading font-semibold transition-all ${
                billing === 'annual' ? 'bg-primary text-primary-foreground shadow-brand-green' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Annual
              <span className="ml-2 text-xs bg-accent/20 text-accent-foreground px-2 py-0.5 rounded-full">Save 33%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {plans.map((plan, i) => (
              <PricingCard
                key={i}
                {...plan}
                annualDiscount={billing === 'annual' && plan.annualDiscount ? plan.annualDiscount : undefined}
                onSelect={() => navigate({ to: '/consultation' })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-black text-4xl mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about NutriAI Pro</p>
          </div>
          <FAQAccordion items={FAQ_ITEMS} />
        </div>
      </section>
    </div>
  );
}
