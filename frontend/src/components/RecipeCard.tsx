import { Clock, Flame, Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Recipe } from '../data/mockRecipes';

interface RecipeCardProps {
  recipe: Recipe;
  onAddToMealPlan: (recipe: Recipe) => void;
  isAdded?: boolean;
  isLoading?: boolean;
}

export default function RecipeCard({ recipe, onAddToMealPlan, isAdded, isLoading }: RecipeCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-neu hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
      <div className="h-36 bg-gradient-to-br from-muted to-background flex items-center justify-center text-6xl">
        {recipe.emoji}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-heading font-semibold text-sm text-foreground leading-tight">{recipe.name}</h3>
          <Badge variant="outline" className="text-xs capitalize shrink-0">{recipe.mealType}</Badge>
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1"><Flame className="w-3 h-3 text-brand-orange" />{recipe.calories} kcal</span>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-brand-blue" />{recipe.prepTime} min</span>
        </div>

        <div className="flex gap-2 mb-4 flex-wrap">
          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">P: {recipe.protein}g</span>
          <span className="text-xs bg-accent/10 text-accent-foreground px-2 py-0.5 rounded-full">C: {recipe.carbs}g</span>
          <span className="text-xs bg-secondary/10 text-secondary px-2 py-0.5 rounded-full">F: {recipe.fat}g</span>
        </div>

        <Button
          onClick={() => onAddToMealPlan(recipe)}
          disabled={isLoading || isAdded}
          size="sm"
          className={`w-full gap-2 text-xs ${isAdded ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
          variant={isAdded ? 'ghost' : 'default'}
        >
          {isLoading ? (
            <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : isAdded ? (
            <Check className="w-3 h-3" />
          ) : (
            <Plus className="w-3 h-3" />
          )}
          {isAdded ? 'Added!' : 'Add to Meal Plan'}
        </Button>
      </div>
    </div>
  );
}
