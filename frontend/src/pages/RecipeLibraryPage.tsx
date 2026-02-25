import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import RecipeCard from '../components/RecipeCard';
import { MOCK_RECIPES, type Recipe } from '../data/mockRecipes';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { toast } from 'sonner';

const DIETARY_FILTERS = ['vegan', 'vegetarian', 'keto', 'paleo', 'gluten-free', 'dairy-free'];
const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];

export default function RecipeLibraryPage() {
  const { identity } = useInternetIdentity();
  const [search, setSearch] = useState('');
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [selectedMealType, setSelectedMealType] = useState<string[]>([]);
  const [maxPrepTime, setMaxPrepTime] = useState(60);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return MOCK_RECIPES.filter(r => {
      if (search && !r.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (selectedDietary.length > 0 && !selectedDietary.every(d => r.dietaryType.includes(d))) return false;
      if (selectedMealType.length > 0 && !selectedMealType.includes(r.mealType)) return false;
      if (r.prepTime > maxPrepTime) return false;
      return true;
    });
  }, [search, selectedDietary, selectedMealType, maxPrepTime]);

  const toggleFilter = (arr: string[], setArr: (v: string[]) => void, val: string) => {
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);
  };

  const handleAddToMealPlan = async (recipe: Recipe) => {
    if (!identity) { toast.error('Please log in to add recipes to your meal plan.'); return; }
    setLoadingId(recipe.id);
    await new Promise(r => setTimeout(r, 600));
    setAddedIds(prev => new Set([...prev, recipe.id]));
    setLoadingId(null);
    toast.success(`${recipe.name} added to your meal plan!`);
  };

  const activeFilterCount = selectedDietary.length + selectedMealType.length + (maxPrepTime < 60 ? 1 : 0);

  return (
    <div className="min-h-screen bg-background-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-heading font-black text-3xl mb-1">Recipe Library</h1>
          <p className="text-muted-foreground">Discover {MOCK_RECIPES.length}+ healthy, delicious recipes</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search recipes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 bg-white shadow-neu-sm"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className={`gap-2 bg-white shadow-neu-sm ${activeFilterCount > 0 ? 'border-primary text-primary' : ''}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeFilterCount > 0 && (
              <Badge className="bg-primary text-primary-foreground text-xs px-1.5 py-0 h-5">{activeFilterCount}</Badge>
            )}
          </Button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl shadow-neu p-6 mb-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-heading font-semibold text-sm mb-3">Dietary Type</h4>
                <div className="flex flex-wrap gap-2">
                  {DIETARY_FILTERS.map(d => (
                    <button
                      key={d}
                      onClick={() => toggleFilter(selectedDietary, setSelectedDietary, d)}
                      className={`px-3 py-1.5 rounded-full text-xs border transition-all capitalize ${
                        selectedDietary.includes(d) ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/50'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-heading font-semibold text-sm mb-3">Meal Type</h4>
                <div className="flex flex-wrap gap-2">
                  {MEAL_TYPES.map(m => (
                    <button
                      key={m}
                      onClick={() => toggleFilter(selectedMealType, setSelectedMealType, m)}
                      className={`px-3 py-1.5 rounded-full text-xs border transition-all capitalize ${
                        selectedMealType.includes(m) ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/50'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-heading font-semibold text-sm mb-3">Max Prep Time: {maxPrepTime} min</h4>
                <input
                  type="range"
                  min={5}
                  max={60}
                  step={5}
                  value={maxPrepTime}
                  onChange={e => setMaxPrepTime(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>5 min</span><span>60 min</span>
                </div>
              </div>
            </div>
            {activeFilterCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="mt-4 text-muted-foreground gap-1"
                onClick={() => { setSelectedDietary([]); setSelectedMealType([]); setMaxPrepTime(60); }}
              >
                <X className="w-3 h-3" /> Clear all filters
              </Button>
            )}
          </div>
        )}

        {/* Results */}
        <p className="text-sm text-muted-foreground mb-4">{filtered.length} recipe{filtered.length !== 1 ? 's' : ''} found</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🔍</p>
            <h3 className="font-heading font-bold text-xl mb-2">No recipes found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filters.</p>
            <Button variant="outline" onClick={() => { setSearch(''); setSelectedDietary([]); setSelectedMealType([]); setMaxPrepTime(60); }}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(recipe => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onAddToMealPlan={handleAddToMealPlan}
                isAdded={addedIds.has(recipe.id)}
                isLoading={loadingId === recipe.id}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
