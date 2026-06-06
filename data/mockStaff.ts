export type Staff = {
  id: string;
  name: string;
  role: string;
  department: string;
  phone: string;
  email: string;
  status: string;
  attendanceStatus: string;
  dateJoined: string;
};

export const mockStaff: Staff[] = [
  { id: 'STF-001', name: 'Olumide Adeyemo', role: 'Manager', department: 'Operations', phone: '08011100001', email: 'olumide.a@napaas.com', status: 'Active', attendanceStatus: 'Present', dateJoined: '2021-03-15' },
  { id: 'STF-002', name: 'Chioma Nwachukwu', role: 'Supervisor', department: 'Client Services', phone: '08022200002', email: 'chioma.n@napaas.com', status: 'Active', attendanceStatus: 'Present', dateJoined: '2021-07-22' },
  { id: 'STF-003', name: 'Emeka Nwosu', role: 'Coordinator', department: 'Field Operations', phone: '08011112222', email: 'emeka.nwosu@napaas.com', status: 'Active', attendanceStatus: 'Present', dateJoined: '2022-01-10' },
  { id: 'STF-004', name: 'Ngozi Eze', role: 'Coordinator', department: 'Field Operations', phone: '08022223333', email: 'ngozi.eze@napaas.com', status: 'Active', attendanceStatus: 'Present', dateJoined: '2022-03-18' },
  { id: 'STF-005', name: 'Aisha Bello', role: 'Coordinator', department: 'Field Operations', phone: '08033334444', email: 'aisha.bello@napaas.com', status: 'Active', attendanceStatus: 'Late', dateJoined: '2022-06-05' },
  { id: 'STF-006', name: 'Musa Ibrahim', role: 'Coordinator', department: 'Field Operations', phone: '08044445555', email: 'musa.ibrahim@napaas.com', status: 'Active', attendanceStatus: 'Present', dateJoined: '2022-08-12' },
  { id: 'STF-007', name: 'Biodun Olagoke', role: 'Asset Manager', department: 'Asset Management', phone: '08055500007', email: 'biodun.ol@napaas.com', status: 'Active', attendanceStatus: 'Present', dateJoined: '2021-11-25' },
  { id: 'STF-008', name: 'Hauwa Sani', role: 'Staff HR', department: 'Human Resources', phone: '08066600008', email: 'hauwa.s@napaas.com', status: 'Active', attendanceStatus: 'Present', dateJoined: '2020-09-08' },
  { id: 'STF-009', name: 'Dele Ogunbiyi', role: 'Legion', department: 'Business Development', phone: '08077700009', email: 'dele.og@napaas.com', status: 'Active', attendanceStatus: 'Absent', dateJoined: '2023-02-14' },
  { id: 'STF-010', name: 'Amaka Okafor', role: 'Legion', department: 'Business Development', phone: '08088800010', email: 'amaka.ok@napaas.com', status: 'Active', attendanceStatus: 'Present', dateJoined: '2023-04-20' },
  { id: 'STF-011', name: 'Bello Aliyu', role: 'Supervisor', department: 'Compliance', phone: '08099900011', email: 'bello.al@napaas.com', status: 'Active', attendanceStatus: 'Present', dateJoined: '2022-10-03' },
  { id: 'STF-012', name: 'Ifeoma Ugwu', role: 'Staff HR', department: 'Human Resources', phone: '08000000012', email: 'ifeoma.u@napaas.com', status: 'Inactive', attendanceStatus: 'On Leave', dateJoined: '2021-05-17' },
];
