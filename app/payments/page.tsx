'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/SearchInput';
import { FilterSelect } from '@/components/ui/FilterSelect';
import { Modal } from '@/components/ui/Modal';
import { PaymentForm } from '@/components/forms/PaymentForm';
import { StatCard } from '@/components/ui/StatCard';
import { mockPayments, Payment } from '@/data/mockPayments';
import { formatNaira, formatDate } from '@/lib/utils';
import { Plus, Eye, Receipt } from 'lucide-react';
import { CreditCard, AlertCircle, Clock, XCircle } from 'lucide-react';

export default function PaymentsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState<Payment | null>(null);

  const filtered = mockPayments.filter(p => {
    const q = search.toLowerCase();
    return (p.clientName.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.assetId.toLowerCase().includes(q))
      && (!filter || p.status === filter);
  });

  const totalPaid = mockPayments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amountPaid, 0);
  const totalPending = mockPayments.filter(p => p.status === 'Pending').length;
  const totalOverdue = mockPayments.filter(p => p.status === 'Overdue').length;
  const totalFailed = mockPayments.filter(p => p.status === 'Failed').length;

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Payments</h2>
            <p className="text-sm text-gray-500">{mockPayments.length} payment records</p>
          </div>
          <Button onClick={() => setShowAdd(true)}><Plus size={15} /> Record Payment</Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Received" value={formatNaira(totalPaid)} icon={<CreditCard size={20} />} color="green" />
          <StatCard title="Pending" value={totalPending} icon={<Clock size={20} />} color="yellow" />
          <StatCard title="Overdue" value={totalOverdue} icon={<AlertCircle size={20} />} color="red" />
          <StatCard title="Failed" value={totalFailed} icon={<XCircle size={20} />} color="red" />
        </div>

        <Card>
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex-1"><SearchInput value={search} onChange={setSearch} placeholder="Search payments..." /></div>
            <FilterSelect value={filter} onChange={setFilter} options={['Paid', 'Part Payment', 'Pending', 'Overdue', 'Failed']} placeholder="All Statuses" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Pay ID', 'Client', 'Asset', 'Paid', 'Total', 'Balance', 'Method', 'Status', 'Due Date', 'Action'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 pr-4 font-mono text-xs text-gray-500">{p.id}</td>
                    <td className="py-3 pr-4 font-medium text-gray-800 whitespace-nowrap">{p.clientName}</td>
                    <td className="py-3 pr-4 text-gray-600 font-mono text-xs">{p.assetId}</td>
                    <td className="py-3 pr-4 text-green-700 font-medium whitespace-nowrap">{formatNaira(p.amountPaid)}</td>
                    <td className="py-3 pr-4 whitespace-nowrap text-gray-700">{formatNaira(p.totalAmount)}</td>
                    <td className="py-3 pr-4 whitespace-nowrap text-red-600 font-medium">{formatNaira(p.balance)}</td>
                    <td className="py-3 pr-4 text-gray-600">{p.method}</td>
                    <td className="py-3 pr-4"><Badge label={p.status} /></td>
                    <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">{formatDate(p.dueDate)}</td>
                    <td className="py-3 flex items-center gap-1">
                      <button onClick={() => setSelected(p)} className="text-green-700 hover:text-green-900 p-1 rounded hover:bg-green-50 transition-colors"><Eye size={15} /></button>
                      <button onClick={() => alert('Invoice (demo only)')} className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100 transition-colors"><Receipt size={15} /></button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={10} className="py-10 text-center text-gray-400">No payments found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Record Payment">
        <PaymentForm onClose={() => setShowAdd(false)} />
      </Modal>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Payment Details">
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Payment ID', selected.id], ['Client', selected.clientName], ['Asset ID', selected.assetId],
                ['Amount Paid', formatNaira(selected.amountPaid)], ['Total Amount', formatNaira(selected.totalAmount)],
                ['Balance', formatNaira(selected.balance)], ['Method', selected.method],
                ['Due Date', formatDate(selected.dueDate)],
                ['Date Paid', selected.datePaid ? formatDate(selected.datePaid) : 'N/A'],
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
            <Button variant="secondary" onClick={() => alert('Invoice download (demo only)')}><Receipt size={14} /> Download Invoice</Button>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}
