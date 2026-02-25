import type { ProgressEntry } from '../backend';

interface MilestoneBadgesProps {
  entries: ProgressEntry[];
}

interface Milestone {
  id: string;
  icon: string;
  title: string;
  description: string;
  achieved: boolean;
  date?: string;
}

export default function MilestoneBadges({ entries }: MilestoneBadgesProps) {
  const sorted = [...entries].sort((a, b) => Number(a.date - b.date));
  const count = sorted.length;

  const firstWeight = count > 0 ? sorted[0].weight : null;
  const latestWeight = count > 0 ? sorted[count - 1].weight : null;
  const weightLost = firstWeight && latestWeight ? firstWeight - latestWeight : 0;

  // Streak calculation
  let streak = 0;
  if (count > 0) {
    streak = 1;
    for (let i = count - 1; i > 0; i--) {
      const diff = Number(sorted[i].date - sorted[i - 1].date) / 1_000_000 / 86400000;
      if (diff <= 1.5) streak++;
      else break;
    }
  }

  const milestones: Milestone[] = [
    {
      id: 'first_log',
      icon: '🌱',
      title: 'First Step',
      description: 'Logged your first entry',
      achieved: count >= 1,
    },
    {
      id: 'week_streak',
      icon: '🔥',
      title: '7-Day Streak',
      description: '7 consecutive days logged',
      achieved: streak >= 7,
    },
    {
      id: 'month_streak',
      icon: '🏆',
      title: '30 Days Strong',
      description: '30 entries logged',
      achieved: count >= 30,
    },
    {
      id: 'five_lbs',
      icon: '⚖️',
      title: 'First 5 lbs Lost',
      description: 'Lost your first 5 pounds',
      achieved: weightLost >= 5,
    },
    {
      id: 'ten_lbs',
      icon: '💪',
      title: '10 lbs Down',
      description: 'Lost 10 pounds total',
      achieved: weightLost >= 10,
    },
    {
      id: 'consistent',
      icon: '📅',
      title: 'Consistent',
      description: '14 entries logged',
      achieved: count >= 14,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {milestones.map(m => (
        <div
          key={m.id}
          className={`rounded-2xl p-4 text-center transition-all ${
            m.achieved
              ? 'bg-white shadow-neu'
              : 'bg-muted/50 opacity-50'
          }`}
        >
          <div className="text-3xl mb-2">{m.icon}</div>
          <p className={`font-heading font-semibold text-sm ${m.achieved ? 'text-foreground' : 'text-muted-foreground'}`}>
            {m.title}
          </p>
          <p className="text-xs text-muted-foreground mt-1">{m.description}</p>
          {m.achieved && (
            <span className="inline-block mt-2 text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
              Achieved ✓
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
