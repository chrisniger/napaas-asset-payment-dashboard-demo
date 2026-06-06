'use client';

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { paymentStatusBreakdown } from '@/data/mockReports';

const COLORS: Record<string, string> = {
  Paid: '#15803d',
  'Part Payment': '#f59e0b',
  Pending: '#3b82f6',
  Overdue: '#ef4444',
  Failed: '#7f1d1d',
};

export function PaymentStatusChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={paymentStatusBreakdown}
          cx="50%"
          cy="45%"
          outerRadius={90}
          dataKey="value"
          nameKey="name"
        >
          {paymentStatusBreakdown.map((entry, i) => (
            <Cell key={i} fill={COLORS[entry.name] ?? '#6b7280'} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
