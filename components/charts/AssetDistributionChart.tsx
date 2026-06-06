'use client';

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { assetDistribution } from '@/data/mockReports';

const COLORS = ['#15803d', '#22c55e', '#20343a', '#82909b', '#c7ced4', '#86efac', '#dcfce7'];

export function AssetDistributionChart() {
  const total = assetDistribution.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-3">
      <div className="h-[210px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={assetDistribution}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={90}
              dataKey="value"
              nameKey="name"
              paddingAngle={1}
            >
              {assetDistribution.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value, name) => [`${value} assets`, name]} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {assetDistribution.slice(0, 6).map((item, index) => (
          <div key={item.name} className="flex items-center justify-between gap-2 text-xs">
            <span className="flex min-w-0 items-center gap-2 text-slate-600">
              <span className="h-2.5 w-2.5 flex-shrink-0 rounded-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
              <span className="truncate">{item.name}</span>
            </span>
            <span className="font-bold text-slate-900">{((item.value / total) * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
