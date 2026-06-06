'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

type Props = { onClose: () => void };

export function AssetForm({ onClose }: Props) {
  const [form, setForm] = useState({ name: '', category: '', assignedClient: '', value: '', status: 'Available' });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert('Asset added successfully (demo — no data saved)');
    onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Asset Name</label>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
            <option value="">Select category</option>
            {['Vehicles', 'Tricycles', 'Motorcycles', 'Generators', 'Equipment', 'Business Tools', 'Others'].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Asset Value (₦)</label>
          <input type="number" value={form.value} onChange={e => setForm({ ...form, value: e.target.value })} required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Client</label>
          <input value={form.assignedClient} onChange={e => setForm({ ...form, assignedClient: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Leave blank if unassigned" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
            {['Available', 'Assigned', 'In Payment', 'Fully Paid', 'Overdue', 'Repossessed', 'Maintenance'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit">Add Asset</Button>
      </div>
    </form>
  );
}
