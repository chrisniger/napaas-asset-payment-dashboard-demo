'use client';

import { useState } from 'react';
import { ROLES, ROLE_LABELS, Role } from '@/lib/roles';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@napaas.com');
  const [password, setPassword] = useState('demo1234');
  const [role, setRole] = useState<Role>('Admin');
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    localStorage.setItem('napaas_role', role);
    window.location.href = '/dashboard';
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-green-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-green-800 px-8 py-8 text-center">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Image src="/napaas-logo.png" alt="NAPAAS" width={48} height={48} className="object-contain" />
            </div>
            <h1 className="text-xl font-bold text-white">NAPAAS</h1>
            <p className="text-green-200 text-sm mt-1">National Personal Assets Acquisition Scheme</p>
          </div>

          <div className="px-8 py-7">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">Sign In</h2>
            <p className="text-sm text-gray-500 mb-6">Choose a demo role and sign in to access the platform.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>{ROLE_LABELS[r]}</option>
                  ))}
                </select>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-xs text-green-700">
                <strong>Demo Mode:</strong> Any email/password works. Select any role to explore the platform. No real data is used.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-xl transition-colors duration-150 flex items-center justify-center gap-2 disabled:opacity-70 mt-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
        <p className="text-center text-green-200 text-xs mt-5 opacity-75">
          Frontend-only demo. All data is mock/sample data.
        </p>
      </div>
    </div>
  );
}
