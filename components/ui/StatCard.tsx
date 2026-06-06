import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
  color?: 'green' | 'blue' | 'yellow' | 'red' | 'purple';
};

const colorMap = {
  green: 'bg-green-100 text-green-700',
  blue: 'bg-emerald-100 text-emerald-700',
  yellow: 'bg-amber-100 text-amber-700',
  red: 'bg-red-100 text-red-700',
  purple: 'bg-lime-100 text-lime-700',
};

export function StatCard({ title, value, icon, trend, trendUp, color = 'green' }: Props) {
  return (
    <div className="relative flex min-h-[110px] items-center gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
      <div className={cn('absolute left-0 top-0 h-full w-1', color === 'yellow' ? 'bg-amber-500' : color === 'red' ? 'bg-red-500' : 'bg-[#0b7a39]')} />
      <div className={cn('grid h-12 w-12 flex-shrink-0 place-items-center rounded-full', colorMap[color])}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-600">{title}</p>
        <p className="mt-1 truncate text-xl font-black text-slate-950 2xl:text-2xl">{value}</p>
        {trend && (
          <p className={cn('mt-1 text-xs font-semibold', trendUp ? 'text-green-600' : 'text-red-500')}>
            {trendUp ? '↑' : '↓'} {trend}
          </p>
        )}
      </div>
    </div>
  );
}
