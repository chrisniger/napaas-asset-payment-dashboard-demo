'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/SearchInput';
import { FilterSelect } from '@/components/ui/FilterSelect';
import { Modal } from '@/components/ui/Modal';
import { AssetForm } from '@/components/forms/AssetForm';
import { mockAssets, Asset } from '@/data/mockAssets';
import { formatNaira, formatDate } from '@/lib/utils';
import { Plus, Eye } from 'lucide-react';

const CATEGORIES = ['Vehicles', 'Tricycles', 'Motorcycles', 'Generators', 'Equipment', 'Business Tools'];
const STATUSES = ['Available', 'Assigned', 'In Payment', 'Fully Paid', 'Overdue', 'Repossessed', 'Maintenance'];

export default function AssetsPage() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState<Asset | null>(null);

  const filtered = mockAssets.filter(a => {
    const q = search.toLowerCase();
    const match = a.name.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.assignedClient.toLowerCase().includes(q);
    return match && (!catFilter || a.category === catFilter) && (!statusFilter || a.status === statusFilter);
  });

  const categorySummary = CATEGORIES.map(cat => ({
    cat, count: mockAssets.filter(a => a.category === cat).length
  }));

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Assets</h2>
            <p className="text-sm text-gray-500">{mockAssets.length} total assets in system</p>
          </div>
          <Button onClick={() => setShowAdd(true)}><Plus size={15} /> Add Asset</Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {categorySummary.map(({ cat, count }) => (
            <div key={cat} className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 text-center cursor-pointer hover:border-green-300 transition-colors" onClick={() => setCatFilter(cat === catFilter ? '' : cat)}>
              <p className="text-2xl font-bold text-green-700">{count}</p>
              <p className="text-xs text-gray-500 mt-1 leading-tight">{cat}</p>
            </div>
          ))}
        </div>

        <Card>
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex-1"><SearchInput value={search} onChange={setSearch} placeholder="Search assets..." /></div>
            <FilterSelect value={catFilter} onChange={setCatFilter} options={CATEGORIES} placeholder="All Categories" />
            <FilterSelect value={statusFilter} onChange={setStatusFilter} options={STATUSES} placeholder="All Statuses" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Asset ID', 'Name', 'Category', 'Assigned Client', 'Value', 'Paid', 'Progress', 'Status', 'Date', 'Action'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(a => {
                  const pct = Math.round((a.amountPaid / a.value) * 100);
                  return (
                    <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="py-3 pr-4 font-mono text-xs text-gray-500">{a.id}</td>
                      <td className="py-3 pr-4 font-medium text-gray-800 whitespace-nowrap">{a.name}</td>
                      <td className="py-3 pr-4 text-gray-600">{a.category}</td>
                      <td className="py-3 pr-4 text-gray-600 whitespace-nowrap">{a.assignedClient || '—'}</td>
                      <td className="py-3 pr-4 whitespace-nowrap font-medium text-gray-800">{formatNaira(a.value)}</td>
                      <td className="py-3 pr-4 whitespace-nowrap text-green-700 font-medium">{formatNaira(a.amountPaid)}</td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-100 rounded-full h-1.5">
                            <div className="bg-green-600 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-xs text-gray-500">{pct}%</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4"><Badge label={a.status} /></td>
                      <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">{formatDate(a.dateAssigned)}</td>
                      <td className="py-3">
                        <button onClick={() => setSelected(a)} className="text-green-700 hover:text-green-900 p-1 rounded hover:bg-green-50 transition-colors"><Eye size={15} /></button>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr><td colSpan={10} className="py-10 text-center text-gray-400">No assets found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Asset">
        <AssetForm onClose={() => setShowAdd(false)} />
      </Modal>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Asset Details">
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Asset ID', selected.id], ['Name', selected.name], ['Category', selected.category],
                ['Assigned Client', selected.assignedClient || 'Unassigned'],
                ['Asset Value', formatNaira(selected.value)], ['Amount Paid', formatNaira(selected.amountPaid)],
                ['Balance', formatNaira(selected.value - selected.amountPaid)],
                ['Date Assigned', formatDate(selected.dateAssigned)],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-gray-500 font-medium">{k}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{v}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Status</p>
              <Badge label={selected.status} />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Payment Progress</p>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div className="bg-green-600 h-3 rounded-full" style={{ width: `${Math.round((selected.amountPaid / selected.value) * 100)}%` }} />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}
