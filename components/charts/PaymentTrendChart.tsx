'use client';

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { monthlyPayments } from '@/data/mockReports';

function formatMillions(v: number) {
  return `₦${(v / 1000000).toFixed(1)}M`;
}

export function PaymentTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={monthlyPayments} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#15803d" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#15803d" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorOverdue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
        <YAxis tickFormatter={formatMillions} tick={{ fontSize: 11, fill: '#6b7280' }} />
        <Tooltip formatter={(v) => formatMillions(Number(v))} />
        <Legend />
        <Area type="monotone" dataKey="received" name="Received" stroke="#15803d" fill="url(#colorReceived)" strokeWidth={2} />
        <Area type="monotone" dataKey="pending" name="Pending" stroke="#f59e0b" fill="url(#colorPending)" strokeWidth={2} />
        <Area type="monotone" dataKey="overdue" name="Overdue" stroke="#ef4444" fill="url(#colorOverdue)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
