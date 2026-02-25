import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    role: 'Lost 28 lbs in 4 months',
    text: 'NutriAI Pro completely transformed my relationship with food. The personalized meal plans are so easy to follow, and the AI chat is like having a nutritionist in my pocket 24/7. I\'ve never felt better!',
    rating: 5,
    avatar: 'SM',
    color: 'bg-brand-green',
  },
  {
    name: 'James K.',
    role: 'Gained 12 lbs of muscle',
    text: 'As a fitness enthusiast, I needed precise macro tracking. NutriAI Pro nailed my protein targets and the recipe library is incredible. My performance in the gym has never been better.',
    rating: 5,
    avatar: 'JK',
    color: 'bg-brand-blue',
  },
  {
    name: 'Priya R.',
    role: 'Managing Type 2 Diabetes',
    text: 'The dietary customization for my diabetes management is outstanding. The app understands my restrictions and still creates delicious, satisfying meal plans. My blood sugar is finally under control.',
    rating: 5,
    avatar: 'PR',
    color: 'bg-brand-orange',
  },
  {
    name: 'Michael T.',
    role: 'Marathon Runner',
    text: 'The carb periodization recommendations for my training schedule are spot-on. I PR\'d my last marathon by 8 minutes after following NutriAI Pro\'s fueling strategy. Absolutely worth every penny.',
    rating: 5,
    avatar: 'MT',
    color: 'bg-brand-green',
  },
  {
    name: 'Emma L.',
    role: 'Busy Mom of 3',
    text: 'The shopping list feature saves me so much time! It auto-generates everything I need for the week\'s meal plan. My whole family is eating healthier and I\'m spending less time in the kitchen.',
    rating: 5,
    avatar: 'EL',
    color: 'bg-brand-blue',
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      goNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [current]);

  const goNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(prev => (prev + 1) % TESTIMONIALS.length);
      setIsAnimating(false);
    }, 300);
  };

  const goPrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
      setIsAnimating(false);
    }, 300);
  };

  const t = TESTIMONIALS[current];

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
        <div className="bg-white rounded-3xl shadow-neu p-8 md:p-10 text-center">
          <div className="flex justify-center mb-4">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8 italic">
            "{t.text}"
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className={`w-12 h-12 rounded-full ${t.color} flex items-center justify-center text-white font-heading font-bold`}>
              {t.avatar}
            </div>
            <div className="text-left">
              <p className="font-heading font-semibold text-foreground">{t.name}</p>
              <p className="text-sm text-muted-foreground">{t.role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button onClick={goPrev} className="w-10 h-10 rounded-full bg-white shadow-neu-sm flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-6' : 'bg-border'}`}
            />
          ))}
        </div>
        <button onClick={goNext} className="w-10 h-10 rounded-full bg-white shadow-neu-sm flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
