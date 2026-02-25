import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import type { ShoppingListItem } from '../backend';

interface ShoppingListCategoryProps {
  category: string;
  items: Array<{ item: ShoppingListItem; index: number }>;
  onToggle: (index: number, item: ShoppingListItem) => void;
  onRemove: (index: number) => void;
  isUpdating?: boolean;
}

const CATEGORY_ICONS: Record<string, string> = {
  Produce: '🥦',
  Protein: '🥩',
  Dairy: '🥛',
  Grains: '🌾',
  Pantry: '🫙',
};

export default function ShoppingListCategory({ category, items, onToggle, onRemove, isUpdating }: ShoppingListCategoryProps) {
  return (
    <div className="bg-white rounded-2xl shadow-neu-sm overflow-hidden">
      <div className="px-5 py-3 bg-muted/50 border-b border-border flex items-center gap-2">
        <span className="text-lg">{CATEGORY_ICONS[category] || '📦'}</span>
        <h3 className="font-heading font-semibold text-sm text-foreground">{category}</h3>
        <span className="ml-auto text-xs text-muted-foreground">{items.length} items</span>
      </div>
      <ul className="divide-y divide-border">
        {items.map(({ item, index }) => (
          <li key={index} className={`flex items-center gap-3 px-5 py-3 transition-colors ${item.purchased ? 'bg-muted/30' : ''}`}>
            <Checkbox
              checked={item.purchased}
              onCheckedChange={() => onToggle(index, item)}
              disabled={isUpdating}
              className="shrink-0"
            />
            <div className="flex-1 min-w-0">
              <span className={`text-sm ${item.purchased ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                {item.name}
              </span>
              <span className="text-xs text-muted-foreground ml-2">{item.quantity}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="w-7 h-7 text-muted-foreground hover:text-destructive shrink-0"
              onClick={() => onRemove(index)}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
