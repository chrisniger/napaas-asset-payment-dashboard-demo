'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PaymentTrendChart } from '@/components/charts/PaymentTrendChart';
import { AssetDistributionChart } from '@/components/charts/AssetDistributionChart';
import { OnboardingTrendChart } from '@/components/charts/OnboardingTrendChart';
import { PerformanceChart } from '@/components/charts/PerformanceChart';
import { PaymentStatusChart } from '@/components/charts/PaymentStatusChart';
import { newClientsByMonth, partnerReferrals } from '@/data/mockReports';
import { Download, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState('6months');

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Reports & Analytics</h2>
            <p className="text-sm text-gray-500">Platform-wide analytics and performance data</p>
          </div>
          <div className="flex gap-2">
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm">
              <Calendar size={15} className="text-gray-400" />
              <select value={dateRange} onChange={e => setDateRange(e.target.value)} className="bg-transparent text-gray-700 focus:outline-none text-sm">
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="1year">Last Year</option>
              </select>
            </div>
            <Button variant="secondary" onClick={() => alert('Export report (demo only)')}><Download size={15} /> Export</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <h3 className="font-semibold text-gray-800 mb-4">Monthly Payment Trend</h3>
            <PaymentTrendChart />
          </Card>
          <Card>
            <h3 className="font-semibold text-gray-800 mb-4">Payment Status Breakdown</h3>
            <PaymentStatusChart />
          </Card>
          <Card>
            <h3 className="font-semibold text-gray-800 mb-4">Asset Distribution by Category</h3>
            <AssetDistributionChart />
          </Card>
          <Card>
            <h3 className="font-semibold text-gray-800 mb-4">New Clients by Month</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={newClientsByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} />
                <Tooltip />
                <Bar dataKey="clients" name="New Clients" radius={[4, 4, 0, 0]}>
                  {newClientsByMonth.map((_, i) => (
                    <Cell key={i} fill={`hsl(${140 + i * 5}, 60%, ${45 - i * 2}%)`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>
          <Card>
            <h3 className="font-semibold text-gray-800 mb-4">Client Onboarding Trend</h3>
            <OnboardingTrendChart />
          </Card>
          <Card>
            <h3 className="font-semibold text-gray-800 mb-4">Coordinator Performance Rating</h3>
            <PerformanceChart />
          </Card>
        </div>

        <Card>
          <h3 className="font-semibold text-gray-800 mb-4">Partner Referral Performance</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={partnerReferrals} layout="vertical" margin={{ left: 120, right: 20 }}>
              <XAxis type="number" tick={{ fontSize: 11, fill: '#6b7280' }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#374151' }} width={120} />
              <Tooltip />
              <Bar dataKey="referrals" name="Referrals" radius={[0, 4, 4, 0]}>
                {partnerReferrals.map((_, i) => (
                  <Cell key={i} fill={i === 0 ? '#15803d' : i < 3 ? '#22c55e' : '#86efac'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </AppLayout>
  );
}
