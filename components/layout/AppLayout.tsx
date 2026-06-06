'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Role } from '@/lib/roles';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/clients': 'Clients Management',
  '/assets': 'Assets Management',
  '/payments': 'Payments',
  '/partners': 'Partners Management',
  '/coordinators': 'Coordinators Management',
  '/onboarding': 'Onboarding',
  '/documents': 'Documents',
  '/reports': 'Reports & Analytics',
  '/staff-hr': 'Staff HR',
  '/users-roles': 'Users & Roles',
  '/settings': 'Settings',
};

type Props = { children: ReactNode };

export function AppLayout({ children }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [role] = useState<Role | null>(() => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('napaas_role') as Role | null;
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('napaas_dark') === 'true';
  });

  useEffect(() => {
    if (!role) {
      router.push('/login');
    }
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode, role, router]);

  function toggleDark() {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem('napaas_dark', String(next));
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin w-8 h-8 border-4 border-green-700 border-t-transparent rounded-full" />
      </div>
    );
  }

  const pageTitle = PAGE_TITLES[pathname] ?? 'NAPAAS';

  return (
    <div className="min-h-screen bg-[#f4f7f5]">
      <Sidebar role={role} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="lg:ml-60 flex flex-col min-h-screen">
        <Header
          role={role}
          pageTitle={pageTitle}
          onMenuClick={() => setMobileOpen(true)}
          darkMode={darkMode}
          onToggleDark={toggleDark}
        />
        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-6">{children}</main>
        <footer className="flex flex-col gap-1 border-t border-slate-200/80 bg-white/70 px-5 py-3 text-center text-[11px] text-slate-500 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          This is a frontend-only portfolio demo. All data shown is mock/sample data. No real client records, credentials, or payment information are included.
          <span>© 2025 National Personal Assets Acquisition Scheme (NAPAAS).</span>
        </footer>
      </div>
    </div>
  );
}
