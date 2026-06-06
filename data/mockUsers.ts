export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
  lastLogin: string;
};

export const mockUsers: User[] = [
  { id: 'USR-001', name: 'Olumide Adeyemo', email: 'olumide.a@napaas.com', role: 'Manager', department: 'Operations', status: 'Active', lastLogin: '2024-05-30' },
  { id: 'USR-002', name: 'Chioma Nwachukwu', email: 'chioma.n@napaas.com', role: 'Supervisor', department: 'Client Services', status: 'Active', lastLogin: '2024-05-29' },
  { id: 'USR-003', name: 'Emeka Nwosu', email: 'emeka.nwosu@napaas.com', role: 'Coordinator', department: 'Field Operations', status: 'Active', lastLogin: '2024-05-30' },
  { id: 'USR-004', name: 'Biodun Olagoke', email: 'biodun.ol@napaas.com', role: 'Asset Manager', department: 'Asset Management', status: 'Active', lastLogin: '2024-05-28' },
  { id: 'USR-005', name: 'Dele Ogunbiyi', email: 'dele.og@napaas.com', role: 'Legion', department: 'Business Development', status: 'Active', lastLogin: '2024-05-27' },
  { id: 'USR-006', name: 'Adaeze Okonkwo', email: 'adaeze.okonkwo@email.com', role: 'Client', department: 'N/A', status: 'Active', lastLogin: '2024-05-30' },
  { id: 'USR-007', name: 'Hauwa Sani', email: 'hauwa.s@napaas.com', role: 'Staff HR', department: 'Human Resources', status: 'Active', lastLogin: '2024-05-30' },
  { id: 'USR-008', name: 'Super Admin', email: 'admin@napaas.com', role: 'Admin', department: 'Administration', status: 'Active', lastLogin: '2024-05-30' },
  { id: 'USR-009', name: 'Bello Aliyu', email: 'bello.al@napaas.com', role: 'Supervisor', department: 'Compliance', status: 'Active', lastLogin: '2024-05-25' },
  { id: 'USR-010', name: 'Ifeoma Ugwu', email: 'ifeoma.u@napaas.com', role: 'Staff HR', department: 'Human Resources', status: 'Inactive', lastLogin: '2024-04-15' },
];
