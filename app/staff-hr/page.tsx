'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SearchInput } from '@/components/ui/SearchInput';
import { FilterSelect } from '@/components/ui/FilterSelect';
import { Modal } from '@/components/ui/Modal';
import { mockStaff, Staff } from '@/data/mockStaff';
import { formatDate } from '@/lib/utils';
import { Eye, Users, Building, UserCheck } from 'lucide-react';

const DEPARTMENTS = ['Operations', 'Client Services', 'Field Operations', 'Asset Management', 'Human Resources', 'Business Development', 'Compliance'];

export default function StaffHRPage() {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [selected, setSelected] = useState<Staff | null>(null);

  const filtered = mockStaff.filter(s => {
    const q = search.toLowerCase();
    return (s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.role.toLowerCase().includes(q))
      && (!deptFilter || s.department === deptFilter);
  });

  const deptSummary = DEPARTMENTS.map(d => ({ dept: d, count: mockStaff.filter(s => s.department === d).length })).filter(d => d.count > 0);

  return (
    <AppLayout>
      <div className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Staff HR</h2>
          <p className="text-sm text-gray-500">{mockStaff.length} staff members</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-700"><Users size={20} /></div>
            <div><p className="text-sm text-gray-500">Total Staff</p><p className="text-2xl font-bold text-gray-800">{mockStaff.length}</p></div>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
            <div className="p-3 bg-green-50 rounded-xl text-green-700"><UserCheck size={20} /></div>
            <div><p className="text-sm text-gray-500">Active</p><p className="text-2xl font-bold text-gray-800">{mockStaff.filter(s => s.status === 'Active').length}</p></div>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
            <div className="p-3 bg-purple-50 rounded-xl text-purple-700"><Building size={20} /></div>
            <div><p className="text-sm text-gray-500">Departments</p><p className="text-2xl font-bold text-gray-800">{deptSummary.length}</p></div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {deptSummary.map(({ dept, count }) => (
            <div key={dept} className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 cursor-pointer hover:border-green-300 transition-colors" onClick={() => setDeptFilter(dept === deptFilter ? '' : dept)}>
              <p className="text-xl font-bold text-green-700">{count}</p>
              <p className="text-xs text-gray-500 mt-1 leading-tight">{dept}</p>
            </div>
          ))}
        </div>

        <Card>
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex-1"><SearchInput value={search} onChange={setSearch} placeholder="Search staff..." /></div>
            <FilterSelect value={deptFilter} onChange={setDeptFilter} options={DEPARTMENTS} placeholder="All Departments" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Staff ID', 'Name', 'Role', 'Department', 'Phone', 'Status', 'Attendance', 'Date Joined', 'Action'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 pr-4 font-mono text-xs text-gray-500">{s.id}</td>
                    <td className="py-3 pr-4 font-medium text-gray-800 whitespace-nowrap">{s.name}</td>
                    <td className="py-3 pr-4 text-gray-600">{s.role}</td>
                    <td className="py-3 pr-4 text-gray-600 whitespace-nowrap">{s.department}</td>
                    <td className="py-3 pr-4 text-gray-600">{s.phone}</td>
                    <td className="py-3 pr-4"><Badge label={s.status} /></td>
                    <td className="py-3 pr-4"><Badge label={s.attendanceStatus} /></td>
                    <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">{formatDate(s.dateJoined)}</td>
                    <td className="py-3">
                      <button onClick={() => setSelected(s)} className="text-green-700 hover:text-green-900 p-1 rounded hover:bg-green-50 transition-colors"><Eye size={15} /></button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={9} className="py-10 text-center text-gray-400">No staff found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Staff Profile">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl">
              <div className="w-14 h-14 rounded-full bg-green-700 flex items-center justify-center text-white text-xl font-bold">
                {selected.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-gray-800 text-lg">{selected.name}</p>
                <p className="text-sm text-gray-600">{selected.role} · {selected.department}</p>
                <Badge label={selected.status} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Staff ID', selected.id], ['Phone', selected.phone], ['Email', selected.email],
                ['Department', selected.department], ['Date Joined', formatDate(selected.dateJoined)],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-gray-500 font-medium">{k}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{v}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <div><p className="text-xs text-gray-500 mb-1">Attendance Today</p><Badge label={selected.attendanceStatus} /></div>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 text-sm text-yellow-700">
              Leave requests and full attendance history would be available in the full system.
            </div>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}
