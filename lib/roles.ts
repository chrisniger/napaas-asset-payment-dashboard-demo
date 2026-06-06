export type Role =
  | 'Admin'
  | 'Manager'
  | 'Supervisor'
  | 'Coordinator'
  | 'AssetManager'
  | 'Legion'
  | 'Client'
  | 'StaffHR';

export const ROLES: Role[] = [
  'Admin',
  'Manager',
  'Supervisor',
  'Coordinator',
  'AssetManager',
  'Legion',
  'Client',
  'StaffHR',
];

export const ROLE_LABELS: Record<Role, string> = {
  Admin: 'Admin / Super Admin',
  Manager: 'Manager',
  Supervisor: 'Supervisor',
  Coordinator: 'Coordinator',
  AssetManager: 'Asset Manager',
  Legion: 'Legion',
  Client: 'Client',
  StaffHR: 'Staff HR',
};

export type NavItem = {
  label: string;
  href: string;
  icon: string;
};

export const ALL_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Clients', href: '/clients', icon: 'Users' },
  { label: 'Assets', href: '/assets', icon: 'Package' },
  { label: 'Payments', href: '/payments', icon: 'CreditCard' },
  { label: 'Partners', href: '/partners', icon: 'Handshake' },
  { label: 'Coordinators', href: '/coordinators', icon: 'UserCheck' },
  { label: 'Onboarding', href: '/onboarding', icon: 'ClipboardList' },
  { label: 'Documents', href: '/documents', icon: 'FileText' },
  { label: 'Reports', href: '/reports', icon: 'BarChart2' },
  { label: 'Staff HR', href: '/staff-hr', icon: 'Briefcase' },
  { label: 'Users & Roles', href: '/users-roles', icon: 'ShieldCheck' },
  { label: 'Settings', href: '/settings', icon: 'Settings' },
];

export const ROLE_NAV: Record<Role, string[]> = {
  Admin: [
    '/dashboard', '/clients', '/assets', '/payments', '/partners',
    '/coordinators', '/onboarding', '/documents', '/reports',
    '/staff-hr', '/users-roles', '/settings',
  ],
  Manager: [
    '/dashboard', '/clients', '/assets', '/payments', '/partners',
    '/coordinators', '/onboarding', '/documents', '/reports', '/staff-hr',
  ],
  Supervisor: [
    '/dashboard', '/clients', '/assets', '/payments',
    '/coordinators', '/onboarding', '/reports',
  ],
  Coordinator: [
    '/dashboard', '/clients', '/assets', '/payments', '/onboarding', '/documents',
  ],
  AssetManager: [
    '/dashboard', '/assets', '/clients', '/payments', '/documents', '/reports',
  ],
  Legion: [
    '/dashboard', '/clients', '/onboarding', '/documents', '/reports',
  ],
  Client: [
    '/dashboard', '/assets', '/payments', '/documents', '/settings',
  ],
  StaffHR: [
    '/dashboard', '/staff-hr', '/reports', '/documents', '/settings',
  ],
};

export function getNavForRole(role: Role): NavItem[] {
  const allowed = ROLE_NAV[role];
  return ALL_NAV_ITEMS.filter((item) => allowed.includes(item.href));
}
