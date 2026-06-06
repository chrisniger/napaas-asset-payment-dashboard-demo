'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/SearchInput';
import { Modal } from '@/components/ui/Modal';
import { PartnerForm } from '@/components/forms/PartnerForm';
import { mockPartners, Partner } from '@/data/mockPartners';
import { formatDate } from '@/lib/utils';
import { Plus, Eye } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { partnerReferrals } from '@/data/mockReports';

const PERF_COLORS: Record<string, string> = {
  Excellent: '#15803d', Good: '#22c55e', Average: '#f59e0b', Low: '#ef4444'
};

export default function PartnersPage() {
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState<Partner | null>(null);

  const filtered = mockPartners.filter(p => {
    const q = search.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.organization.toLowerCase().includes(q) || p.id.toLowerCase().includes(q);
  });

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Partners</h2>
            <p className="text-sm text-gray-500">{mockPartners.length} registered partners</p>
          </div>
          <Button onClick={() => setShowAdd(true)}><Plus size={15} /> Add Partner</Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <h3 className="font-semibold text-gray-800 mb-4">Partner Referral Performance</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={partnerReferrals} layout="vertical" margin={{ left: 100, right: 20 }}>
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={100} />
                <Tooltip />
                <Bar dataKey="referrals" name="Referrals" radius={[0, 4, 4, 0]}>
                  {partnerReferrals.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? '#15803d' : i === 1 ? '#16a34a' : '#22c55e'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <div className="grid grid-cols-2 gap-3 content-start">
            {(['Excellent', 'Good', 'Average', 'Low'] as const).map(perf => (
              <div key={perf} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <p className="text-2xl font-bold" style={{ color: PERF_COLORS[perf] }}>
                  {mockPartners.filter(p => p.performanceStatus === perf).length}
                </p>
                <p className="text-sm text-gray-500 mt-1">{perf} Performance</p>
              </div>
            ))}
          </div>
        </div>

        <Card>
          <div className="mb-5">
            <SearchInput value={search} onChange={setSearch} placeholder="Search partners..." />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Partner ID', 'Name', 'Organization', 'Phone', 'Clients Referred', 'Active Assets', 'Performance', 'Date Joined', 'Action'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 pr-4 font-mono text-xs text-gray-500">{p.id}</td>
                    <td className="py-3 pr-4 font-medium text-gray-800 whitespace-nowrap">{p.name}</td>
                    <td className="py-3 pr-4 text-gray-600">{p.organization}</td>
                    <td className="py-3 pr-4 text-gray-600">{p.phone}</td>
                    <td className="py-3 pr-4 text-center font-semibold text-green-700">{p.clientsReferred}</td>
                    <td className="py-3 pr-4 text-center">{p.activeAssets}</td>
                    <td className="py-3 pr-4"><Badge label={p.performanceStatus} /></td>
                    <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">{formatDate(p.dateJoined)}</td>
                    <td className="py-3">
                      <button onClick={() => setSelected(p)} className="text-green-700 hover:text-green-900 p-1 rounded hover:bg-green-50 transition-colors"><Eye size={15} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Partner">
        <PartnerForm onClose={() => setShowAdd(false)} />
      </Modal>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Partner Details">
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Partner ID', selected.id], ['Name', selected.name], ['Organization', selected.organization],
                ['Phone', selected.phone], ['Email', selected.email],
                ['Clients Referred', String(selected.clientsReferred)], ['Active Assets', String(selected.activeAssets)],
                ['Date Joined', formatDate(selected.dateJoined)],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-gray-500 font-medium">{k}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{v}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Performance</p>
              <Badge label={selected.performanceStatus} />
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 text-sm text-yellow-700">
              Commission/benefit details would be shown here in the full system.
            </div>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}
