'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

type Props = { onClose: () => void };

export function ClientForm({ onClose }: Props) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', location: '', coordinator: '', assetPlan: '' });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert('Client added successfully (demo — no data saved)');
    onClose();
  }

  const field = (label: string, key: keyof typeof form, type = 'text') => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        required
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {field('Full Name', 'name')}
        {field('Phone', 'phone', 'tel')}
        {field('Email', 'email', 'email')}
        {field('Location', 'location')}
        {field('Assigned Coordinator', 'coordinator')}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Asset Plan</label>
        <select
          value={form.assetPlan}
          onChange={(e) => setForm({ ...form, assetPlan: e.target.value })}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="">Select plan</option>
          {['Vehicle', 'Tricycle', 'Motorcycle', 'Generator', 'Equipment', 'Business Tools'].map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit">Add Client</Button>
      </div>
    </form>
  );
}
