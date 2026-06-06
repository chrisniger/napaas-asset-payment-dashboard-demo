'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ROLE_LABELS, Role } from '@/lib/roles';
import { User, Building, Bell, Shield, Palette, Save } from 'lucide-react';

export default function SettingsPage() {
  const [role] = useState<Role>(() => {
    if (typeof window === 'undefined') return 'Admin';
    return (localStorage.getItem('napaas_role') as Role) ?? 'Admin';
  });
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const TABS = [
    { id: 'profile', label: 'Profile', icon: <User size={16} /> },
    { id: 'organization', label: 'Organization', icon: <Building size={16} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
    { id: 'theme', label: 'Theme', icon: <Palette size={16} /> },
    { id: 'security', label: 'Security', icon: <Shield size={16} /> },
  ];

  return (
    <AppLayout>
      <div className="space-y-5 max-w-4xl">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Settings</h2>
          <p className="text-sm text-gray-500">Manage your profile, organization, and platform preferences.</p>
        </div>

        <div className="flex gap-5">
          <div className="hidden sm:block w-48 flex-shrink-0">
            <nav className="space-y-0.5">
              {TABS.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === t.id ? 'bg-green-700 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex-1">
            <div className="sm:hidden flex gap-2 mb-4 flex-wrap">
              {TABS.map(t => (
                <button key={t.id} onClick={() => setActiveTab(t.id)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${activeTab === t.id ? 'bg-green-700 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>{t.icon}{t.label}</button>
              ))}
            </div>

            {activeTab === 'profile' && (
              <Card>
                <h3 className="font-semibold text-gray-800 mb-4">Profile Settings</h3>
                <div className="flex items-center gap-4 mb-6 pb-5 border-b border-gray-100">
                  <div className="w-16 h-16 rounded-full bg-green-700 flex items-center justify-center text-white text-2xl font-bold">
                    {ROLE_LABELS[role]?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{ROLE_LABELS[role]}</p>
                    <p className="text-sm text-gray-500">admin@napaas.com</p>
                    <Button variant="secondary" className="mt-2 text-xs">Change Photo</Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[['Full Name', 'Demo User'], ['Email', 'admin@napaas.com'], ['Phone', '+234 801 234 5678'], ['Role', ROLE_LABELS[role]]].map(([l, v]) => (
                    <div key={l}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{l}</label>
                      <input defaultValue={v} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-end">
                  <Button onClick={handleSave}><Save size={14} /> {saved ? 'Saved!' : 'Save Changes'}</Button>
                </div>
              </Card>
            )}

            {activeTab === 'organization' && (
              <Card>
                <h3 className="font-semibold text-gray-800 mb-4">Organization Settings</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[['Organization Name', 'National Personal Assets Acquisition Scheme'], ['Short Name', 'NAPAAS'], ['Address', 'Abuja, FCT, Nigeria'], ['Contact Email', 'info@napaas.gov.ng'], ['Phone', '+234 800 000 0001'], ['Website', 'www.napaas.gov.ng']].map(([l, v]) => (
                    <div key={l} className={l === 'Organization Name' || l === 'Address' ? 'col-span-2' : ''}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{l}</label>
                      <input defaultValue={v} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-end">
                  <Button onClick={handleSave}><Save size={14} /> {saved ? 'Saved!' : 'Save Changes'}</Button>
                </div>
              </Card>
            )}

            {activeTab === 'notifications' && (
              <Card>
                <h3 className="font-semibold text-gray-800 mb-4">Notification Preferences</h3>
                <div className="space-y-4">
                  {[
                    ['Payment received', 'Notify when a client makes a payment'],
                    ['Overdue payment', 'Alert for overdue payment accounts'],
                    ['New client onboarded', 'Notify when a new client is added'],
                    ['Document uploaded', 'Notify when a document is uploaded'],
                    ['Coordinator update', 'Updates from coordinators in the field'],
                    ['Weekly report', 'Weekly performance summary email'],
                  ].map(([title, desc]) => (
                    <div key={title} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{title}</p>
                        <p className="text-xs text-gray-500">{desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-10 h-5 bg-gray-200 peer-checked:bg-green-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-green-300 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
                      </label>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-end">
                  <Button onClick={handleSave}><Save size={14} /> {saved ? 'Saved!' : 'Save Preferences'}</Button>
                </div>
              </Card>
            )}

            {activeTab === 'theme' && (
              <Card>
                <h3 className="font-semibold text-gray-800 mb-4">Theme Settings</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">Color Theme</p>
                    <div className="flex gap-3">
                      {[['Green (Default)', '#15803d'], ['Blue', '#1d4ed8'], ['Purple', '#7e22ce']].map(([name, color]) => (
                        <button key={name} className="flex flex-col items-center gap-2">
                          <div className="w-10 h-10 rounded-full border-2 border-gray-200 hover:border-gray-400 transition-colors" style={{ background: color }} />
                          <span className="text-xs text-gray-500">{name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm font-medium text-gray-700 mb-2">Dark Mode</p>
                    <p className="text-xs text-gray-500">Toggle dark mode using the moon icon in the top navigation bar.</p>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'security' && (
              <Card>
                <h3 className="font-semibold text-gray-800 mb-4">Security Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                    <input type="password" placeholder="••••••••" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 text-sm text-yellow-700">
                    This is a demo application. Password changes are not applied.
                  </div>
                  <div className="flex justify-end">
                    <Button onClick={() => alert('Password update (demo only)')}>Update Password</Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
