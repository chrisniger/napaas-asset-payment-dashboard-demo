'use client';

import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  AlertTriangle, BarChart3, CheckCircle2, ClipboardList, CreditCard,
  FileText, Handshake, Package, TrendingUp, UserCheck, Users
} from 'lucide-react';
import {
  Cell, Pie, PieChart, ResponsiveContainer, Tooltip
} from 'recharts';
import { AppLayout } from '@/components/layout/AppLayout';
import { StatCard } from '@/components/ui/StatCard';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PaymentTrendChart } from '@/components/charts/PaymentTrendChart';
import { AssetDistributionChart } from '@/components/charts/AssetDistributionChart';
import { OnboardingTrendChart } from '@/components/charts/OnboardingTrendChart';
import { PerformanceChart } from '@/components/charts/PerformanceChart';
import { mockClients } from '@/data/mockClients';
import { mockAssets } from '@/data/mockAssets';
import { mockPayments } from '@/data/mockPayments';
import { mockPartners } from '@/data/mockPartners';
import { mockCoordinators } from '@/data/mockCoordinators';
import { mockDocuments } from '@/data/mockDocuments';
import { mockOnboarding } from '@/data/mockOnboarding';
import { formatDate, formatNaira } from '@/lib/utils';
import { Role } from '@/lib/roles';

const roleAccessData = [
  { name: 'Super Administrators', value: 8, color: '#15803d' },
  { name: 'Administrators', value: 24, color: '#55c84d' },
  { name: 'Coordinators', value: 356, color: '#20343a' },
  { name: 'Partners', value: 142, color: '#82909b' },
  { name: 'Viewers', value: 82, color: '#c7ced4' },
];

const featureItems = [
  { label: 'Payment tracking', icon: CreditCard },
  { label: 'Asset tracking', icon: Package },
  { label: 'Coordinator management', icon: UserCheck },
  { label: 'Partner management', icon: Users },
  { label: 'Charts & analytics', icon: BarChart3 },
  { label: 'Document management', icon: FileText },
];

function ClientDashboard() {
  const client = mockClients[0];
  const asset = mockAssets[0];
  const payment = mockPayments[0];
  const paymentPercent = Math.round((payment.amountPaid / payment.totalAmount) * 100);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
        <p className="text-sm font-bold uppercase tracking-wide text-green-700">Client Dashboard</p>
        <h2 className="mt-2 text-2xl font-black text-slate-950">Welcome, {client.name}</h2>
        <p className="mt-1 text-sm text-slate-500">Your NAPAAS asset plan, payment progress, and documents.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="My Asset Plan" value={client.assetPlan} icon={<Package size={22} />} trend="Active plan" trendUp />
        <StatCard title="Total Asset Value" value={formatNaira(asset.value)} icon={<TrendingUp size={22} />} trend="Verified" trendUp />
        <StatCard title="Amount Paid" value={formatNaira(payment.amountPaid)} icon={<CreditCard size={22} />} trend={`${paymentPercent}% complete`} trendUp />
        <StatCard title="Documents" value={mockDocuments.filter(d => d.clientName === client.name).length} icon={<FileText size={22} />} trend="Submitted" trendUp />
      </div>
      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-black text-slate-950">Payment Progress</h3>
          <span className="text-sm font-bold text-green-700">{paymentPercent}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-green-600" style={{ width: `${paymentPercent}%` }} />
        </div>
      </Card>
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return <h3 className="mb-4 text-base font-black text-slate-950">{title}</h3>;
}

function TrackingRow({
  icon,
  label,
  value,
  tone = 'green',
}: {
  icon: ReactNode;
  label: string;
  value: string;
  tone?: 'green' | 'amber' | 'red';
}) {
  const toneClasses = {
    green: 'bg-green-50 text-green-700',
    amber: 'bg-amber-50 text-amber-700',
    red: 'bg-red-50 text-red-700',
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-white px-3 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <div className={`grid h-8 w-8 place-items-center rounded-lg ${toneClasses[tone]}`}>{icon}</div>
        <span className="truncate text-sm font-semibold text-slate-600">{label}</span>
      </div>
      <span className={`text-sm font-black ${tone === 'red' ? 'text-red-600' : tone === 'amber' ? 'text-amber-600' : 'text-green-700'}`}>{value}</span>
    </div>
  );
}

export default function DashboardPage() {
  const [role] = useState<Role | null>(() => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('napaas_role') as Role | null;
  });

  const metrics = useMemo(() => {
    const totalPaid = mockPayments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amountPaid, 0);
    const totalPending = mockPayments.filter(p => p.status === 'Pending').reduce((s, p) => s + p.balance, 0);
    const fullyPaid = mockAssets.filter(a => a.status === 'Fully Paid').length;
    const inProgress = mockAssets.filter(a => a.status === 'In Payment' || a.status === 'Assigned').length;
    const overdue = mockAssets.filter(a => a.status === 'Overdue').length;
    const averageProgress = Math.round(
      mockAssets.reduce((sum, asset) => sum + (asset.amountPaid / asset.value) * 100, 0) / mockAssets.length
    );

    return { totalPaid, totalPending, fullyPaid, inProgress, overdue, averageProgress };
  }, []);

  const recentRecords = mockPayments.slice(0, 5).map((payment) => {
    const client = mockClients.find(c => c.name === payment.clientName);
    const asset = mockAssets.find(a => a.id === payment.assetId);
    return {
      clientName: payment.clientName,
      assetPlan: asset?.name ?? client?.assetPlan ?? 'Asset Plan',
      assetId: payment.assetId,
      coordinator: client?.coordinator ?? 'NAPAAS Desk',
      status: payment.status === 'Part Payment' ? 'In Progress' : payment.status,
      amount: payment.amountPaid || payment.balance,
      date: payment.datePaid || payment.dueDate,
    };
  });

  return (
    <AppLayout>
      {role === 'Client' ? (
        <ClientDashboard />
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Total Clients" value="12,458" icon={<Users size={24} />} trend="8.4% vs last month" trendUp />
            <StatCard title="Total Assets" value="18,734" icon={<Package size={24} />} trend="10.7% vs last month" trendUp />
            <StatCard title="Active Partners" value={mockPartners.filter(p => p.performanceStatus !== 'Low').length * 16} icon={<Handshake size={24} />} trend="6.3% vs last month" trendUp />
            <StatCard title="Coordinators" value={mockCoordinators.length * 35 + 6} icon={<UserCheck size={24} />} trend="5.2% vs last month" trendUp />
            <StatCard title="Payments Received" value={formatNaira(metrics.totalPaid)} icon={<CreditCard size={24} />} trend="12.6% vs last month" trendUp />
            <StatCard title="Pending Payments" value={formatNaira(metrics.totalPending)} icon={<TrendingUp size={24} />} trend="3.1% vs last month" color="yellow" />
            <StatCard title="Documents Stored" value={mockDocuments.length * 1660 + 7} icon={<FileText size={24} />} trend="9.8% vs last month" trendUp />
            <StatCard title="New Onboardings" value={mockOnboarding.length * 62 + 6} icon={<ClipboardList size={24} />} trend="15.3% vs last month" trendUp />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Card>
              <SectionTitle title="Asset Distribution by Category" />
              <AssetDistributionChart />
            </Card>
            <Card>
              <SectionTitle title="Payment Trends (Last 6 Months)" />
              <PaymentTrendChart />
            </Card>
            <Card>
              <SectionTitle title="Partner & Coordinator Performance" />
              <PerformanceChart />
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 2xl:grid-cols-[1fr_1fr_0.9fr_0.85fr]">
            <Card>
              <SectionTitle title="Client Onboarding Trend" />
              <OnboardingTrendChart />
            </Card>

            <Card>
              <SectionTitle title="Role-Based Access Overview" />
              <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[180px_1fr]">
                <div className="relative h-[210px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={roleAccessData} dataKey="value" innerRadius={55} outerRadius={86} paddingAngle={2}>
                        {roleAccessData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Total Users</p>
                      <p className="text-2xl font-black text-slate-950">612</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  {roleAccessData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between gap-3 text-sm">
                      <span className="flex min-w-0 items-center gap-2 text-slate-600">
                        <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className="font-bold text-slate-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <SectionTitle title="Payment & Asset Tracking Summary" />
              <div className="space-y-2">
                <TrackingRow icon={<ClipboardList size={16} />} label="Total Assets Tracked" value={mockAssets.length.toLocaleString()} />
                <TrackingRow icon={<CheckCircle2 size={16} />} label="Assets Fully Paid" value={`${metrics.fullyPaid} (${Math.round((metrics.fullyPaid / mockAssets.length) * 100)}%)`} />
                <TrackingRow icon={<CreditCard size={16} />} label="Assets In Progress" value={`${metrics.inProgress} (${Math.round((metrics.inProgress / mockAssets.length) * 100)}%)`} tone="amber" />
                <TrackingRow icon={<AlertTriangle size={16} />} label="Assets Overdue" value={`${metrics.overdue} (${Math.round((metrics.overdue / mockAssets.length) * 100)}%)`} tone="red" />
                <div className="rounded-xl border border-slate-100 bg-white px-3 py-3">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-600">Average Payment Progress</span>
                    <span className="font-black text-green-700">{metrics.averageProgress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-green-600" style={{ width: `${metrics.averageProgress}%` }} />
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <SectionTitle title="Platform Features" />
              <div className="space-y-3">
                {featureItems.map(({ label, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-3 py-3">
                    <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-green-50 text-green-700">
                      <Icon size={19} />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">{label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card>
            <div className="mb-4 flex items-center justify-between">
              <SectionTitle title="Recent Records" />
              <button className="text-sm font-bold text-green-700 hover:text-green-800">View all records →</button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left text-xs font-black uppercase tracking-wide text-slate-500">
                    <th className="border border-slate-200 px-4 py-3">Client Name</th>
                    <th className="border border-slate-200 px-4 py-3">Asset / Plan</th>
                    <th className="border border-slate-200 px-4 py-3">Asset ID</th>
                    <th className="border border-slate-200 px-4 py-3">Coordinator</th>
                    <th className="border border-slate-200 px-4 py-3">Payment Status</th>
                    <th className="border border-slate-200 px-4 py-3">Amount</th>
                    <th className="border border-slate-200 px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentRecords.map((record) => (
                    <tr key={`${record.clientName}-${record.assetId}`} className="text-slate-700">
                      <td className="border border-slate-200 px-4 py-3 font-semibold text-slate-900">{record.clientName}</td>
                      <td className="border border-slate-200 px-4 py-3">{record.assetPlan}</td>
                      <td className="border border-slate-200 px-4 py-3 font-mono text-xs">{record.assetId}</td>
                      <td className="border border-slate-200 px-4 py-3">{record.coordinator}</td>
                      <td className="border border-slate-200 px-4 py-3"><Badge label={record.status} /></td>
                      <td className="border border-slate-200 px-4 py-3 font-bold">{formatNaira(record.amount)}</td>
                      <td className="border border-slate-200 px-4 py-3">{formatDate(record.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </AppLayout>
  );
}
