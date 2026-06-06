'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/SearchInput';
import { FilterSelect } from '@/components/ui/FilterSelect';
import { Modal } from '@/components/ui/Modal';
import { ClientForm } from '@/components/forms/ClientForm';
import { mockClients, Client } from '@/data/mockClients';
import { formatDate } from '@/lib/utils';
import { Plus, Eye, Download } from 'lucide-react';

export default function ClientsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState<Client | null>(null);

  const filtered = mockClients.filter(c => {
    const q = search.toLowerCase();
    const matchSearch = c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.location.toLowerCase().includes(q) || c.id.toLowerCase().includes(q);
    const matchFilter = !filter || c.paymentStatus === filter;
    return matchSearch && matchFilter;
  });

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Clients</h2>
            <p className="text-sm text-gray-500">{mockClients.length} total clients registered</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => alert('Export (demo only)')}><Download size={15} /> Export</Button>
            <Button onClick={() => setShowAdd(true)}><Plus size={15} /> Add Client</Button>
          </div>
        </div>

        <Card>
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex-1"><SearchInput value={search} onChange={setSearch} placeholder="Search clients..." /></div>
            <FilterSelect value={filter} onChange={setFilter} options={['Paid', 'Part Payment', 'Pending', 'Overdue', 'Failed']} placeholder="All Statuses" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Client ID', 'Name', 'Phone', 'Location', 'Coordinator', 'Asset Plan', 'Payment', 'Onboarding', 'Date', 'Action'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 pr-4 font-mono text-xs text-gray-500">{c.id}</td>
                    <td className="py-3 pr-4 font-medium text-gray-800 whitespace-nowrap">{c.name}</td>
                    <td className="py-3 pr-4 text-gray-600">{c.phone}</td>
                    <td className="py-3 pr-4 text-gray-600 whitespace-nowrap">{c.location}</td>
                    <td className="py-3 pr-4 text-gray-600 whitespace-nowrap">{c.coordinator}</td>
                    <td className="py-3 pr-4 text-gray-600">{c.assetPlan}</td>
                    <td className="py-3 pr-4"><Badge label={c.paymentStatus} /></td>
                    <td className="py-3 pr-4"><Badge label={c.onboardingStatus} /></td>
                    <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">{formatDate(c.dateCreated)}</td>
                    <td className="py-3">
                      <button onClick={() => setSelected(c)} className="text-green-700 hover:text-green-900 p-1 rounded hover:bg-green-50 transition-colors"><Eye size={15} /></button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={10} className="py-10 text-center text-gray-400">No clients found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Client">
        <ClientForm onClose={() => setShowAdd(false)} />
      </Modal>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Client Details">
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Client ID', selected.id], ['Name', selected.name], ['Phone', selected.phone],
                ['Email', selected.email], ['Location', selected.location], ['Coordinator', selected.coordinator],
                ['Asset Plan', selected.assetPlan], ['Date Created', formatDate(selected.dateCreated)],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-gray-500 font-medium">{k}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{v}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              <div><p className="text-xs text-gray-500">Payment Status</p><Badge label={selected.paymentStatus} /></div>
              <div><p className="text-xs text-gray-500">Onboarding</p><Badge label={selected.onboardingStatus} /></div>
            </div>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}
