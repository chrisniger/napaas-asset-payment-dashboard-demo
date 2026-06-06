export type Document = {
  id: string;
  clientName: string;
  documentType: string;
  relatedAsset: string;
  uploadedBy: string;
  status: string;
  uploadDate: string;
};

export const mockDocuments: Document[] = [
  { id: 'DOC-001', clientName: 'Adaeze Okonkwo', documentType: 'Application Form', relatedAsset: 'AST-001', uploadedBy: 'Emeka Nwosu', status: 'Approved', uploadDate: '2024-01-10' },
  { id: 'DOC-002', clientName: 'Babatunde Fashola', documentType: 'ID Document', relatedAsset: 'AST-002', uploadedBy: 'Ngozi Eze', status: 'Approved', uploadDate: '2024-01-28' },
  { id: 'DOC-003', clientName: 'Chidinma Obi', documentType: 'Agreement', relatedAsset: 'AST-003', uploadedBy: 'Emeka Nwosu', status: 'Pending', uploadDate: '2024-02-14' },
  { id: 'DOC-004', clientName: 'Damilola Adeleke', documentType: 'Payment Receipt', relatedAsset: 'AST-004', uploadedBy: 'Aisha Bello', status: 'Approved', uploadDate: '2023-11-25' },
  { id: 'DOC-005', clientName: 'Emeka Chukwu', documentType: 'Asset Document', relatedAsset: 'AST-005', uploadedBy: 'Ngozi Eze', status: 'Approved', uploadDate: '2023-12-01' },
  { id: 'DOC-006', clientName: 'Fatima Abdullahi', documentType: 'Application Form', relatedAsset: 'AST-006', uploadedBy: 'Musa Ibrahim', status: 'Pending', uploadDate: '2024-03-08' },
  { id: 'DOC-007', clientName: 'Gbenga Afolabi', documentType: 'Agreement', relatedAsset: 'AST-007', uploadedBy: 'Aisha Bello', status: 'Approved', uploadDate: '2024-01-20' },
  { id: 'DOC-008', clientName: 'Halima Yusuf', documentType: 'ID Document', relatedAsset: 'AST-008', uploadedBy: 'Musa Ibrahim', status: 'Approved', uploadDate: '2023-10-10' },
  { id: 'DOC-009', clientName: 'Ifeanyi Okafor', documentType: 'Payment Receipt', relatedAsset: 'AST-009', uploadedBy: 'Emeka Nwosu', status: 'Pending', uploadDate: '2023-09-25' },
  { id: 'DOC-010', clientName: 'Jumoke Adeyemi', documentType: 'Asset Document', relatedAsset: 'AST-010', uploadedBy: 'Ngozi Eze', status: 'Approved', uploadDate: '2024-03-30' },
  { id: 'DOC-011', clientName: 'Kelechi Nnaji', documentType: 'Application Form', relatedAsset: 'AST-011', uploadedBy: 'Emeka Nwosu', status: 'Pending', uploadDate: '2024-05-06' },
  { id: 'DOC-012', clientName: 'Lami Danladi', documentType: 'Agreement', relatedAsset: 'AST-012', uploadedBy: 'Musa Ibrahim', status: 'Pending', uploadDate: '2024-03-22' },
  { id: 'DOC-013', clientName: 'Maryam Garba', documentType: 'Coordinator Report', relatedAsset: 'AST-013', uploadedBy: 'Musa Ibrahim', status: 'Approved', uploadDate: '2023-08-12' },
  { id: 'DOC-014', clientName: 'Nnamdi Osei', documentType: 'Partner Document', relatedAsset: 'AST-014', uploadedBy: 'Aisha Bello', status: 'Approved', uploadDate: '2023-07-08' },
  { id: 'DOC-015', clientName: 'Oluwaseun Badmus', documentType: 'Payment Receipt', relatedAsset: 'AST-015', uploadedBy: 'Ngozi Eze', status: 'Approved', uploadDate: '2024-02-12' },
];
