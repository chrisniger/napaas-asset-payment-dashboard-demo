'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/SearchInput';
import { Modal } from '@/components/ui/Modal';
import { mockUsers } from '@/data/mockUsers';
import { ROLES, ROLE_LABELS, ROLE_NAV, ALL_NAV_ITEMS } from '@/lib/roles';
import { formatDate } from '@/lib/utils';
import { Plus, ShieldCheck, Check, X } from 'lucide-react';

export default function UsersRolesPage() {
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const filtered = mockUsers.filter(u => {
    const q = search.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.role.toLowerCase().includes(q);
  });

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Users & Roles</h2>
            <p className="text-sm text-gray-500">{mockUsers.length} system users</p>
          </div>
          <Button onClick={() => setShowAdd(true)}><Plus size={15} /> Add User</Button>
        </div>

        <Card>
          <div className="mb-5">
            <SearchInput value={search} onChange={setSearch} placeholder="Search users..." />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['User ID', 'Name', 'Email', 'Role', 'Department', 'Status', 'Last Login'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 pr-4 font-mono text-xs text-gray-500">{u.id}</td>
                    <td className="py-3 pr-4 font-medium text-gray-800 whitespace-nowrap">{u.name}</td>
                    <td className="py-3 pr-4 text-gray-600">{u.email}</td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-800 bg-green-100 px-2.5 py-1 rounded-full border border-green-200">
                        <ShieldCheck size={11} /> {u.role}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-gray-600">{u.department}</td>
                    <td className="py-3 pr-4"><Badge label={u.status} /></td>
                    <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">{formatDate(u.lastLogin)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-gray-800 mb-4">Role Permission Matrix</h3>
          <p className="text-sm text-gray-500 mb-4">Click a role to see its permissions in detail.</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {ROLES.map(r => (
              <button
                key={r}
                onClick={() => setSelectedRole(r === selectedRole ? null : r)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${selectedRole === r ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-200 hover:border-green-400'}`}
              >
                {ROLE_LABELS[r]}
              </button>
            ))}
          </div>

          {selectedRole && (
            <div className="border border-gray-100 rounded-xl overflow-hidden">
              <div className="bg-green-50 px-4 py-3 border-b border-green-100">
                <p className="font-semibold text-green-800">{ROLE_LABELS[selectedRole as keyof typeof ROLE_LABELS]} — Module Access</p>
              </div>
              <div className="p-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {ALL_NAV_ITEMS.map(item => {
                  const allowed = ROLE_NAV[selectedRole as keyof typeof ROLE_NAV]?.includes(item.href);
                  return (
                    <div key={item.href} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${allowed ? 'bg-green-50 text-green-800' : 'bg-gray-50 text-gray-400'}`}>
                      {allowed ? <Check size={14} className="text-green-600" /> : <X size={14} className="text-gray-300" />}
                      {item.label}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </Card>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New User">
        <form onSubmit={e => { e.preventDefault(); alert('User added (demo only)'); setShowAdd(false); }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {['Full Name', 'Email', 'Department'].map(l => (
              <div key={l} className={l === 'Full Name' ? 'col-span-2' : ''}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{l}</label>
                <input required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                {ROLES.map(r => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button type="submit">Add User</Button>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
}
