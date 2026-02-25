import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { useGetProgressEntries, useAddProgressEntry } from '../hooks/useQueries';
import ProgressCharts from '../components/ProgressCharts';
import MilestoneBadges from '../components/MilestoneBadges';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, Plus, TrendingUp, Flame, Trophy } from 'lucide-react';
import { toast } from 'sonner';
import type { ProgressEntry } from '../backend';

interface LogForm {
  weight: string;
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
  notes: string;
}

const EMPTY_FORM: LogForm = { weight: '', calories: '', protein: '', carbs: '', fat: '', notes: '' };

function calcStreak(entries: ProgressEntry[]): number {
  if (entries.length === 0) return 0;
  const sorted = [...entries].sort((a, b) => Number(a.date - b.date));
  let streak = 1;
  for (let i = sorted.length - 1; i > 0; i--) {
    const diffDays = Number(sorted[i].date - sorted[i - 1].date) / 1_000_000 / 86_400_000;
    if (diffDays <= 1.5) streak++;
    else break;
  }
  return streak;
}

export default function ProgressTrackingPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: entries = [], isLoading } = useGetProgressEntries();
  const { mutate: addEntry, isPending } = useAddProgressEntry();
  const [form, setForm] = useState<LogForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<LogForm>>({});
  const [showForm, setShowForm] = useState(false);

  if (!identity) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="font-heading font-bold text-2xl mb-3">Login Required</h2>
          <p className="text-muted-foreground mb-6">Please log in to track your progress.</p>
          <Button onClick={() => navigate({ to: '/' })} className="bg-primary text-primary-foreground">Go to Homepage</Button>
        </div>
      </div>
    );
  }

  const streak = calcStreak(entries);
  const sorted = [...entries].sort((a, b) => Number(a.date - b.date));
  const firstWeight = sorted.length > 0 ? sorted[0].weight : null;
  const latestWeight = sorted.length > 0 ? sorted[sorted.length - 1].weight : null;
  const weightChange = firstWeight && latestWeight ? (latestWeight - firstWeight).toFixed(1) : null;

  const validate = () => {
    const errs: Partial<LogForm> = {};
    if (!form.weight || isNaN(Number(form.weight)) || Number(form.weight) <= 0) errs.weight = 'Enter a valid weight.';
    if (!form.calories || isNaN(Number(form.calories)) || Number(form.calories) <= 0) errs.calories = 'Enter valid calories.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const entry: ProgressEntry = {
      date: BigInt(Date.now()) * BigInt(1_000_000),
      weight: Number(form.weight),
      calories: BigInt(Math.round(Number(form.calories))),
      protein: BigInt(Math.round(Number(form.protein) || 0)),
      carbs: BigInt(Math.round(Number(form.carbs) || 0)),
      fat: BigInt(Math.round(Number(form.fat) || 0)),
      notes: form.notes,
    };
    addEntry(entry, {
      onSuccess: () => {
        toast.success('Progress logged successfully!');
        setForm(EMPTY_FORM);
        setShowForm(false);
      },
      onError: () => toast.error('Failed to save entry. Please try again.'),
    });
  };

  const field = (key: keyof LogForm, label: string, placeholder: string, type = 'number') => (
    <div className="space-y-1.5">
      <Label htmlFor={key}>{label}</Label>
      <Input
        id={key}
        type={type}
        placeholder={placeholder}
        value={form[key]}
        onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
      />
      {errors[key] && <p className="text-xs text-destructive">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-background-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="font-heading font-black text-3xl mb-1">Progress Tracking</h1>
            <p className="text-muted-foreground">Monitor your health journey over time</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-brand-green gap-2"
          >
            <Plus className="w-4 h-4" /> Log Today's Progress
          </Button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: '📅', label: 'Total Entries', value: entries.length.toString() },
            { icon: '🔥', label: 'Current Streak', value: `${streak} days` },
            { icon: '⚖️', label: 'Current Weight', value: latestWeight ? `${latestWeight} lbs` : '—' },
            { icon: '📉', label: 'Weight Change', value: weightChange ? `${Number(weightChange) > 0 ? '+' : ''}${weightChange} lbs` : '—' },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-neu p-5">
              <div className="text-2xl mb-2">{s.icon}</div>
              <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
              <p className={`font-heading font-bold text-xl ${s.label === 'Weight Change' && weightChange && Number(weightChange) < 0 ? 'text-primary' : 'text-foreground'}`}>
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Log Form */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-neu p-6 mb-8 animate-fade-in">
            <h2 className="font-heading font-bold text-xl mb-5 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" /> Log Today's Progress
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
                {field('weight', 'Weight (lbs)', '165')}
                {field('calories', 'Calories (kcal)', '1800')}
                {field('protein', 'Protein (g)', '120')}
                {field('carbs', 'Carbs (g)', '200')}
                {field('fat', 'Fat (g)', '60')}
              </div>
              <div className="space-y-1.5 mb-5">
                <Label htmlFor="notes">Notes (optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="How are you feeling today? Any observations..."
                  value={form.notes}
                  onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
                  rows={2}
                />
              </div>
              <div className="flex gap-3">
                <Button type="submit" disabled={isPending} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  {isPending ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : <Plus className="w-4 h-4" />}
                  Save Entry
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              </div>
            </form>
          </div>
        )}

        {/* Charts */}
        <div className="bg-white rounded-2xl shadow-neu p-6 mb-8">
          <h2 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
            <Flame className="w-5 h-5 text-brand-orange" /> Progress Charts
          </h2>
          {isLoading ? (
            <div className="h-48 flex items-center justify-center text-muted-foreground">Loading charts...</div>
          ) : (
            <ProgressCharts entries={entries} />
          )}
        </div>

        {/* Milestones */}
        <div className="bg-white rounded-2xl shadow-neu p-6 mb-8">
          <h2 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-brand-orange" /> Milestones
          </h2>
          <MilestoneBadges entries={entries} />
        </div>

        {/* History Table */}
        <div className="bg-white rounded-2xl shadow-neu p-6">
          <h2 className="font-heading font-bold text-xl mb-5">Entry History</h2>
          {entries.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground">
              <p className="text-4xl mb-3">📋</p>
              <p className="font-heading font-semibold">No entries yet</p>
              <p className="text-sm">Log your first progress entry to get started!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Weight</TableHead>
                    <TableHead>Calories</TableHead>
                    <TableHead>Protein</TableHead>
                    <TableHead>Carbs</TableHead>
                    <TableHead>Fat</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...entries].reverse().map((entry, i) => (
                    <TableRow key={i}>
                      <TableCell className="text-sm font-medium">
                        {new Date(Number(entry.date) / 1_000_000).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-sm">{entry.weight} lbs</TableCell>
                      <TableCell className="text-sm">{Number(entry.calories)} kcal</TableCell>
                      <TableCell className="text-sm">{Number(entry.protein)}g</TableCell>
                      <TableCell className="text-sm">{Number(entry.carbs)}g</TableCell>
                      <TableCell className="text-sm">{Number(entry.fat)}g</TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[150px] truncate">{entry.notes || '—'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
