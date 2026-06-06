export type Client = {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  coordinator: string;
  assetPlan: string;
  paymentStatus: string;
  onboardingStatus: string;
  dateCreated: string;
};

export const mockClients: Client[] = [
  { id: 'CLT-001', name: 'Adaeze Okonkwo', phone: '08012345678', email: 'adaeze.okonkwo@email.com', location: 'Lagos, Nigeria', coordinator: 'Emeka Nwosu', assetPlan: 'Motorcycle', paymentStatus: 'Paid', onboardingStatus: 'Active Client', dateCreated: '2024-01-15' },
  { id: 'CLT-002', name: 'Babatunde Fashola', phone: '08023456789', email: 'babatunde.f@email.com', location: 'Abuja, FCT', coordinator: 'Ngozi Eze', assetPlan: 'Tricycle', paymentStatus: 'Part Payment', onboardingStatus: 'Payment Setup', dateCreated: '2024-02-03' },
  { id: 'CLT-003', name: 'Chidinma Obi', phone: '08034567890', email: 'chidinma.obi@email.com', location: 'Enugu, Nigeria', coordinator: 'Emeka Nwosu', assetPlan: 'Generator', paymentStatus: 'Pending', onboardingStatus: 'Document Review', dateCreated: '2024-02-18' },
  { id: 'CLT-004', name: 'Damilola Adeleke', phone: '08045678901', email: 'damilola.a@email.com', location: 'Ibadan, Oyo', coordinator: 'Aisha Bello', assetPlan: 'Vehicle', paymentStatus: 'Overdue', onboardingStatus: 'Active Client', dateCreated: '2023-11-22' },
  { id: 'CLT-005', name: 'Emeka Chukwu', phone: '08056789012', email: 'emeka.chukwu@email.com', location: 'Onitsha, Anambra', coordinator: 'Ngozi Eze', assetPlan: 'Motorcycle', paymentStatus: 'Paid', onboardingStatus: 'Active Client', dateCreated: '2023-12-05' },
  { id: 'CLT-006', name: 'Fatima Abdullahi', phone: '08067890123', email: 'fatima.ab@email.com', location: 'Kano, Nigeria', coordinator: 'Musa Ibrahim', assetPlan: 'Business Tools', paymentStatus: 'Pending', onboardingStatus: 'Verification', dateCreated: '2024-03-10' },
  { id: 'CLT-007', name: 'Gbenga Afolabi', phone: '08078901234', email: 'gbenga.af@email.com', location: 'Abeokuta, Ogun', coordinator: 'Aisha Bello', assetPlan: 'Tricycle', paymentStatus: 'Part Payment', onboardingStatus: 'Active Client', dateCreated: '2024-01-28' },
  { id: 'CLT-008', name: 'Halima Yusuf', phone: '08089012345', email: 'halima.yusuf@email.com', location: 'Kaduna, Nigeria', coordinator: 'Musa Ibrahim', assetPlan: 'Generator', paymentStatus: 'Paid', onboardingStatus: 'Active Client', dateCreated: '2023-10-14' },
  { id: 'CLT-009', name: 'Ifeanyi Okafor', phone: '08090123456', email: 'ifeanyi.ok@email.com', location: 'Owerri, Imo', coordinator: 'Emeka Nwosu', assetPlan: 'Equipment', paymentStatus: 'Overdue', onboardingStatus: 'Active Client', dateCreated: '2023-09-30' },
  { id: 'CLT-010', name: 'Jumoke Adeyemi', phone: '08001234567', email: 'jumoke.ad@email.com', location: 'Lagos, Nigeria', coordinator: 'Ngozi Eze', assetPlan: 'Vehicle', paymentStatus: 'Paid', onboardingStatus: 'Active Client', dateCreated: '2024-04-02' },
  { id: 'CLT-011', name: 'Kelechi Nnaji', phone: '08011234567', email: 'kelechi.nn@email.com', location: 'Port Harcourt, Rivers', coordinator: 'Emeka Nwosu', assetPlan: 'Motorcycle', paymentStatus: 'Pending', onboardingStatus: 'New Application', dateCreated: '2024-05-08' },
  { id: 'CLT-012', name: 'Lami Danladi', phone: '08022345678', email: 'lami.dan@email.com', location: 'Jos, Plateau', coordinator: 'Musa Ibrahim', assetPlan: 'Business Tools', paymentStatus: 'Part Payment', onboardingStatus: 'Asset Approval', dateCreated: '2024-03-25' },
  { id: 'CLT-013', name: 'Maryam Garba', phone: '08033456789', email: 'maryam.ga@email.com', location: 'Sokoto, Nigeria', coordinator: 'Musa Ibrahim', assetPlan: 'Generator', paymentStatus: 'Paid', onboardingStatus: 'Active Client', dateCreated: '2023-08-17' },
  { id: 'CLT-014', name: 'Nnamdi Osei', phone: '08044567890', email: 'nnamdi.os@email.com', location: 'Asaba, Delta', coordinator: 'Aisha Bello', assetPlan: 'Vehicle', paymentStatus: 'Overdue', onboardingStatus: 'Active Client', dateCreated: '2023-07-11' },
  { id: 'CLT-015', name: 'Oluwaseun Badmus', phone: '08055678901', email: 'oluwaseun.b@email.com', location: 'Osogbo, Osun', coordinator: 'Ngozi Eze', assetPlan: 'Tricycle', paymentStatus: 'Paid', onboardingStatus: 'Active Client', dateCreated: '2024-02-14' },
  { id: 'CLT-016', name: 'Patience Ekwueme', phone: '08066789012', email: 'patience.ek@email.com', location: 'Calabar, Cross River', coordinator: 'Emeka Nwosu', assetPlan: 'Equipment', paymentStatus: 'Pending', onboardingStatus: 'Document Review', dateCreated: '2024-04-19' },
  { id: 'CLT-017', name: 'Quadri Azeez', phone: '08077890123', email: 'quadri.az@email.com', location: 'Ilorin, Kwara', coordinator: 'Aisha Bello', assetPlan: 'Motorcycle', paymentStatus: 'Part Payment', onboardingStatus: 'Payment Setup', dateCreated: '2024-05-01' },
  { id: 'CLT-018', name: 'Rachael Amadi', phone: '08088901234', email: 'rachael.am@email.com', location: 'Uyo, Akwa Ibom', coordinator: 'Ngozi Eze', assetPlan: 'Business Tools', paymentStatus: 'Paid', onboardingStatus: 'Active Client', dateCreated: '2023-11-08' },
  { id: 'CLT-019', name: 'Segun Omotosho', phone: '08099012345', email: 'segun.om@email.com', location: 'Akure, Ondo', coordinator: 'Aisha Bello', assetPlan: 'Generator', paymentStatus: 'Failed', onboardingStatus: 'Verification', dateCreated: '2024-04-30' },
  { id: 'CLT-020', name: 'Tolu Adeyinka', phone: '08000123456', email: 'tolu.ad@email.com', location: 'Benin City, Edo', coordinator: 'Emeka Nwosu', assetPlan: 'Vehicle', paymentStatus: 'Paid', onboardingStatus: 'Active Client', dateCreated: '2023-06-20' },
];
