import { useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TeamMemberCard from '../components/TeamMemberCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const TEAM = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Chief Nutrition Scientist',
    bio: 'PhD in Nutritional Biochemistry from Stanford. 15 years of research in personalized nutrition and metabolic health. Former advisor to the WHO nutrition committee.',
    avatar: 'SC',
    color: 'bg-brand-green',
  },
  {
    name: 'Marcus Rivera',
    role: 'Head of Product & AI',
    bio: 'Former ML engineer at Google DeepMind. Passionate about applying AI to solve real-world health challenges. Built the core recommendation engine powering NutriAI Pro.',
    avatar: 'MR',
    color: 'bg-brand-blue',
  },
  {
    name: 'Dr. Priya Patel',
    role: 'Behavioral Nutrition Specialist',
    bio: 'Clinical psychologist specializing in eating behavior and habit formation. Author of "The Mindful Plate." Ensures our platform supports sustainable lifestyle change.',
    avatar: 'PP',
    color: 'bg-brand-orange',
  },
  {
    name: 'James Thompson',
    role: 'Fitness & Performance Coach',
    bio: 'Certified strength & conditioning specialist with 12 years coaching elite athletes. Bridges the gap between nutrition science and athletic performance.',
    avatar: 'JT',
    color: 'bg-purple-500',
  },
  {
    name: 'Aisha Okonkwo',
    role: 'Head of Engineering',
    bio: 'Full-stack engineer with expertise in blockchain and decentralized applications. Leads the team building NutriAI Pro on the Internet Computer for maximum security and privacy.',
    avatar: 'AO',
    color: 'bg-brand-green',
  },
  {
    name: 'Leo Nakamura',
    role: 'UX & Design Lead',
    bio: 'Award-winning product designer focused on health tech. Believes great design can make healthy habits effortless. Previously at Apple Health and Fitbit.',
    avatar: 'LN',
    color: 'bg-brand-blue',
  },
];

const PRESS = [
  { name: 'TechCrunch', emoji: '📰' },
  { name: 'Forbes Health', emoji: '💼' },
  { name: 'Wired', emoji: '⚡' },
  { name: 'Fast Company', emoji: '🚀' },
  { name: 'Healthline', emoji: '❤️' },
  { name: 'VentureBeat', emoji: '🎯' },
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

export default function AboutUsPage() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-hero py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-heading font-black text-5xl mb-6">
            We're on a Mission to{' '}
            <span className="gradient-text-green-blue">Democratize Nutrition</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            NutriAI Pro was founded on a simple belief: everyone deserves access to personalized, science-backed nutrition guidance — not just those who can afford a private dietitian.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeSection>
              <div>
                <h2 className="font-heading font-black text-4xl mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    It started in 2022 when Dr. Sarah Chen, frustrated by the one-size-fits-all approach of mainstream diet advice, teamed up with AI engineer Marcus Rivera to ask a bold question: <em>What if nutrition advice could be as personalized as your DNA?</em>
                  </p>
                  <p>
                    After two years of research, clinical trials, and building on the Internet Computer blockchain for maximum privacy and security, NutriAI Pro launched in 2024. Within six months, we had helped over 50,000 people transform their relationship with food.
                  </p>
                  <p>
                    Today, our team of nutritionists, AI researchers, behavioral scientists, and engineers work together to make personalized nutrition accessible to everyone — regardless of budget, location, or background.
                  </p>
                </div>
              </div>
            </FadeSection>
            <FadeSection delay={200}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '🧬', title: 'Science-First', desc: 'Every recommendation is grounded in peer-reviewed nutritional research.' },
                  { icon: '🔒', title: 'Privacy-First', desc: 'Your health data lives on the blockchain — you own it, always.' },
                  { icon: '🌍', title: 'Accessible', desc: 'World-class nutrition guidance at a fraction of the cost of a dietitian.' },
                  { icon: '❤️', title: 'Human-Centered', desc: 'Technology that empowers, not replaces, your relationship with food.' },
                ].map((v, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-neu p-5">
                    <div className="text-3xl mb-3">{v.icon}</div>
                    <h3 className="font-heading font-bold text-sm mb-1">{v.title}</h3>
                    <p className="text-xs text-muted-foreground">{v.desc}</p>
                  </div>
                ))}
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gradient-brand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <FadeSection>
            <div className="text-6xl mb-6">🌱</div>
            <blockquote className="font-heading font-black text-3xl lg:text-4xl text-white leading-tight mb-6">
              "Our mission is to make personalized, evidence-based nutrition accessible to every person on the planet — empowering them to live longer, healthier, and happier lives."
            </blockquote>
            <p className="text-white/80 text-lg">— Dr. Sarah Chen, Co-Founder & Chief Nutrition Scientist</p>
          </FadeSection>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-background-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeSection>
            <div className="text-center mb-14">
              <h2 className="font-heading font-black text-4xl mb-4">Meet the Team</h2>
              <p className="text-xl text-muted-foreground">World-class experts united by a passion for health</p>
            </div>
          </FadeSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.map((member, i) => (
              <FadeSection key={i} delay={i * 80}>
                <TeamMemberCard {...member} />
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* Press */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeSection>
            <p className="text-center text-sm font-heading font-semibold text-muted-foreground uppercase tracking-widest mb-10">
              As Featured In
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-6">
              {PRESS.map((p, i) => (
                <div key={i} className="bg-white rounded-xl shadow-neu-sm p-4 flex flex-col items-center justify-center gap-2 hover:shadow-md transition-shadow">
                  <span className="text-2xl">{p.emoji}</span>
                  <span className="text-xs font-heading font-semibold text-muted-foreground text-center">{p.name}</span>
                </div>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <FadeSection>
            <h2 className="font-heading font-black text-4xl mb-4">Join Our Mission</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Be part of the nutrition revolution. Start your personalized journey today.
            </p>
            <Button
              onClick={() => navigate({ to: '/consultation' })}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-brand-green font-heading font-bold gap-2"
            >
              Start Free Consultation <ArrowRight className="w-5 h-5" />
            </Button>
          </FadeSection>
        </div>
      </section>
    </div>
  );
}
