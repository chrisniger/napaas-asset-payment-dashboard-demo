'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getNavForRole, ROLE_LABELS, Role } from '@/lib/roles';
import {
  LayoutDashboard, Users, Package, CreditCard, Handshake,
  UserCheck, ClipboardList, FileText, BarChart2, Briefcase,
  ShieldCheck, Settings, X, HelpCircle, Lock, Shield, LogOut
} from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={18} />,
  Users: <Users size={18} />,
  Package: <Package size={18} />,
  CreditCard: <CreditCard size={18} />,
  Handshake: <Handshake size={18} />,
  UserCheck: <UserCheck size={18} />,
  ClipboardList: <ClipboardList size={18} />,
  FileText: <FileText size={18} />,
  BarChart2: <BarChart2 size={18} />,
  Briefcase: <Briefcase size={18} />,
  ShieldCheck: <ShieldCheck size={18} />,
  Settings: <Settings size={18} />,
};

type Props = {
  role: Role;
  mobileOpen: boolean;
  onClose: () => void;
};

export function Sidebar({ role, mobileOpen, onClose }: Props) {
  const pathname = usePathname();
  const navItems = getNavForRole(role);

  function handleLogout() {
    localStorage.removeItem('napaas_role');
    window.location.href = '/login';
  }

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={cn(
          'fixed top-0 left-0 h-full w-60 bg-gradient-to-b from-[#0a7a38] via-[#05622e] to-[#03431f] text-white z-40 flex flex-col transition-transform duration-300 shadow-2xl shadow-green-950/25',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-lg shadow-green-950/20">
              <Image src="/napaas-logo.png" alt="NAPAAS" width={42} height={42} className="object-contain" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-black leading-tight text-white">NAPAAS</p>
              <p className="text-[11px] leading-tight text-green-100">Asset, Client & Payment Platform</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-green-100 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            const label = item.label === 'Reports' ? 'Reports & Analytics' : item.label;
            const finalLabel = item.label === 'Users & Roles' ? 'User Management' : label;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors duration-150',
                  active
                    ? 'bg-white/18 text-white shadow-sm ring-1 ring-white/20'
                    : 'text-green-50/90 hover:bg-white/10 hover:text-white'
                )}
              >
                <span className="flex-shrink-0">{ICON_MAP[item.icon]}</span>
                {finalLabel}
              </Link>
            );
          })}

          {role === 'Admin' && (
            <>
              <Link href="/users-roles" onClick={onClose} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-green-50/90 transition-colors hover:bg-white/10 hover:text-white">
                <Lock size={18} />
                Roles & Permissions
              </Link>
              <Link href="/reports" onClick={onClose} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-green-50/90 transition-colors hover:bg-white/10 hover:text-white">
                <FileText size={18} />
                Audit Logs
              </Link>
              <Link href="/settings" onClick={onClose} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-green-50/90 transition-colors hover:bg-white/10 hover:text-white">
                <HelpCircle size={18} />
                Support & Help
              </Link>
            </>
          )}
        </nav>

        <div className="m-3 rounded-xl border border-white/15 bg-white/12 p-4 shadow-inner shadow-white/5">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/15">
              <Shield size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-green-100">Current Role</p>
              <p className="truncate text-sm font-bold text-white">{ROLE_LABELS[role]}</p>
              <p className="text-[11px] text-green-100/80">Full system access</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-white/18"
          >
            <LogOut size={14} />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
