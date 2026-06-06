'use client';

import { cn } from '@/lib/utils';

type BadgeVariant = 'green' | 'yellow' | 'red' | 'blue' | 'gray';

const variantClasses: Record<BadgeVariant, string> = {
  green: 'bg-green-100 text-green-800 border border-green-200',
  yellow: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
  red: 'bg-red-100 text-red-800 border border-red-200',
  blue: 'bg-blue-100 text-blue-800 border border-blue-200',
  gray: 'bg-gray-100 text-gray-700 border border-gray-200',
};

function getVariantFromStatus(status: string): BadgeVariant {
  const s = status.toLowerCase();
  if (['active', 'paid', 'completed', 'approved', 'fully paid', 'excellent'].includes(s)) return 'green';
  if (['pending', 'in progress', 'part payment', 'processing', 'assigned', 'in payment', 'payment setup', 'asset approval', 'good', 'average', 'late', 'on leave'].includes(s)) return 'yellow';
  if (['overdue', 'failed', 'suspended', 'repossessed', 'low'].includes(s)) return 'red';
  if (['new', 'available', 'new application', 'verification', 'document review'].includes(s)) return 'blue';
  return 'gray';
}

type Props = {
  label: string;
  variant?: BadgeVariant;
};

export function Badge({ label, variant }: Props) {
  const v = variant ?? getVariantFromStatus(label);
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', variantClasses[v])}>
      {label}
    </span>
  );
}
