export type Partner = {
  id: string;
  name: string;
  organization: string;
  phone: string;
  email: string;
  clientsReferred: number;
  activeAssets: number;
  performanceStatus: string;
  dateJoined: string;
};

export const mockPartners: Partner[] = [
  { id: 'PTR-001', name: 'Chukwuemeka Obiora', organization: 'Obiora Enterprises', phone: '08012345670', email: 'c.obiora@oe.com', clientsReferred: 14, activeAssets: 10, performanceStatus: 'Excellent', dateJoined: '2023-01-10' },
  { id: 'PTR-002', name: 'Binta Usman', organization: 'Usman Holdings', phone: '08023456780', email: 'binta.u@uh.com', clientsReferred: 9, activeAssets: 7, performanceStatus: 'Good', dateJoined: '2023-03-22' },
  { id: 'PTR-003', name: 'Adewale Coker', organization: 'Coker & Co', phone: '08034567800', email: 'adewale.c@cc.com', clientsReferred: 6, activeAssets: 5, performanceStatus: 'Good', dateJoined: '2023-06-14' },
  { id: 'PTR-004', name: 'Hadiza Musa', organization: 'Musa Ventures', phone: '08045678900', email: 'hadiza.m@mv.com', clientsReferred: 3, activeAssets: 2, performanceStatus: 'Average', dateJoined: '2023-08-05' },
  { id: 'PTR-005', name: 'Obinna Nwofor', organization: 'Nwofor Solutions', phone: '08056789000', email: 'obinna.n@ns.com', clientsReferred: 18, activeAssets: 13, performanceStatus: 'Excellent', dateJoined: '2022-11-18' },
  { id: 'PTR-006', name: 'Yetunde Bamgboye', organization: 'Bamgboye Group', phone: '08067890100', email: 'yetunde.b@bg.com', clientsReferred: 7, activeAssets: 6, performanceStatus: 'Good', dateJoined: '2023-09-30' },
  { id: 'PTR-007', name: 'Salisu Garba', organization: 'Garba Associates', phone: '08078901200', email: 'salisu.g@ga.com', clientsReferred: 2, activeAssets: 1, performanceStatus: 'Low', dateJoined: '2024-01-15' },
  { id: 'PTR-008', name: 'Ngozi Nkemdirim', organization: 'Nkemdirim & Partners', phone: '08089012300', email: 'ngozi.nk@np.com', clientsReferred: 11, activeAssets: 9, performanceStatus: 'Excellent', dateJoined: '2023-02-07' },
  { id: 'PTR-009', name: 'Tosin Ogunyemi', organization: 'Ogunyemi Consulting', phone: '08090123400', email: 'tosin.og@oc.com', clientsReferred: 5, activeAssets: 4, performanceStatus: 'Average', dateJoined: '2023-10-20' },
  { id: 'PTR-010', name: 'Amina Dikko', organization: 'Dikko Enterprises', phone: '08001234500', email: 'amina.d@de.com', clientsReferred: 8, activeAssets: 6, performanceStatus: 'Good', dateJoined: '2023-05-12' },
];
