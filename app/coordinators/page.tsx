'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/SearchInput';
import { Modal } from '@/components/ui/Modal';
import { CoordinatorForm } from '@/components/forms/CoordinatorForm';
import { mockCoordinators, Coordinator } from '@/data/mockCoordinators';
import { Plus, Eye, Star } from 'lucide-react';

export default function CoordinatorsPage() {
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState<Coordinator | null>(null);

  const filtered = mockCoordinators.filter(c => {
    const q = search.toLowerCase();
    return c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q) || c.id.toLowerCase().includes(q);
  });

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Coordinators</h2>
            <p className="text-sm text-gray-500">{mockCoordinators.length} coordinators in system</p>
          </div>
          <Button onClick={() => setShowAdd(true)}><Plus size={15} /> Add Coordinator</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockCoordinators.filter(c => c.status === 'Active').slice(0, 3).map(c => (
            <div key={c.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-800">{c.name}</p>
                  <p className="text-xs text-gray-500">{c.region}</p>
                </div>
                <Badge label={c.status} />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-blue-50 rounded-lg p-2">
                  <p className="font-bold text-blue-700 text-lg">{c.assignedClients}</p>
                  <p className="text-gray-500">Clients</p>
                </div>
                <div className="bg-green-50 rounded-lg p-2">
                  <p className="font-bold text-green-700 text-lg">{c.activeAssets}</p>
                  <p className="text-gray-500">Assets</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-2">
                  <p className="font-bold text-yellow-700 text-lg">{c.pendingPayments}</p>
                  <p className="text-gray-500">Pending</p>
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={12} className={s <= Math.round(c.performanceRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'} />
                ))}
                <span className="text-xs text-gray-500 ml-1">{c.performanceRating}/5</span>
              </div>
            </div>
          ))}
        </div>

        <Card>
          <div className="mb-5">
            <SearchInput value={search} onChange={setSearch} placeholder="Search coordinators..." />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['ID', 'Name', 'Region', 'Phone', 'Clients', 'Assets', 'Pending Payments', 'Rating', 'Status', 'Action'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 pr-4 font-mono text-xs text-gray-500">{c.id}</td>
                    <td className="py-3 pr-4 font-medium text-gray-800 whitespace-nowrap">{c.name}</td>
                    <td className="py-3 pr-4 text-gray-600 whitespace-nowrap">{c.region}</td>
                    <td className="py-3 pr-4 text-gray-600">{c.phone}</td>
                    <td className="py-3 pr-4 text-center">{c.assignedClients}</td>
                    <td className="py-3 pr-4 text-center">{c.activeAssets}</td>
                    <td className="py-3 pr-4 text-center">{c.pendingPayments}</td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-medium">{c.performanceRating}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4"><Badge label={c.status} /></td>
                    <td className="py-3">
                      <button onClick={() => setSelected(c)} className="text-green-700 hover:text-green-900 p-1 rounded hover:bg-green-50 transition-colors"><Eye size={15} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Coordinator">
        <CoordinatorForm onClose={() => setShowAdd(false)} />
      </Modal>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Coordinator Details">
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                ['ID', selected.id], ['Name', selected.name], ['Region', selected.region],
                ['Phone', selected.phone], ['Email', selected.email],
                ['Assigned Clients', String(selected.assignedClients)],
                ['Active Assets', String(selected.activeAssets)],
                ['Pending Payments', String(selected.pendingPayments)],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-gray-500 font-medium">{k}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{v}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">Status</p>
                <Badge label={selected.status} />
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Rating</p>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={14} className={s <= Math.round(selected.performanceRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'} />
                  ))}
                  <span className="text-sm text-gray-600 ml-1">{selected.performanceRating}/5</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}
