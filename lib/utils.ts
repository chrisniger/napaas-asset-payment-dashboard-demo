export function formatNaira(amount: number): string {
  return `\u20A6${amount.toLocaleString('en-NG')}`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getStatusColor(status: string): string {
  const s = status.toLowerCase();
  if (['active', 'paid', 'completed', 'approved', 'fully paid'].includes(s)) return 'green';
  if (['pending', 'in progress', 'part payment', 'processing', 'assigned'].includes(s)) return 'yellow';
  if (['overdue', 'failed', 'suspended', 'repossessed'].includes(s)) return 'red';
  if (['new', 'available', 'new application'].includes(s)) return 'blue';
  return 'gray';
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
