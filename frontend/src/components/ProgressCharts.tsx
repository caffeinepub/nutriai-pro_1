import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { ProgressEntry } from '../backend';

interface ProgressChartsProps {
  entries: ProgressEntry[];
}

function formatDate(ts: bigint): string {
  const d = new Date(Number(ts) / 1_000_000);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export default function ProgressCharts({ entries }: ProgressChartsProps) {
  const sorted = [...entries].sort((a, b) => Number(a.date - b.date));

  const weightData = sorted.map(e => ({
    date: formatDate(e.date),
    weight: e.weight,
  }));

  const calorieData = sorted.map(e => ({
    date: formatDate(e.date),
    calories: Number(e.calories),
  }));

  if (entries.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="text-4xl mb-3">📊</p>
        <p className="font-heading font-semibold">No data yet</p>
        <p className="text-sm">Log your first entry below to see your progress charts.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-heading font-semibold text-foreground mb-4">Weight Over Time (lbs)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={weightData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} domain={['auto', 'auto']} />
            <Tooltip />
            <Line type="monotone" dataKey="weight" stroke="#4CAF50" strokeWidth={2.5} dot={{ fill: '#4CAF50', r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div>
        <h3 className="font-heading font-semibold text-foreground mb-4">Daily Calories</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={calorieData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="calories" stroke="#2196F3" strokeWidth={2.5} dot={{ fill: '#2196F3', r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
