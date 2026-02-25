import { Mail, MessageCircle, Clock, MapPin } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import SupportChannelCard from '../components/SupportChannelCard';
import FAQAccordion from '../components/FAQAccordion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const SUPPORT_CHANNELS = [
  {
    icon: Mail,
    title: 'Email Support',
    description: 'Send us a detailed message and we\'ll respond within 24 hours.',
    detail: 'support@nutriaipro.com',
    color: 'bg-brand-green',
  },
  {
    icon: MessageCircle,
    title: 'Live Chat',
    description: 'Chat with our support team in real-time during business hours.',
    detail: 'Available Mon–Fri, 9am–6pm EST',
    color: 'bg-brand-blue',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    description: 'Book a 30-minute call with a nutrition specialist.',
    detail: 'Mon–Fri, 10am–4pm EST',
    color: 'bg-brand-orange',
  },
];

const FAQ_ITEMS = [
  {
    question: 'How do I get started with NutriAI Pro?',
    answer: 'Simply click "Start Free Consultation" on the homepage. You\'ll complete a 4-step intake form covering your goals, dietary preferences, activity level, and metrics. Our AI will generate your personalized nutrition plan in seconds.',
  },
  {
    question: 'Is my health data secure and private?',
    answer: 'Absolutely. NutriAI Pro is built on the Internet Computer blockchain, which means your data is encrypted and stored in a decentralized manner. You own your data — we never sell or share it with third parties.',
  },
  {
    question: 'Can I change my dietary preferences after signing up?',
    answer: 'Yes! You can update your dietary preferences, allergies, and health goals at any time from the Settings page. Your meal plan will automatically reflect your updated preferences.',
  },
  {
    question: 'How accurate are the calorie and macro calculations?',
    answer: 'Our calculations use the Mifflin-St Jeor equation for BMR estimation, which is considered the most accurate formula for most adults. We then apply activity multipliers and goal-based adjustments. Individual results may vary based on metabolic factors.',
  },
  {
    question: 'What if I don\'t like a meal in my plan?',
    answer: 'No problem! On the Meal Plan page, you can click the regenerate button on any meal slot to get a new suggestion. You can regenerate individual meals as many times as you like.',
  },
  {
    question: 'How do I cancel my subscription?',
    answer: 'You can cancel your subscription at any time from the Settings page. After cancellation, you\'ll retain access to your plan until the end of your current billing period. No cancellation fees.',
  },
  {
    question: 'Is NutriAI Pro suitable for people with medical conditions?',
    answer: 'NutriAI Pro provides general nutrition guidance based on established dietary science. If you have a medical condition such as diabetes, kidney disease, or eating disorders, please consult a registered dietitian or healthcare provider before making significant dietary changes.',
  },
  {
    question: 'Can I use NutriAI Pro on my mobile device?',
    answer: 'Yes! NutriAI Pro is fully responsive and works beautifully on smartphones, tablets, and desktop computers. Simply open it in your mobile browser — no app download required.',
  },
];

function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function ContactSupportPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-heading font-black text-5xl mb-4">
            We're Here to <span className="gradient-text-green-blue">Help</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a question, feedback, or need support? Our team is ready to assist you on your nutrition journey.
          </p>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeSection>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
              {SUPPORT_CHANNELS.map((channel, i) => (
                <SupportChannelCard key={i} {...channel} />
              ))}
            </div>
          </FadeSection>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <FadeSection>
              <div>
                <h2 className="font-heading font-black text-3xl mb-3">Send Us a Message</h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form and we'll get back to you within 24 hours. For urgent issues, use our live chat.
                </p>
                <div className="bg-white rounded-2xl shadow-neu p-6">
                  <ContactForm />
                </div>
              </div>
            </FadeSection>

            <FadeSection delay={200}>
              <div>
                <h2 className="font-heading font-black text-3xl mb-3">Quick Info</h2>
                <p className="text-muted-foreground mb-8">
                  Common details you might need.
                </p>
                <div className="space-y-4">
                  {[
                    { icon: Mail, label: 'General Inquiries', value: 'hello@nutriaipro.com' },
                    { icon: MessageCircle, label: 'Technical Support', value: 'support@nutriaipro.com' },
                    { icon: Clock, label: 'Response Time', value: 'Within 24 hours' },
                    { icon: MapPin, label: 'Headquarters', value: 'San Francisco, CA, USA' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white rounded-xl shadow-neu-sm p-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{item.label}</p>
                        <p className="font-medium text-foreground text-sm">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <FadeSection>
            <div className="text-center mb-12">
              <h2 className="font-heading font-black text-4xl mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground">Quick answers to common questions</p>
            </div>
          </FadeSection>
          <FadeSection delay={100}>
            <FAQAccordion items={FAQ_ITEMS} />
          </FadeSection>
        </div>
      </section>
    </div>
  );
}
