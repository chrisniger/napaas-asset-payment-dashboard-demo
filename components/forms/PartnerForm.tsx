'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

type Props = { onClose: () => void };

export function PartnerForm({ onClose }: Props) {
  const [form, setForm] = useState({ name: '', organization: '', phone: '', email: '' });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert('Partner added successfully (demo — no data saved)');
    onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {(['name', 'organization', 'phone', 'email'] as const).map(k => (
          <div key={k}>
            <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{k === 'phone' ? 'Phone' : k.charAt(0).toUpperCase() + k.slice(1)}</label>
            <input value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        ))}
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit">Add Partner</Button>
      </div>
    </form>
  );
}
