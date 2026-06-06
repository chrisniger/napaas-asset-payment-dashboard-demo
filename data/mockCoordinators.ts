export type Coordinator = {
  id: string;
  name: string;
  region: string;
  phone: string;
  email: string;
  assignedClients: number;
  activeAssets: number;
  pendingPayments: number;
  performanceRating: number;
  status: string;
};

export const mockCoordinators: Coordinator[] = [
  { id: 'CRD-001', name: 'Emeka Nwosu', region: 'South East', phone: '08011112222', email: 'emeka.nwosu@napaas.com', assignedClients: 6, activeAssets: 5, pendingPayments: 2, performanceRating: 4.8, status: 'Active' },
  { id: 'CRD-002', name: 'Ngozi Eze', region: 'Lagos / South West', phone: '08022223333', email: 'ngozi.eze@napaas.com', assignedClients: 5, activeAssets: 4, pendingPayments: 1, performanceRating: 4.5, status: 'Active' },
  { id: 'CRD-003', name: 'Aisha Bello', region: 'South West', phone: '08033334444', email: 'aisha.bello@napaas.com', assignedClients: 5, activeAssets: 4, pendingPayments: 2, performanceRating: 4.2, status: 'Active' },
  { id: 'CRD-004', name: 'Musa Ibrahim', region: 'North', phone: '08044445555', email: 'musa.ibrahim@napaas.com', assignedClients: 4, activeAssets: 3, pendingPayments: 1, performanceRating: 4.0, status: 'Active' },
  { id: 'CRD-005', name: 'Funke Adeniyi', region: 'North Central', phone: '08055556666', email: 'funke.adeniyi@napaas.com', assignedClients: 3, activeAssets: 2, pendingPayments: 1, performanceRating: 3.8, status: 'Active' },
  { id: 'CRD-006', name: 'Chidi Okeke', region: 'South South', phone: '08066667777', email: 'chidi.okeke@napaas.com', assignedClients: 2, activeAssets: 2, pendingPayments: 0, performanceRating: 4.3, status: 'Active' },
  { id: 'CRD-007', name: 'Zainab Lawal', region: 'North West', phone: '08077778888', email: 'zainab.lawal@napaas.com', assignedClients: 1, activeAssets: 1, pendingPayments: 1, performanceRating: 3.5, status: 'Inactive' },
  { id: 'CRD-008', name: 'Bright Enyinnaya', region: 'South East', phone: '08088889999', email: 'bright.en@napaas.com', assignedClients: 0, activeAssets: 0, pendingPayments: 0, performanceRating: 3.2, status: 'Inactive' },
  { id: 'CRD-009', name: 'Rashida Suleiman', region: 'North East', phone: '08099990000', email: 'rashida.s@napaas.com', assignedClients: 2, activeAssets: 2, pendingPayments: 0, performanceRating: 4.1, status: 'Active' },
  { id: 'CRD-010', name: 'Gideon Obi', region: 'South South', phone: '08000001111', email: 'gideon.obi@napaas.com', assignedClients: 1, activeAssets: 1, pendingPayments: 1, performanceRating: 3.9, status: 'Active' },
];
