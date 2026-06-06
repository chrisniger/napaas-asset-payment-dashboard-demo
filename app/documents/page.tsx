'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/SearchInput';
import { FilterSelect } from '@/components/ui/FilterSelect';
import { mockDocuments } from '@/data/mockDocuments';
import { formatDate } from '@/lib/utils';
import { Upload, Eye, Download } from 'lucide-react';

const DOC_TYPES = ['Application Form', 'Agreement', 'ID Document', 'Payment Receipt', 'Asset Document', 'Partner Document', 'Coordinator Report'];

export default function DocumentsPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filtered = mockDocuments.filter(d => {
    const q = search.toLowerCase();
    return (d.clientName.toLowerCase().includes(q) || d.id.toLowerCase().includes(q) || d.documentType.toLowerCase().includes(q))
      && (!typeFilter || d.documentType === typeFilter)
      && (!statusFilter || d.status === statusFilter);
  });

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Documents</h2>
            <p className="text-sm text-gray-500">{mockDocuments.length} documents stored</p>
          </div>
          <Button onClick={() => alert('Upload document (demo only)')}><Upload size={15} /> Upload Document</Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Documents', value: mockDocuments.length, color: 'text-blue-700 bg-blue-50' },
            { label: 'Approved', value: mockDocuments.filter(d => d.status === 'Approved').length, color: 'text-green-700 bg-green-50' },
            { label: 'Pending', value: mockDocuments.filter(d => d.status === 'Pending').length, color: 'text-yellow-700 bg-yellow-50' },
            { label: 'Document Types', value: DOC_TYPES.length, color: 'text-purple-700 bg-purple-50' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className={`text-2xl font-bold ${color.split(' ')[0]}`}>{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>

        <Card>
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex-1"><SearchInput value={search} onChange={setSearch} placeholder="Search documents..." /></div>
            <FilterSelect value={typeFilter} onChange={setTypeFilter} options={DOC_TYPES} placeholder="All Types" />
            <FilterSelect value={statusFilter} onChange={setStatusFilter} options={['Approved', 'Pending']} placeholder="All Statuses" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Doc ID', 'Client', 'Document Type', 'Related Asset', 'Uploaded By', 'Status', 'Upload Date', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(d => (
                  <tr key={d.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 pr-4 font-mono text-xs text-gray-500">{d.id}</td>
                    <td className="py-3 pr-4 font-medium text-gray-800 whitespace-nowrap">{d.clientName}</td>
                    <td className="py-3 pr-4 text-gray-600">{d.documentType}</td>
                    <td className="py-3 pr-4 font-mono text-xs text-gray-500">{d.relatedAsset}</td>
                    <td className="py-3 pr-4 text-gray-600 whitespace-nowrap">{d.uploadedBy}</td>
                    <td className="py-3 pr-4"><Badge label={d.status} /></td>
                    <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">{formatDate(d.uploadDate)}</td>
                    <td className="py-3 flex items-center gap-1">
                      <button onClick={() => alert('Preview (demo only)')} className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50 transition-colors"><Eye size={15} /></button>
                      <button onClick={() => alert('Download (demo only)')} className="text-green-700 hover:text-green-900 p-1 rounded hover:bg-green-50 transition-colors"><Download size={15} /></button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} className="py-10 text-center text-gray-400">No documents found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
