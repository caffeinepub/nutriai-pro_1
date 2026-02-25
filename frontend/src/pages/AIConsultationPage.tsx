import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ArrowRight, ArrowLeft, CheckCircle, Flame, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useSaveCallerUserProfile } from '../hooks/useQueries';
import { calculateNutritionSummary, type IntakeData } from '../utils/aiSimulation';
import type { UserProfile } from '../backend';

const GOALS = [
  { id: 'lose_weight', label: 'Lose Weight', icon: '⚖️' },
  { id: 'gain_muscle', label: 'Build Muscle', icon: '💪' },
  { id: 'maintain', label: 'Maintain Weight', icon: '🎯' },
  { id: 'improve_energy', label: 'Improve Energy', icon: '⚡' },
  { id: 'better_health', label: 'Better Health', icon: '❤️' },
];

const DIETARY = [
  { id: 'none', label: 'No Restrictions', icon: '🍽️' },
  { id: 'vegan', label: 'Vegan', icon: '🌱' },
  { id: 'vegetarian', label: 'Vegetarian', icon: '🥗' },
  { id: 'keto', label: 'Keto', icon: '🥑' },
  { id: 'paleo', label: 'Paleo', icon: '🥩' },
  { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾' },
  { id: 'dairy-free', label: 'Dairy-Free', icon: '🥛' },
];

const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'Sedentary', desc: 'Little or no exercise' },
  { id: 'light', label: 'Lightly Active', desc: '1-3 days/week' },
  { id: 'moderate', label: 'Moderately Active', desc: '3-5 days/week' },
  { id: 'active', label: 'Very Active', desc: '6-7 days/week' },
  { id: 'veryActive', label: 'Extremely Active', desc: 'Physical job + exercise' },
];

const ALLERGIES = ['Nuts', 'Shellfish', 'Eggs', 'Soy', 'Wheat', 'Fish', 'Milk', 'None'];

interface FormData {
  goals: string[];
  dietaryRestrictions: string[];
  allergies: string[];
  activityLevel: string;
  age: string;
  weight: string;
  height: string;
  gender: string;
}

const INITIAL_FORM: FormData = {
  goals: [],
  dietaryRestrictions: [],
  allergies: [],
  activityLevel: '',
  age: '',
  weight: '',
  height: '',
  gender: 'male',
};

export default function AIConsultationPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof calculateNutritionSummary> | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { mutate: saveProfile } = useSaveCallerUserProfile();

  const STEPS = ['Goals', 'Diet', 'Activity', 'Metrics'];

  const toggleItem = (field: 'goals' | 'dietaryRestrictions' | 'allergies', id: string) => {
    setForm(prev => {
      const arr = prev[field];
      return { ...prev, [field]: arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id] };
    });
  };

  const validateStep = () => {
    const errs: Record<string, string> = {};
    if (step === 0 && form.goals.length === 0) errs.goals = 'Please select at least one goal.';
    if (step === 2 && !form.activityLevel) errs.activityLevel = 'Please select your activity level.';
    if (step === 3) {
      if (!form.age || isNaN(Number(form.age)) || Number(form.age) < 10 || Number(form.age) > 120) errs.age = 'Enter a valid age (10-120).';
      if (!form.weight || isNaN(Number(form.weight)) || Number(form.weight) < 30) errs.weight = 'Enter a valid weight in kg.';
      if (!form.height || isNaN(Number(form.height)) || Number(form.height) < 100) errs.height = 'Enter a valid height in cm.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    if (step < STEPS.length - 1) { setStep(s => s + 1); return; }
    handleSubmit();
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 2500));
    const intake: IntakeData = {
      goals: form.goals,
      dietaryRestrictions: form.dietaryRestrictions,
      allergies: form.allergies,
      activityLevel: form.activityLevel,
      age: Number(form.age),
      weight: Number(form.weight),
      height: Number(form.height),
      gender: form.gender,
    };
    const summary = calculateNutritionSummary(intake);
    setResult(summary);
    setLoading(false);

    if (identity) {
      const profile: UserProfile = {
        name: '',
        emailDisplay: '',
        avatarColor: '#4CAF50',
        dietaryPreferences: JSON.stringify(form.dietaryRestrictions),
        notificationPrefs: { email: true, push: false },
      };
      saveProfile(profile);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-brand flex items-center justify-center mx-auto mb-6 animate-pulse-slow">
            <span className="text-4xl">🧠</span>
          </div>
          <h2 className="font-heading font-bold text-2xl mb-3">Analyzing Your Profile...</h2>
          <p className="text-muted-foreground mb-6">Our AI is crafting your personalized nutrition plan</p>
          <div className="flex justify-center gap-2 flex-wrap">
            {['Calculating TDEE', 'Optimizing macros', 'Generating recommendations'].map((t, i) => (
              <span key={i} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.3}s` }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="min-h-screen bg-gradient-hero py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-heading font-black text-3xl mb-2">Your Personalized Nutrition Plan</h1>
            <p className="text-muted-foreground">Based on your profile, here's what we recommend</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-neu p-6 text-center">
              <Flame className="w-8 h-8 text-brand-orange mx-auto mb-2" />
              <p className="font-heading font-black text-4xl text-foreground">{result.dailyCalories}</p>
              <p className="text-muted-foreground text-sm">Daily Calories (kcal)</p>
            </div>
            <div className="bg-white rounded-2xl shadow-neu p-6 text-center">
              <Zap className="w-8 h-8 text-brand-blue mx-auto mb-2" />
              <p className="font-heading font-black text-4xl text-foreground">{result.hydration}L</p>
              <p className="text-muted-foreground text-sm">Daily Water Intake</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-neu p-6 mb-6">
            <h3 className="font-heading font-bold text-lg mb-4">Macro Breakdown</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Protein', value: result.protein, pct: result.proteinPct, color: 'bg-brand-blue', textColor: 'text-brand-blue' },
                { label: 'Carbs', value: result.carbs, pct: result.carbsPct, color: 'bg-brand-orange', textColor: 'text-brand-orange' },
                { label: 'Fat', value: result.fat, pct: result.fatPct, color: 'bg-brand-green', textColor: 'text-brand-green' },
              ].map(m => (
                <div key={m.label} className="text-center">
                  <div className={`font-heading font-black text-2xl ${m.textColor}`}>{m.value}g</div>
                  <div className="text-xs text-muted-foreground mb-2">{m.label} ({m.pct}%)</div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full ${m.color} rounded-full`} style={{ width: `${m.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-neu p-6 mb-6">
            <h3 className="font-heading font-bold text-lg mb-4">Personalized Recommendations</h3>
            <ul className="space-y-3">
              {result.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-neu p-6 mb-8">
            <h3 className="font-heading font-bold text-lg mb-4">Recommended Meal Timing</h3>
            <ul className="space-y-3">
              {result.mealTimings.map((timing, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-lg">{['🌅', '☀️', '🌤️', '🌙'][i]}</span>
                  <span className="text-sm text-muted-foreground">{timing}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {identity ? (
              <Button onClick={() => navigate({ to: '/dashboard' })} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 shadow-brand-green gap-2 font-heading font-semibold">
                Go to Dashboard <ArrowRight className="w-5 h-5" />
              </Button>
            ) : (
              <Button onClick={() => navigate({ to: '/pricing' })} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 shadow-brand-green gap-2 font-heading font-semibold">
                Get Full Access <ArrowRight className="w-5 h-5" />
              </Button>
            )}
            <Button variant="outline" onClick={() => { setResult(null); setStep(0); setForm(INITIAL_FORM); }} className="flex-1">
              Start Over
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h1 className="font-heading font-black text-3xl mb-2">AI Nutrition Consultation</h1>
          <p className="text-muted-foreground">Answer a few questions to get your personalized plan</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {STEPS.map((s, i) => (
              <span key={i} className={`text-xs font-medium ${i <= step ? 'text-primary' : 'text-muted-foreground'}`}>{s}</span>
            ))}
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-brand rounded-full transition-all duration-500"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1 text-right">Step {step + 1} of {STEPS.length}</p>
        </div>

        <div className="bg-white rounded-3xl shadow-neu p-8">
          {/* Step 0: Goals */}
          {step === 0 && (
            <div>
              <h2 className="font-heading font-bold text-2xl mb-2">What are your goals?</h2>
              <p className="text-muted-foreground mb-6">Select all that apply</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {GOALS.map(g => (
                  <button
                    key={g.id}
                    onClick={() => toggleItem('goals', g.id)}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      form.goals.includes(g.id)
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="text-2xl mb-1">{g.icon}</div>
                    <div className="text-sm font-medium">{g.label}</div>
                  </button>
                ))}
              </div>
              {errors.goals && <p className="text-xs text-destructive mt-3">{errors.goals}</p>}
            </div>
          )}

          {/* Step 1: Dietary */}
          {step === 1 && (
            <div>
              <h2 className="font-heading font-bold text-2xl mb-2">Dietary Preferences</h2>
              <p className="text-muted-foreground mb-6">Select your dietary style</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {DIETARY.map(d => (
                  <button
                    key={d.id}
                    onClick={() => toggleItem('dietaryRestrictions', d.id)}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      form.dietaryRestrictions.includes(d.id)
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="text-2xl mb-1">{d.icon}</div>
                    <div className="text-sm font-medium">{d.label}</div>
                  </button>
                ))}
              </div>
              <h3 className="font-heading font-semibold mb-3">Allergies</h3>
              <div className="flex flex-wrap gap-2">
                {ALLERGIES.map(a => (
                  <button
                    key={a}
                    onClick={() => toggleItem('allergies', a)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                      form.allergies.includes(a)
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Activity */}
          {step === 2 && (
            <div>
              <h2 className="font-heading font-bold text-2xl mb-2">Activity Level</h2>
              <p className="text-muted-foreground mb-6">How active are you on a typical week?</p>
              <div className="space-y-3">
                {ACTIVITY_LEVELS.map(a => (
                  <button
                    key={a.id}
                    onClick={() => setForm(p => ({ ...p, activityLevel: a.id }))}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      form.activityLevel === a.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className={`font-medium ${form.activityLevel === a.id ? 'text-primary' : 'text-foreground'}`}>{a.label}</div>
                    <div className="text-sm text-muted-foreground">{a.desc}</div>
                  </button>
                ))}
              </div>
              {errors.activityLevel && <p className="text-xs text-destructive mt-3">{errors.activityLevel}</p>}
            </div>
          )}

          {/* Step 3: Metrics */}
          {step === 3 && (
            <div>
              <h2 className="font-heading font-bold text-2xl mb-2">Your Metrics</h2>
              <p className="text-muted-foreground mb-6">Used to calculate your personalized caloric needs</p>
              <div className="space-y-4">
                <div>
                  <Label className="mb-1.5 block">Gender</Label>
                  <div className="flex gap-3">
                    {['male', 'female'].map(g => (
                      <button
                        key={g}
                        onClick={() => setForm(p => ({ ...p, gender: g }))}
                        className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium capitalize transition-all ${
                          form.gender === g ? 'border-primary bg-primary/5 text-primary' : 'border-border'
                        }`}
                      >
                        {g === 'male' ? '♂ Male' : '♀ Female'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="age" className="mb-1.5 block">Age</Label>
                    <Input id="age" type="number" placeholder="25" value={form.age} onChange={e => setForm(p => ({ ...p, age: e.target.value }))} />
                    {errors.age && <p className="text-xs text-destructive mt-1">{errors.age}</p>}
                  </div>
                  <div>
                    <Label htmlFor="weight" className="mb-1.5 block">Weight (kg)</Label>
                    <Input id="weight" type="number" placeholder="70" value={form.weight} onChange={e => setForm(p => ({ ...p, weight: e.target.value }))} />
                    {errors.weight && <p className="text-xs text-destructive mt-1">{errors.weight}</p>}
                  </div>
                  <div>
                    <Label htmlFor="height" className="mb-1.5 block">Height (cm)</Label>
                    <Input id="height" type="number" placeholder="175" value={form.height} onChange={e => setForm(p => ({ ...p, height: e.target.value }))} />
                    {errors.height && <p className="text-xs text-destructive mt-1">{errors.height}</p>}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep(s => s - 1)} className="gap-2">
                <ArrowLeft className="w-4 h-4" /> Back
              </Button>
            )}
            <Button onClick={handleNext} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 shadow-brand-green gap-2 font-heading font-semibold">
              {step === STEPS.length - 1 ? 'Generate My Plan' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
