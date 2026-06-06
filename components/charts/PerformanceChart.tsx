'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { coordinatorPerformance } from '@/data/mockReports';

const COLORS = ['#15803d', '#16a34a', '#22c55e', '#4ade80', '#86efac'];

export function PerformanceChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart
        data={coordinatorPerformance}
        layout="vertical"
        margin={{ top: 5, right: 20, left: 80, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 11, fill: '#6b7280' }} domain={[0, 5]} />
        <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#374151' }} width={80} />
        <Tooltip formatter={(v) => [`${v} / 5`, 'Rating']} />
        <Bar dataKey="rating" name="Rating" radius={[0, 4, 4, 0]}>
          {coordinatorPerformance.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
