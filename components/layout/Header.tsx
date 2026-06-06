'use client';

import { Bell, CalendarDays, ChevronDown, Menu, Search, ShieldCheck } from 'lucide-react';
import { Role, ROLE_LABELS } from '@/lib/roles';

type Props = {
  role: Role;
  pageTitle: string;
  onMenuClick: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
};

export function Header({ role, onMenuClick }: Props) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-[#f4f7f5]/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={onMenuClick}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-50 lg:hidden"
          >
            <Menu size={20} />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-xl font-black tracking-normal text-slate-950 sm:text-2xl">
              National Personal Assets Acquisition Scheme (NAPAAS)
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-500">Asset, Client & Payment Management Platform</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden min-w-[220px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 shadow-sm 2xl:flex">
            <Search size={17} />
            <span>Search clients, assets, payments...</span>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
            </span>
            <div>
              <p className="text-xs font-bold text-slate-900">System Status</p>
              <p className="text-[11px] text-slate-500">All Systems Operational</p>
            </div>
          </div>

          <div className="hidden items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm sm:flex">
            <CalendarDays size={20} className="text-slate-600" />
            <div>
              <p className="text-xs font-bold text-slate-900">May 24, 2025</p>
              <p className="text-[11px] text-slate-500">10:42 AM (WAT)</p>
            </div>
          </div>

          <button className="relative grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-50">
            <Bell size={19} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#0b7a39] text-white">
              <ShieldCheck size={18} />
            </div>
            <div className="hidden min-w-0 sm:block">
              <p className="text-sm font-bold leading-tight text-slate-900">Admin User</p>
              <p className="text-[11px] text-slate-500">{ROLE_LABELS[role]}</p>
            </div>
            <ChevronDown size={16} className="hidden text-slate-500 sm:block" />
          </div>
        </div>
      </div>
    </header>
  );
}
