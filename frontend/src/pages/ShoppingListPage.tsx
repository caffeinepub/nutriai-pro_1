import { useState, useMemo } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import {
  useGetShoppingList,
  useAddShoppingListItem,
  useUpdateShoppingListItem,
  useRemoveShoppingListItem,
} from '../hooks/useQueries';
import ShoppingListCategory from '../components/ShoppingListCategory';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, RefreshCw, Trash2, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import { generateWeeklyMealPlan } from '../utils/mealGenerator';
import { generateShoppingListFromMeals } from '../utils/shoppingListGenerator';
import type { ShoppingListItem } from '../backend';

const CATEGORIES = ['Produce', 'Protein', 'Dairy', 'Grains', 'Pantry'];

export default function ShoppingListPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: items = [], isLoading } = useGetShoppingList();
  const { mutate: addItem, isPending: isAdding } = useAddShoppingListItem();
  const { mutate: updateItem, isPending: isUpdating } = useUpdateShoppingListItem();
  const { mutate: removeItem, isPending: isRemoving } = useRemoveShoppingListItem();

  const [newItemName, setNewItemName] = useState('');
  const [newItemQty, setNewItemQty] = useState('1');
  const [newItemCategory, setNewItemCategory] = useState('Produce');
  const [isRegenerating, setIsRegenerating] = useState(false);

  // Group items by category — must be called unconditionally before any early return
  const grouped = useMemo(() => {
    const map: Record<string, Array<{ item: ShoppingListItem; index: number }>> = {};
    CATEGORIES.forEach(c => { map[c] = []; });
    items.forEach((item, index) => {
      const cat = CATEGORIES.includes(item.category) ? item.category : 'Pantry';
      map[cat].push({ item, index });
    });
    return map;
  }, [items]);

  if (!identity) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="font-heading font-bold text-2xl mb-3">Login Required</h2>
          <p className="text-muted-foreground mb-6">Please log in to view your shopping list.</p>
          <Button onClick={() => navigate({ to: '/' })} className="bg-primary text-primary-foreground">Go to Homepage</Button>
        </div>
      </div>
    );
  }

  const purchasedCount = items.filter(i => i.purchased).length;

  const handleToggle = (index: number, item: ShoppingListItem) => {
    updateItem({ index: BigInt(index), item: { ...item, purchased: !item.purchased } }, {
      onError: () => toast.error('Failed to update item.'),
    });
  };

  const handleRemove = (index: number) => {
    removeItem(BigInt(index), {
      onError: () => toast.error('Failed to remove item.'),
    });
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const item: ShoppingListItem = {
      name: newItemName.trim(),
      quantity: newItemQty || '1',
      category: newItemCategory,
      purchased: false,
    };
    addItem(item, {
      onSuccess: () => {
        setNewItemName('');
        setNewItemQty('1');
        toast.success('Item added!');
      },
      onError: () => toast.error('Failed to add item.'),
    });
  };

  const handleClearAll = () => {
    items.forEach((item, index) => {
      if (item.purchased) {
        updateItem({ index: BigInt(index), item: { ...item, purchased: false } });
      }
    });
    toast.success('All items unchecked.');
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    const plan = generateWeeklyMealPlan();
    const allMeals = Object.values(plan).flatMap(day => Object.values(day));
    const newItems = generateShoppingListFromMeals(allMeals);

    for (let i = items.length - 1; i >= 0; i--) {
      await new Promise<void>(resolve => {
        removeItem(BigInt(i), { onSuccess: () => resolve(), onError: () => resolve() });
      });
    }

    for (const item of newItems) {
      await new Promise<void>(resolve => {
        addItem(item, { onSuccess: () => resolve(), onError: () => resolve() });
      });
    }

    setIsRegenerating(false);
    toast.success('Shopping list regenerated from your meal plan!');
  };

  return (
    <div className="min-h-screen bg-background-alt">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="font-heading font-black text-3xl mb-1 flex items-center gap-3">
              <ShoppingCart className="w-8 h-8 text-primary" /> Shopping List
            </h1>
            <p className="text-muted-foreground">
              {items.length} items · {purchasedCount} checked off
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant="outline"
              onClick={handleClearAll}
              disabled={purchasedCount === 0}
              className="gap-2 text-sm"
            >
              <Trash2 className="w-4 h-4" /> Clear Checked
            </Button>
            <Button
              onClick={handleRegenerate}
              disabled={isRegenerating}
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-sm"
            >
              {isRegenerating ? (
                <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              Regenerate from Plan
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        {items.length > 0 && (
          <div className="bg-white rounded-2xl shadow-neu p-4 mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium text-foreground">Shopping Progress</span>
              <span className="text-muted-foreground">{purchasedCount} / {items.length}</span>
            </div>
            <div className="h-2.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-brand rounded-full transition-all duration-500"
                style={{ width: `${items.length > 0 ? (purchasedCount / items.length) * 100 : 0}%` }}
              />
            </div>
          </div>
        )}

        {/* Add Item Form */}
        <div className="bg-white rounded-2xl shadow-neu p-5 mb-6">
          <h3 className="font-heading font-semibold mb-3 text-sm">Add Custom Item</h3>
          <form onSubmit={handleAddItem} className="flex gap-2 flex-wrap">
            <Input
              placeholder="Item name..."
              value={newItemName}
              onChange={e => setNewItemName(e.target.value)}
              className="flex-1 min-w-[140px]"
            />
            <Input
              placeholder="Qty"
              value={newItemQty}
              onChange={e => setNewItemQty(e.target.value)}
              className="w-20"
            />
            <Select value={newItemCategory} onValueChange={setNewItemCategory}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button type="submit" disabled={isAdding || !newItemName.trim()} className="bg-primary text-primary-foreground gap-1">
              {isAdding ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : <Plus className="w-4 h-4" />}
              Add
            </Button>
          </form>
        </div>

        {/* List */}
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading your shopping list...</div>
        ) : items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">🛒</p>
            <h3 className="font-heading font-bold text-xl mb-2">Your list is empty</h3>
            <p className="text-muted-foreground mb-4">Generate a list from your meal plan or add items manually.</p>
            <Button onClick={handleRegenerate} className="bg-primary text-primary-foreground gap-2">
              <RefreshCw className="w-4 h-4" /> Generate from Meal Plan
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {CATEGORIES.map(cat => {
              const catItems = grouped[cat];
              if (catItems.length === 0) return null;
              return (
                <ShoppingListCategory
                  key={cat}
                  category={cat}
                  items={catItems}
                  onToggle={handleToggle}
                  onRemove={handleRemove}
                  isUpdating={isUpdating || isRemoving}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
