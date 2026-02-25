import { useState, useMemo } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MealDetailModal from '../components/MealDetailModal';
import { generateWeeklyMealPlan, generateMeal, type MockMeal } from '../utils/mealGenerator';
import { toast } from 'sonner';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'] as const;
const MEAL_ICONS: Record<string, string> = { breakfast: '🌅', lunch: '☀️', dinner: '🌙', snack: '🍎' };

type WeeklyPlan = Record<number, Record<string, MockMeal>>;

export default function MealPlanPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();

  // All hooks must be called unconditionally before any early return
  const [plan, setPlan] = useState<WeeklyPlan>(() => generateWeeklyMealPlan());
  const [selectedMeal, setSelectedMeal] = useState<MockMeal | null>(null);
  const [regeneratingKey, setRegeneratingKey] = useState<string | null>(null);
  const [expandedDay, setExpandedDay] = useState<number | null>(0);

  const totalDayCalories = useMemo(() => (dayIndex: number) =>
    MEAL_TYPES.reduce((sum, t) => sum + (plan[dayIndex]?.[t]?.calories || 0), 0),
    [plan]
  );

  if (!identity) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="font-heading font-bold text-2xl mb-3">Login Required</h2>
          <p className="text-muted-foreground mb-6">Please log in to view your meal plan.</p>
          <Button onClick={() => navigate({ to: '/' })} className="bg-primary text-primary-foreground">Go to Homepage</Button>
        </div>
      </div>
    );
  }

  const handleRegenerate = async (dayIndex: number, mealType: string) => {
    const key = `${dayIndex}-${mealType}`;
    setRegeneratingKey(key);
    await new Promise(r => setTimeout(r, 800));
    const newMeal = generateMeal(mealType as 'breakfast' | 'lunch' | 'dinner' | 'snack');
    setPlan(prev => ({
      ...prev,
      [dayIndex]: { ...prev[dayIndex], [mealType]: newMeal },
    }));
    setRegeneratingKey(null);
    toast.success(`${mealType.charAt(0).toUpperCase() + mealType.slice(1)} regenerated!`);
  };

  return (
    <div className="min-h-screen bg-background-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-heading font-black text-3xl mb-1">Weekly Meal Plan</h1>
          <p className="text-muted-foreground">Your personalized meal schedule for the week</p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-7 gap-3">
            {DAYS.map((day, dayIndex) => (
              <div key={dayIndex} className="bg-white rounded-2xl shadow-neu overflow-hidden">
                <div className="bg-gradient-brand p-3 text-center">
                  <p className="font-heading font-bold text-white text-sm">{day.slice(0, 3)}</p>
                  <p className="text-white/70 text-xs">{totalDayCalories(dayIndex)} kcal</p>
                </div>
                <div className="p-2 space-y-2">
                  {MEAL_TYPES.map(mealType => {
                    const meal = plan[dayIndex]?.[mealType];
                    const key = `${dayIndex}-${mealType}`;
                    const isRegen = regeneratingKey === key;
                    return (
                      <div
                        key={mealType}
                        className="rounded-xl bg-muted/50 p-2 cursor-pointer hover:bg-primary/5 transition-colors group"
                        onClick={() => meal && setSelectedMeal(meal)}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">{MEAL_ICONS[mealType]}</span>
                          <button
                            onClick={e => { e.stopPropagation(); handleRegenerate(dayIndex, mealType); }}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            disabled={isRegen}
                          >
                            <RefreshCw className={`w-3 h-3 text-muted-foreground hover:text-primary ${isRegen ? 'animate-spin' : ''}`} />
                          </button>
                        </div>
                        {isRegen ? (
                          <div className="h-8 bg-muted animate-pulse rounded" />
                        ) : (
                          <>
                            <p className="text-xs font-medium text-foreground leading-tight line-clamp-2">{meal?.name}</p>
                            <p className="text-xs text-muted-foreground mt-1">{meal?.calories} kcal</p>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Accordion */}
        <div className="lg:hidden space-y-3">
          {DAYS.map((day, dayIndex) => (
            <div key={dayIndex} className="bg-white rounded-2xl shadow-neu overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-4"
                onClick={() => setExpandedDay(expandedDay === dayIndex ? null : dayIndex)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center">
                    <span className="font-heading font-bold text-white text-sm">{day.slice(0, 3)}</span>
                  </div>
                  <div className="text-left">
                    <p className="font-heading font-semibold text-foreground">{day}</p>
                    <p className="text-xs text-muted-foreground">{totalDayCalories(dayIndex)} kcal total</p>
                  </div>
                </div>
                {expandedDay === dayIndex ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
              </button>
              {expandedDay === dayIndex && (
                <div className="px-4 pb-4 space-y-3 border-t border-border">
                  {MEAL_TYPES.map(mealType => {
                    const meal = plan[dayIndex]?.[mealType];
                    const key = `${dayIndex}-${mealType}`;
                    const isRegen = regeneratingKey === key;
                    return (
                      <div key={mealType} className="flex items-center gap-3 py-2">
                        <span className="text-xl">{MEAL_ICONS[mealType]}</span>
                        <div className="flex-1 min-w-0" onClick={() => meal && setSelectedMeal(meal)}>
                          <p className="text-xs text-muted-foreground capitalize">{mealType}</p>
                          {isRegen ? (
                            <div className="h-4 bg-muted animate-pulse rounded w-32" />
                          ) : (
                            <p className="text-sm font-medium text-foreground truncate cursor-pointer hover:text-primary">{meal?.name}</p>
                          )}
                          <p className="text-xs text-muted-foreground">{meal?.calories} kcal</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-8 h-8 shrink-0"
                          onClick={() => handleRegenerate(dayIndex, mealType)}
                          disabled={isRegen}
                        >
                          <RefreshCw className={`w-4 h-4 ${isRegen ? 'animate-spin' : ''}`} />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <MealDetailModal
        meal={selectedMeal}
        onClose={() => setSelectedMeal(null)}
        onRegenerate={() => {
          if (selectedMeal) {
            const newMeal = generateMeal(selectedMeal.mealType);
            setSelectedMeal(newMeal);
            toast.success('Meal regenerated!');
          }
        }}
      />
    </div>
  );
}
