export type Payment = {
  id: string;
  clientName: string;
  assetId: string;
  amountPaid: number;
  totalAmount: number;
  balance: number;
  method: string;
  status: string;
  dueDate: string;
  datePaid: string;
};

export const mockPayments: Payment[] = [
  { id: 'PAY-001', clientName: 'Adaeze Okonkwo', assetId: 'AST-001', amountPaid: 450000, totalAmount: 450000, balance: 0, method: 'Bank Transfer', status: 'Paid', dueDate: '2024-01-31', datePaid: '2024-01-28' },
  { id: 'PAY-002', clientName: 'Babatunde Fashola', assetId: 'AST-002', amountPaid: 340000, totalAmount: 850000, balance: 510000, method: 'Mobile Money', status: 'Part Payment', dueDate: '2024-03-01', datePaid: '2024-02-25' },
  { id: 'PAY-003', clientName: 'Chidinma Obi', assetId: 'AST-003', amountPaid: 0, totalAmount: 380000, balance: 380000, method: 'Pending', status: 'Pending', dueDate: '2024-03-15', datePaid: '' },
  { id: 'PAY-004', clientName: 'Damilola Adeleke', assetId: 'AST-004', amountPaid: 2550000, totalAmount: 8500000, balance: 5950000, method: 'Bank Transfer', status: 'Overdue', dueDate: '2024-01-22', datePaid: '2023-12-22' },
  { id: 'PAY-005', clientName: 'Emeka Chukwu', assetId: 'AST-005', amountPaid: 320000, totalAmount: 320000, balance: 0, method: 'Cash', status: 'Paid', dueDate: '2024-01-05', datePaid: '2023-12-30' },
  { id: 'PAY-006', clientName: 'Fatima Abdullahi', assetId: 'AST-006', amountPaid: 0, totalAmount: 250000, balance: 250000, method: 'Pending', status: 'Pending', dueDate: '2024-04-10', datePaid: '' },
  { id: 'PAY-007', clientName: 'Gbenga Afolabi', assetId: 'AST-007', amountPaid: 390000, totalAmount: 780000, balance: 390000, method: 'POS', status: 'Part Payment', dueDate: '2024-03-28', datePaid: '2024-02-15' },
  { id: 'PAY-008', clientName: 'Halima Yusuf', assetId: 'AST-008', amountPaid: 220000, totalAmount: 220000, balance: 0, method: 'Bank Transfer', status: 'Paid', dueDate: '2023-11-14', datePaid: '2023-11-10' },
  { id: 'PAY-009', clientName: 'Ifeanyi Okafor', assetId: 'AST-009', amountPaid: 110000, totalAmount: 550000, balance: 440000, method: 'Mobile Money', status: 'Overdue', dueDate: '2024-01-30', datePaid: '2023-11-15' },
  { id: 'PAY-010', clientName: 'Jumoke Adeyemi', assetId: 'AST-010', amountPaid: 12000000, totalAmount: 12000000, balance: 0, method: 'Bank Transfer', status: 'Paid', dueDate: '2024-05-02', datePaid: '2024-04-28' },
  { id: 'PAY-011', clientName: 'Kelechi Nnaji', assetId: 'AST-011', amountPaid: 0, totalAmount: 280000, balance: 280000, method: 'Pending', status: 'Pending', dueDate: '2024-06-08', datePaid: '' },
  { id: 'PAY-012', clientName: 'Lami Danladi', assetId: 'AST-012', amountPaid: 90000, totalAmount: 180000, balance: 90000, method: 'POS', status: 'Part Payment', dueDate: '2024-05-25', datePaid: '2024-04-20' },
  { id: 'PAY-013', clientName: 'Maryam Garba', assetId: 'AST-013', amountPaid: 310000, totalAmount: 310000, balance: 0, method: 'Cash', status: 'Paid', dueDate: '2023-09-17', datePaid: '2023-09-10' },
  { id: 'PAY-014', clientName: 'Nnamdi Osei', assetId: 'AST-014', amountPaid: 2100000, totalAmount: 10500000, balance: 8400000, method: 'Bank Transfer', status: 'Overdue', dueDate: '2023-12-11', datePaid: '2023-10-05' },
  { id: 'PAY-015', clientName: 'Oluwaseun Badmus', assetId: 'AST-015', amountPaid: 820000, totalAmount: 820000, balance: 0, method: 'Mobile Money', status: 'Paid', dueDate: '2024-03-14', datePaid: '2024-03-10' },
  { id: 'PAY-016', clientName: 'Patience Ekwueme', assetId: 'AST-016', amountPaid: 0, totalAmount: 420000, balance: 420000, method: 'Pending', status: 'Pending', dueDate: '2024-05-19', datePaid: '' },
  { id: 'PAY-017', clientName: 'Quadri Azeez', assetId: 'AST-017', amountPaid: 130000, totalAmount: 260000, balance: 130000, method: 'POS', status: 'Part Payment', dueDate: '2024-06-01', datePaid: '2024-05-10' },
  { id: 'PAY-018', clientName: 'Rachael Amadi', assetId: 'AST-018', amountPaid: 350000, totalAmount: 350000, balance: 0, method: 'Bank Transfer', status: 'Paid', dueDate: '2023-12-08', datePaid: '2023-12-01' },
  { id: 'PAY-019', clientName: 'Segun Omotosho', assetId: 'AST-019', amountPaid: 0, totalAmount: 480000, balance: 480000, method: 'Failed', status: 'Failed', dueDate: '2024-05-30', datePaid: '' },
  { id: 'PAY-020', clientName: 'Tolu Adeyinka', assetId: 'AST-020', amountPaid: 18000000, totalAmount: 18000000, balance: 0, method: 'Bank Transfer', status: 'Paid', dueDate: '2023-07-20', datePaid: '2023-07-15' },
];
