interface MacroBarChartProps {
  protein: number;
  carbs: number;
  fat: number;
  proteinTarget?: number;
  carbsTarget?: number;
  fatTarget?: number;
}

export default function MacroBarChart({ protein, carbs, fat, proteinTarget = 150, carbsTarget = 200, fatTarget = 65 }: MacroBarChartProps) {
  const macros = [
    { label: 'Protein', value: protein, target: proteinTarget, color: 'bg-brand-blue', unit: 'g' },
    { label: 'Carbs', value: carbs, target: carbsTarget, color: 'bg-brand-orange', unit: 'g' },
    { label: 'Fat', value: fat, target: fatTarget, color: 'bg-brand-green', unit: 'g' },
  ];

  return (
    <div className="space-y-4">
      {macros.map(macro => {
        const pct = Math.min((macro.value / macro.target) * 100, 100);
        return (
          <div key={macro.label}>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-sm font-medium text-foreground">{macro.label}</span>
              <span className="text-sm text-muted-foreground">{macro.value}g / {macro.target}g</span>
            </div>
            <div className="h-2.5 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full ${macro.color} rounded-full transition-all duration-1000`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
