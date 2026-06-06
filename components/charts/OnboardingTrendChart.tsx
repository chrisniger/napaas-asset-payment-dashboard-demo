'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { onboardingTrend } from '@/data/mockReports';

export function OnboardingTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={onboardingTrend} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
        <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} />
        <Tooltip />
        <Legend />
        <Bar dataKey="new" name="New" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        <Bar dataKey="active" name="Active" fill="#15803d" radius={[4, 4, 0, 0]} />
        <Bar dataKey="completed" name="Completed" fill="#22c55e" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
