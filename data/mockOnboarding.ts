export type OnboardingRecord = {
  id: string;
  clientName: string;
  coordinator: string;
  assetPlan: string;
  stage: string;
  kycComplete: boolean;
  docsSubmitted: number;
  docsRequired: number;
  dateStarted: string;
};

export const mockOnboarding: OnboardingRecord[] = [
  { id: 'ONB-001', clientName: 'Adaeze Okonkwo', coordinator: 'Emeka Nwosu', assetPlan: 'Motorcycle', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2024-01-08' },
  { id: 'ONB-002', clientName: 'Babatunde Fashola', coordinator: 'Ngozi Eze', assetPlan: 'Tricycle', stage: 'Payment Setup', kycComplete: true, docsSubmitted: 4, docsRequired: 5, dateStarted: '2024-01-25' },
  { id: 'ONB-003', clientName: 'Chidinma Obi', coordinator: 'Emeka Nwosu', assetPlan: 'Generator', stage: 'Document Review', kycComplete: false, docsSubmitted: 2, docsRequired: 5, dateStarted: '2024-02-10' },
  { id: 'ONB-004', clientName: 'Damilola Adeleke', coordinator: 'Aisha Bello', assetPlan: 'Vehicle', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2023-11-15' },
  { id: 'ONB-005', clientName: 'Emeka Chukwu', coordinator: 'Ngozi Eze', assetPlan: 'Motorcycle', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2023-11-28' },
  { id: 'ONB-006', clientName: 'Fatima Abdullahi', coordinator: 'Musa Ibrahim', assetPlan: 'Business Tools', stage: 'Verification', kycComplete: false, docsSubmitted: 1, docsRequired: 5, dateStarted: '2024-03-05' },
  { id: 'ONB-007', clientName: 'Gbenga Afolabi', coordinator: 'Aisha Bello', assetPlan: 'Tricycle', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2024-01-20' },
  { id: 'ONB-008', clientName: 'Halima Yusuf', coordinator: 'Musa Ibrahim', assetPlan: 'Generator', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2023-10-08' },
  { id: 'ONB-009', clientName: 'Ifeanyi Okafor', coordinator: 'Emeka Nwosu', assetPlan: 'Equipment', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2023-09-22' },
  { id: 'ONB-010', clientName: 'Jumoke Adeyemi', coordinator: 'Ngozi Eze', assetPlan: 'Vehicle', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2024-03-25' },
  { id: 'ONB-011', clientName: 'Kelechi Nnaji', coordinator: 'Emeka Nwosu', assetPlan: 'Motorcycle', stage: 'New Application', kycComplete: false, docsSubmitted: 0, docsRequired: 5, dateStarted: '2024-05-06' },
  { id: 'ONB-012', clientName: 'Lami Danladi', coordinator: 'Musa Ibrahim', assetPlan: 'Business Tools', stage: 'Asset Approval', kycComplete: true, docsSubmitted: 4, docsRequired: 5, dateStarted: '2024-03-20' },
  { id: 'ONB-013', clientName: 'Maryam Garba', coordinator: 'Musa Ibrahim', assetPlan: 'Generator', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2023-08-10' },
  { id: 'ONB-014', clientName: 'Nnamdi Osei', coordinator: 'Aisha Bello', assetPlan: 'Vehicle', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2023-07-05' },
  { id: 'ONB-015', clientName: 'Oluwaseun Badmus', coordinator: 'Ngozi Eze', assetPlan: 'Tricycle', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2024-02-08' },
  { id: 'ONB-016', clientName: 'Patience Ekwueme', coordinator: 'Emeka Nwosu', assetPlan: 'Equipment', stage: 'Document Review', kycComplete: false, docsSubmitted: 2, docsRequired: 5, dateStarted: '2024-04-14' },
  { id: 'ONB-017', clientName: 'Quadri Azeez', coordinator: 'Aisha Bello', assetPlan: 'Motorcycle', stage: 'Payment Setup', kycComplete: true, docsSubmitted: 4, docsRequired: 5, dateStarted: '2024-04-25' },
  { id: 'ONB-018', clientName: 'Rachael Amadi', coordinator: 'Ngozi Eze', assetPlan: 'Business Tools', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2023-11-02' },
  { id: 'ONB-019', clientName: 'Segun Omotosho', coordinator: 'Aisha Bello', assetPlan: 'Generator', stage: 'Verification', kycComplete: false, docsSubmitted: 1, docsRequired: 5, dateStarted: '2024-04-25' },
  { id: 'ONB-020', clientName: 'Tolu Adeyinka', coordinator: 'Emeka Nwosu', assetPlan: 'Vehicle', stage: 'Active Client', kycComplete: true, docsSubmitted: 5, docsRequired: 5, dateStarted: '2023-06-14' },
];
