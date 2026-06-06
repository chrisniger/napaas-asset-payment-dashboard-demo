'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SearchInput } from '@/components/ui/SearchInput';
import { FilterSelect } from '@/components/ui/FilterSelect';
import { mockOnboarding, OnboardingRecord } from '@/data/mockOnboarding';
import { formatDate } from '@/lib/utils';
import { CheckCircle, Circle } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';

const STAGES = ['New Application', 'Verification', 'Document Review', 'Asset Approval', 'Payment Setup', 'Active Client'];

const STAGE_COLORS: Record<string, string> = {
  'New Application': 'bg-blue-500',
  Verification: 'bg-yellow-500',
  'Document Review': 'bg-orange-500',
  'Asset Approval': 'bg-purple-500',
  'Payment Setup': 'bg-indigo-500',
  'Active Client': 'bg-green-600',
};

function StageProgress({ current }: { current: string }) {
  const idx = STAGES.indexOf(current);
  return (
    <div className="flex items-center gap-1">
      {STAGES.map((s, i) => (
        <div key={s} className="flex items-center">
          <div className={`w-2 h-2 rounded-full ${i <= idx ? 'bg-green-600' : 'bg-gray-200'}`} />
          {i < STAGES.length - 1 && <div className={`w-4 h-0.5 ${i < idx ? 'bg-green-600' : 'bg-gray-200'}`} />}
        </div>
      ))}
    </div>
  );
}

export default function OnboardingPage() {
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('');
  const [selected, setSelected] = useState<OnboardingRecord | null>(null);

  const filtered = mockOnboarding.filter(o => {
    const q = search.toLowerCase();
    return (o.clientName.toLowerCase().includes(q) || o.id.toLowerCase().includes(q) || o.coordinator.toLowerCase().includes(q))
      && (!stageFilter || o.stage === stageFilter);
  });

  const stageCounts = STAGES.map(s => ({ stage: s, count: mockOnboarding.filter(o => o.stage === s).length }));

  return (
    <AppLayout>
      <div className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Client Onboarding</h2>
          <p className="text-sm text-gray-500">{mockOnboarding.length} onboarding records</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {stageCounts.map(({ stage, count }) => (
            <div
              key={stage}
              onClick={() => setStageFilter(stage === stageFilter ? '' : stage)}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 cursor-pointer hover:border-green-300 transition-colors"
            >
              <div className={`w-3 h-3 rounded-full mb-2 ${STAGE_COLORS[stage]}`} />
              <p className="text-xl font-bold text-gray-800">{count}</p>
              <p className="text-xs text-gray-500 mt-0.5 leading-tight">{stage}</p>
            </div>
          ))}
        </div>

        <Card>
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex-1"><SearchInput value={search} onChange={setSearch} placeholder="Search onboarding..." /></div>
            <FilterSelect value={stageFilter} onChange={setStageFilter} options={STAGES} placeholder="All Stages" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['ID', 'Client', 'Coordinator', 'Asset Plan', 'Stage', 'KYC', 'Docs', 'Progress', 'Date Started'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-3 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(o => (
                  <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => setSelected(o)}>
                    <td className="py-3 pr-4 font-mono text-xs text-gray-500">{o.id}</td>
                    <td className="py-3 pr-4 font-medium text-gray-800 whitespace-nowrap">{o.clientName}</td>
                    <td className="py-3 pr-4 text-gray-600 whitespace-nowrap">{o.coordinator}</td>
                    <td className="py-3 pr-4 text-gray-600">{o.assetPlan}</td>
                    <td className="py-3 pr-4"><Badge label={o.stage} /></td>
                    <td className="py-3 pr-4">
                      {o.kycComplete
                        ? <CheckCircle size={16} className="text-green-600" />
                        : <Circle size={16} className="text-gray-300" />}
                    </td>
                    <td className="py-3 pr-4 text-sm">{o.docsSubmitted}/{o.docsRequired}</td>
                    <td className="py-3 pr-4">
                      <StageProgress current={o.stage} />
                    </td>
                    <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">{formatDate(o.dateStarted)}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={9} className="py-10 text-center text-gray-400">No records found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Onboarding Details" size="lg">
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Record ID', selected.id], ['Client', selected.clientName],
                ['Coordinator', selected.coordinator], ['Asset Plan', selected.assetPlan],
                ['Date Started', formatDate(selected.dateStarted)],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-gray-500 font-medium">{k}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{v}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Onboarding Pipeline</p>
              <div className="space-y-2">
                {STAGES.map((s, i) => {
                  const currentIdx = STAGES.indexOf(selected.stage);
                  const done = i < currentIdx;
                  const active = i === currentIdx;
                  return (
                    <div key={s} className={`flex items-center gap-3 p-3 rounded-lg ${active ? 'bg-green-50 border border-green-200' : done ? 'bg-gray-50' : 'bg-white border border-gray-100'}`}>
                      {done ? <CheckCircle size={16} className="text-green-600" /> : active ? <div className="w-4 h-4 rounded-full border-2 border-green-600 flex-shrink-0" /> : <Circle size={16} className="text-gray-300" />}
                      <span className={`text-sm ${active ? 'font-semibold text-green-700' : done ? 'text-gray-500' : 'text-gray-400'}`}>{s}</span>
                      {active && <Badge label="Current" variant="green" />}
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Document Checklist</p>
              <div className="space-y-1.5">
                {['Application Form', 'ID Document', 'Guarantor Form', 'Agreement', 'Asset Document'].map((doc, i) => (
                  <div key={doc} className="flex items-center gap-2">
                    {i < selected.docsSubmitted
                      ? <CheckCircle size={14} className="text-green-600" />
                      : <Circle size={14} className="text-gray-300" />}
                    <span className={`text-sm ${i < selected.docsSubmitted ? 'text-gray-700' : 'text-gray-400'}`}>{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}
