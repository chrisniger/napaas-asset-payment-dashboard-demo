export type Asset = {
  id: string;
  name: string;
  category: string;
  assignedClient: string;
  value: number;
  amountPaid: number;
  status: string;
  dateAssigned: string;
};

export const mockAssets: Asset[] = [
  { id: 'AST-001', name: 'Honda CB 150R Motorcycle', category: 'Motorcycles', assignedClient: 'Adaeze Okonkwo', value: 450000, amountPaid: 450000, status: 'Fully Paid', dateAssigned: '2024-01-15' },
  { id: 'AST-002', name: 'Keke Napep Tricycle (Blue)', category: 'Tricycles', assignedClient: 'Babatunde Fashola', value: 850000, amountPaid: 340000, status: 'In Payment', dateAssigned: '2024-02-03' },
  { id: 'AST-003', name: 'Sumec Firman Generator 10KVA', category: 'Generators', assignedClient: 'Chidinma Obi', value: 380000, amountPaid: 0, status: 'Assigned', dateAssigned: '2024-02-18' },
  { id: 'AST-004', name: 'Toyota Corolla 2018', category: 'Vehicles', assignedClient: 'Damilola Adeleke', value: 8500000, amountPaid: 2550000, status: 'Overdue', dateAssigned: '2023-11-22' },
  { id: 'AST-005', name: 'Bajaj Boxer Motorcycle', category: 'Motorcycles', assignedClient: 'Emeka Chukwu', value: 320000, amountPaid: 320000, status: 'Fully Paid', dateAssigned: '2023-12-05' },
  { id: 'AST-006', name: 'Sewing Machine Industrial Set', category: 'Business Tools', assignedClient: 'Fatima Abdullahi', value: 250000, amountPaid: 0, status: 'Assigned', dateAssigned: '2024-03-10' },
  { id: 'AST-007', name: 'Keke Napep Tricycle (Yellow)', category: 'Tricycles', assignedClient: 'Gbenga Afolabi', value: 780000, amountPaid: 390000, status: 'In Payment', dateAssigned: '2024-01-28' },
  { id: 'AST-008', name: 'Tiger Generator 5KVA', category: 'Generators', assignedClient: 'Halima Yusuf', value: 220000, amountPaid: 220000, status: 'Fully Paid', dateAssigned: '2023-10-14' },
  { id: 'AST-009', name: 'Grinding Machine (Industrial)', category: 'Equipment', assignedClient: 'Ifeanyi Okafor', value: 550000, amountPaid: 110000, status: 'Overdue', dateAssigned: '2023-09-30' },
  { id: 'AST-010', name: 'Toyota Camry 2020', category: 'Vehicles', assignedClient: 'Jumoke Adeyemi', value: 12000000, amountPaid: 12000000, status: 'Fully Paid', dateAssigned: '2024-04-02' },
  { id: 'AST-011', name: 'Sinoki Motorcycle 150CC', category: 'Motorcycles', assignedClient: 'Kelechi Nnaji', value: 280000, amountPaid: 0, status: 'Available', dateAssigned: '2024-05-08' },
  { id: 'AST-012', name: 'Hairdressing Equipment Set', category: 'Business Tools', assignedClient: 'Lami Danladi', value: 180000, amountPaid: 90000, status: 'In Payment', dateAssigned: '2024-03-25' },
  { id: 'AST-013', name: 'Elepaq Generator 7.5KVA', category: 'Generators', assignedClient: 'Maryam Garba', value: 310000, amountPaid: 310000, status: 'Fully Paid', dateAssigned: '2023-08-17' },
  { id: 'AST-014', name: 'Honda Accord 2019', category: 'Vehicles', assignedClient: 'Nnamdi Osei', value: 10500000, amountPaid: 2100000, status: 'Overdue', dateAssigned: '2023-07-11' },
  { id: 'AST-015', name: 'Daylong Tricycle', category: 'Tricycles', assignedClient: 'Oluwaseun Badmus', value: 820000, amountPaid: 820000, status: 'Fully Paid', dateAssigned: '2024-02-14' },
  { id: 'AST-016', name: 'Welding Machine Set', category: 'Equipment', assignedClient: 'Patience Ekwueme', value: 420000, amountPaid: 0, status: 'Assigned', dateAssigned: '2024-04-19' },
  { id: 'AST-017', name: 'Jincheng Motorcycle 125CC', category: 'Motorcycles', assignedClient: 'Quadri Azeez', value: 260000, amountPaid: 130000, status: 'In Payment', dateAssigned: '2024-05-01' },
  { id: 'AST-018', name: 'Catering Equipment Set', category: 'Business Tools', assignedClient: 'Rachael Amadi', value: 350000, amountPaid: 350000, status: 'Fully Paid', dateAssigned: '2023-11-08' },
  { id: 'AST-019', name: 'Mikano Generator 10KVA', category: 'Generators', assignedClient: 'Segun Omotosho', value: 480000, amountPaid: 0, status: 'Maintenance', dateAssigned: '2024-04-30' },
  { id: 'AST-020', name: 'Ford Ranger Pickup 2021', category: 'Vehicles', assignedClient: 'Tolu Adeyinka', value: 18000000, amountPaid: 18000000, status: 'Fully Paid', dateAssigned: '2023-06-20' },
];
