import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Flame, RefreshCw } from 'lucide-react';
import type { MockMeal } from '../utils/mealGenerator';

interface MealDetailModalProps {
  meal: MockMeal | null;
  onClose: () => void;
  onRegenerate: () => void;
  isRegenerating?: boolean;
}

export default function MealDetailModal({ meal, onClose, onRegenerate, isRegenerating }: MealDetailModalProps) {
  if (!meal) return null;

  return (
    <Dialog open={!!meal} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">{meal.name}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary" className="capitalize">{meal.mealType}</Badge>
            <Badge className="bg-primary/10 text-primary border-0">
              <Flame className="w-3 h-3 mr-1" />{meal.calories} kcal
            </Badge>
            <Badge variant="outline">
              <Clock className="w-3 h-3 mr-1" />{meal.prepTime}
            </Badge>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Protein', value: meal.protein, color: 'text-brand-blue' },
              { label: 'Carbs', value: meal.carbs, color: 'text-brand-orange' },
              { label: 'Fat', value: meal.fat, color: 'text-brand-green' },
            ].map(m => (
              <div key={m.label} className="bg-muted rounded-xl p-3 text-center">
                <p className={`font-heading font-bold text-lg ${m.color}`}>{m.value}g</p>
                <p className="text-xs text-muted-foreground">{m.label}</p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-2">Ingredients</h4>
            <ul className="space-y-1">
              {meal.ingredients.map((ing, i) => (
                <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              onClick={onRegenerate}
              disabled={isRegenerating}
              variant="outline"
              className="flex-1 gap-2"
            >
              {isRegenerating ? (
                <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              Regenerate
            </Button>
            <Button onClick={onClose} className="flex-1 bg-primary text-primary-foreground">
              Done
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
