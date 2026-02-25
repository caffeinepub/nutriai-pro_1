import { useMemo } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { CalendarDays, MessageCircle, ShoppingCart, TrendingUp, Flame } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useGetProgressEntries } from '../hooks/useQueries';
import ProfileSetupModal from '../components/ProfileSetupModal';
import CalorieRingChart from '../components/CalorieRingChart';
import MacroBarChart from '../components/MacroBarChart';
import QuickActionCard from '../components/QuickActionCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { generateWeeklyMealPlan } from '../utils/mealGenerator';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: profile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const { data: progressEntries = [] } = useGetProgressEntries();

  // All hooks must be called unconditionally before any early return
  const weeklyPlan = useMemo(() => generateWeeklyMealPlan(), []);

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && profile === null;

  const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
  const todayMeals = weeklyPlan[todayIndex];

  const latestEntry = progressEntries.length > 0 ? progressEntries[progressEntries.length - 1] : null;
  const consumed = latestEntry ? Number(latestEntry.calories) : 1420;
  const target = 2000;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="font-heading font-bold text-2xl mb-3">Login Required</h2>
          <p className="text-muted-foreground mb-6">Please log in to access your personalized dashboard.</p>
          <Button onClick={() => navigate({ to: '/' })} className="bg-primary text-primary-foreground hover:bg-primary/90">
            Go to Homepage
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-alt">
      <ProfileSetupModal open={showProfileSetup} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          {profileLoading ? (
            <Skeleton className="h-8 w-48 mb-2" />
          ) : (
            <h1 className="font-heading font-black text-3xl mb-1">
              Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'},{' '}
              <span className="text-primary">{profile?.name || 'there'}</span>! 👋
            </h1>
          )}
          <p className="text-muted-foreground">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: '🔥', label: 'Calories Today', value: `${consumed} kcal`, sub: `${target - consumed} remaining` },
            { icon: '💧', label: 'Hydration', value: '1.8L', sub: 'of 2.5L goal' },
            { icon: '📅', label: 'Day Streak', value: `${progressEntries.length} days`, sub: 'Keep it up!' },
            { icon: '⚖️', label: 'Current Weight', value: latestEntry ? `${latestEntry.weight} lbs` : '—', sub: 'Last logged' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-neu p-5">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <p className="font-heading font-bold text-lg text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Calorie Ring */}
          <div className="bg-white rounded-2xl shadow-neu p-6">
            <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
              <Flame className="w-5 h-5 text-brand-orange" /> Calories Today
            </h3>
            <CalorieRingChart consumed={consumed} target={target} />
          </div>

          {/* Macro Chart */}
          <div className="bg-white rounded-2xl shadow-neu p-6">
            <h3 className="font-heading font-semibold mb-4">Macro Progress</h3>
            <MacroBarChart
              protein={latestEntry ? Number(latestEntry.protein) : 85}
              carbs={latestEntry ? Number(latestEntry.carbs) : 120}
              fat={latestEntry ? Number(latestEntry.fat) : 42}
            />
          </div>

          {/* Today's Meals */}
          <div className="bg-white rounded-2xl shadow-neu p-6">
            <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-primary" /> Today's Meals
            </h3>
            <div className="space-y-3">
              {todayMeals && [
                { label: 'Breakfast', meal: todayMeals.breakfast, icon: '🌅' },
                { label: 'Lunch', meal: todayMeals.lunch, icon: '☀️' },
                { label: 'Dinner', meal: todayMeals.dinner, icon: '🌙' },
                { label: 'Snack', meal: todayMeals.snack, icon: '🍎' },
              ].map(({ label, meal, icon }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="text-lg">{icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-medium text-foreground truncate">{meal.name}</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">{meal.calories} kcal</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="font-heading font-bold text-xl mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <QuickActionCard icon={CalendarDays} title="Meal Plan" description="View your weekly schedule" onClick={() => navigate({ to: '/meal-plan' })} color="text-primary" />
            <QuickActionCard icon={MessageCircle} title="AI Chat" description="Ask NutriBot anything" onClick={() => navigate({ to: '/chat' })} color="text-secondary" />
            <QuickActionCard icon={TrendingUp} title="Progress" description="Track your journey" onClick={() => navigate({ to: '/progress' })} color="text-accent-foreground" />
            <QuickActionCard icon={ShoppingCart} title="Shopping List" description="Your grocery list" onClick={() => navigate({ to: '/shopping-list' })} color="text-primary" />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-neu p-6">
          <h3 className="font-heading font-semibold mb-4">Recent Activity</h3>
          {progressEntries.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p className="text-3xl mb-2">📋</p>
              <p className="text-sm">No activity yet. Start by logging your first progress entry!</p>
              <Button variant="outline" size="sm" className="mt-3" onClick={() => navigate({ to: '/progress' })}>
                Log Progress
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {[...progressEntries].reverse().slice(0, 5).map((entry, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                  <span className="text-xl">📊</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Progress logged</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(Number(entry.date) / 1_000_000).toLocaleDateString()} · {entry.weight} lbs · {Number(entry.calories)} kcal
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
