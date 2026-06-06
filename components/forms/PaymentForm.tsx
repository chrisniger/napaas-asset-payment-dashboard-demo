'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

type Props = { onClose: () => void };

export function PaymentForm({ onClose }: Props) {
  const [form, setForm] = useState({ clientName: '', assetId: '', amountPaid: '', totalAmount: '', method: 'Bank Transfer', status: 'Paid', dueDate: '' });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert('Payment recorded successfully (demo — no data saved)');
    onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Client Name</label>
          <input value={form.clientName} onChange={e => setForm({ ...form, clientName: e.target.value })} required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Asset ID</label>
          <input value={form.assetId} onChange={e => setForm({ ...form, assetId: e.target.value })} required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount Paid (₦)</label>
          <input type="number" value={form.amountPaid} onChange={e => setForm({ ...form, amountPaid: e.target.value })} required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Amount (₦)</label>
          <input type="number" value={form.totalAmount} onChange={e => setForm({ ...form, totalAmount: e.target.value })} required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
          <select value={form.method} onChange={e => setForm({ ...form, method: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
            {['Bank Transfer', 'Mobile Money', 'Cash', 'POS'].map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
            {['Paid', 'Part Payment', 'Pending', 'Overdue', 'Failed'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
          <input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit">Record Payment</Button>
      </div>
    </form>
  );
}
