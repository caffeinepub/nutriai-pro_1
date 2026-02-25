import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface CalorieRingChartProps {
  consumed: number;
  target: number;
}

export default function CalorieRingChart({ consumed, target }: CalorieRingChartProps) {
  const remaining = Math.max(0, target - consumed);
  const pct = Math.round(Math.min((consumed / target) * 100, 100));

  const data = [
    { name: 'Consumed', value: consumed },
    { name: 'Remaining', value: remaining },
  ];

  return (
    <div className="relative w-40 h-40 mx-auto">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={52}
            outerRadius={68}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            strokeWidth={0}
          >
            <Cell fill="#4CAF50" />
            <Cell fill="#E8F5E9" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="font-heading font-bold text-2xl text-foreground leading-none">{consumed}</span>
        <span className="text-xs text-muted-foreground">/ {target} kcal</span>
        <span className="text-xs font-semibold text-primary">{pct}%</span>
      </div>
    </div>
  );
}
