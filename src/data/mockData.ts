import type { 
  Patient, Appointment, Invoice, InventoryItem, User, DashboardStats, Hospital, 
  Medicine, Prescription, LabTest, RadiologyScan 
} from '@/types';

export const hospitals: Hospital[] = [
  {
    id: 'HOSP001',
    name: 'Boston General Urology Center',
    address: '123 Medical Center Drive, Boston, MA 02101',
    phone: '(617) 555-0100',
    email: 'info@bostonurology.com',
    color: '#0d9488',
    departments: ['Urology', 'Nephrology', 'Andrology', 'Pharmacy', 'Laboratory', 'Radiology'],
    status: 'Active'
  },
  {
    id: 'HOSP002',
    name: 'Cambridge Urology Institute',
    address: '456 University Avenue, Cambridge, MA 02138',
    phone: '(617) 555-0200',
    email: 'contact@cambridgeurology.org',
    color: '#3b82f6',
    departments: ['Urology', 'Oncology', 'Pediatric Urology', 'Pharmacy', 'Laboratory', 'Radiology'],
    status: 'Active'
  },
  {
    id: 'HOSP003',
    name: 'Harvard Medical Urology',
    address: '789 Longwood Avenue, Boston, MA 02115',
    phone: '(617) 555-0300',
    email: 'appointments@harvardurology.edu',
    color: '#8b5cf6',
    departments: ['Urology', 'Research', 'Robotic Surgery', 'Pharmacy', 'Laboratory', 'Radiology'],
    status: 'Active'
  },
  {
    id: 'HOSP004',
    name: 'New England Urology Specialists',
    address: '321 Commonwealth Ave, Boston, MA 02116',
    phone: '(617) 555-0400',
    email: 'info@neurology.com',
    color: '#f59e0b',
    departments: ['Urology', 'Female Urology', 'Reconstructive Urology', 'Pharmacy', 'Laboratory', 'Radiology'],
    status: 'Active'
  }
];

// Multiple users with different roles
export const users: User[] = [
  {
    id: 'USER001',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@clinic.com',
    password: 'admin123',
    role: 'Admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    hospitalIds: ['HOSP001', 'HOSP002', 'HOSP003', 'HOSP004'],
    isActive: true,
    lastLogin: '2026-03-15T08:30:00Z',
    permissions: [
      { module: 'dashboard', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'patients', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'appointments', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'invoices', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'inventory', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'pharmacy', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'laboratory', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'radiology', canView: true, canCreate: true, canEdit: true, canDelete: true },
      { module: 'users', canView: true, canCreate: true, canEdit: true, canDelete: true }
    ]
  },
  {
    id: 'USER002',
    name: 'Dr. Michael Chen',
    email: 'michael.chen@clinic.com',
    password: 'doctor123',
    role: 'Doctor',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    hospitalIds: ['HOSP001', 'HOSP002'],
    isActive: true,
    lastLogin: '2026-03-15T09:15:00Z',
    permissions: [
      { module: 'dashboard', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'patients', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'appointments', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'invoices', canView: true, canCreate: true, canEdit: false, canDelete: false },
      { module: 'inventory', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'pharmacy', canView: true, canCreate: true, canEdit: false, canDelete: false },
      { module: 'laboratory', canView: true, canCreate: true, canEdit: false, canDelete: false },
      { module: 'radiology', canView: true, canCreate: true, canEdit: false, canDelete: false },
      { module: 'users', canView: false, canCreate: false, canEdit: false, canDelete: false }
    ]
  },
  {
    id: 'USER003',
    name: 'Nurse Emily Davis',
    email: 'emily.davis@clinic.com',
    password: 'nurse123',
    role: 'Nurse',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    hospitalIds: ['HOSP001'],
    isActive: true,
    lastLogin: '2026-03-14T16:45:00Z',
    permissions: [
      { module: 'dashboard', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'patients', canView: true, canCreate: false, canEdit: true, canDelete: false },
      { module: 'appointments', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'invoices', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'inventory', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'pharmacy', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'laboratory', canView: true, canCreate: true, canEdit: false, canDelete: false },
      { module: 'radiology', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'users', canView: false, canCreate: false, canEdit: false, canDelete: false }
    ]
  },
  {
    id: 'USER004',
    name: 'James Wilson',
    email: 'james.wilson@clinic.com',
    password: 'reception123',
    role: 'Receptionist',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    hospitalIds: ['HOSP001', 'HOSP002', 'HOSP003', 'HOSP004'],
    isActive: true,
    lastLogin: '2026-03-15T07:30:00Z',
    permissions: [
      { module: 'dashboard', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'patients', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'appointments', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'invoices', canView: true, canCreate: true, canEdit: false, canDelete: false },
      { module: 'inventory', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'pharmacy', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'laboratory', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'radiology', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'users', canView: false, canCreate: false, canEdit: false, canDelete: false }
    ]
  },
  {
    id: 'USER005',
    name: 'Pharmacist Lisa Park',
    email: 'lisa.park@clinic.com',
    password: 'pharma123',
    role: 'Pharmacist',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    hospitalIds: ['HOSP001', 'HOSP002'],
    isActive: true,
    lastLogin: '2026-03-15T08:00:00Z',
    permissions: [
      { module: 'dashboard', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'patients', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'appointments', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'invoices', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'inventory', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'pharmacy', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'laboratory', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'radiology', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'users', canView: false, canCreate: false, canEdit: false, canDelete: false }
    ]
  },
  {
    id: 'USER006',
    name: 'Lab Tech Robert Brown',
    email: 'robert.brown@clinic.com',
    password: 'lab123',
    role: 'Lab Technician',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert',
    hospitalIds: ['HOSP001', 'HOSP003'],
    isActive: true,
    lastLogin: '2026-03-14T14:20:00Z',
    permissions: [
      { module: 'dashboard', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'patients', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'appointments', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'invoices', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'inventory', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'pharmacy', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'laboratory', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'radiology', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'users', canView: false, canCreate: false, canEdit: false, canDelete: false }
    ]
  },
  {
    id: 'USER007',
    name: 'Dr. Jennifer Lee',
    email: 'jennifer.lee@clinic.com',
    password: 'radio123',
    role: 'Radiologist',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer',
    hospitalIds: ['HOSP002', 'HOSP004'],
    isActive: true,
    lastLogin: '2026-03-15T10:00:00Z',
    permissions: [
      { module: 'dashboard', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'patients', canView: true, canCreate: false, canEdit: false, canDelete: false },
      { module: 'appointments', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'invoices', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'inventory', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'pharmacy', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'laboratory', canView: false, canCreate: false, canEdit: false, canDelete: false },
      { module: 'radiology', canView: true, canCreate: true, canEdit: true, canDelete: false },
      { module: 'users', canView: false, canCreate: false, canEdit: false, canDelete: false }
    ]
  }
];

// Default current user (will be set during login)
export let currentUser: User = users[0];

export const setCurrentUser = (user: User) => {
  currentUser = user;
};

export const patients: Patient[] = [
  {
    id: 'P001',
    hospitalId: 'HOSP001',
    name: 'John Anderson',
    email: 'john.anderson@email.com',
    phone: '(555) 123-4567',
    age: 58,
    gender: 'Male',
    address: '123 Oak Street, Boston, MA 02101',
    bloodType: 'O+',
    allergies: 'Penicillin',
    medicalHistory: 'Hypertension, Diabetes Type 2',
    registeredDate: '2023-01-15',
    lastVisit: '2026-03-05',
    status: 'Active'
  },
  {
    id: 'P002',
    hospitalId: 'HOSP001',
    name: 'Mary Smith',
    email: 'mary.smith@email.com',
    phone: '(555) 234-5678',
    age: 45,
    gender: 'Female',
    address: '456 Pine Avenue, Boston, MA 02102',
    bloodType: 'A+',
    allergies: 'None',
    medicalHistory: 'Kidney stones (2019)',
    registeredDate: '2023-03-22',
    lastVisit: '2026-03-08',
    status: 'Active'
  },
  {
    id: 'P003',
    hospitalId: 'HOSP002',
    name: 'Robert Williams',
    email: 'robert.w@email.com',
    phone: '(555) 345-6789',
    age: 67,
    gender: 'Male',
    address: '789 Elm Road, Cambridge, MA 02138',
    bloodType: 'B+',
    allergies: 'Sulfa drugs',
    medicalHistory: 'Prostate cancer (remission), BPH',
    registeredDate: '2022-11-08',
    lastVisit: '2026-02-28',
    status: 'Active'
  },
  {
    id: 'P004',
    hospitalId: 'HOSP002',
    name: 'Jennifer Davis',
    email: 'jennifer.d@email.com',
    phone: '(555) 456-7890',
    age: 52,
    gender: 'Female',
    address: '321 Maple Drive, Cambridge, MA 02139',
    bloodType: 'AB-',
    allergies: 'Latex',
    medicalHistory: 'Recurrent UTIs',
    registeredDate: '2024-01-10',
    lastVisit: '2026-03-01',
    status: 'Active'
  },
  {
    id: 'P005',
    hospitalId: 'HOSP003',
    name: 'Michael Brown',
    email: 'michael.brown@email.com',
    phone: '(555) 567-8901',
    age: 41,
    gender: 'Male',
    address: '654 Cedar Lane, Boston, MA 02115',
    bloodType: 'O-',
    allergies: 'None',
    medicalHistory: 'Vasectomy (2020)',
    registeredDate: '2023-06-15',
    lastVisit: '2026-01-20',
    status: 'Inactive'
  },
  {
    id: 'P006',
    hospitalId: 'HOSP003',
    name: 'Lisa Garcia',
    email: 'lisa.garcia@email.com',
    phone: '(555) 678-9012',
    age: 38,
    gender: 'Female',
    address: '987 Birch Street, Boston, MA 02115',
    bloodType: 'A-',
    allergies: 'Iodine',
    medicalHistory: 'Interstitial cystitis',
    registeredDate: '2024-02-28',
    lastVisit: '2026-03-07',
    status: 'Active'
  },
  {
    id: 'P007',
    hospitalId: 'HOSP004',
    name: 'David Martinez',
    email: 'david.m@email.com',
    phone: '(555) 789-0123',
    age: 55,
    gender: 'Male',
    address: '147 Spruce Way, Boston, MA 02116',
    bloodType: 'B-',
    allergies: 'None',
    medicalHistory: 'Erectile dysfunction, High cholesterol',
    registeredDate: '2023-08-05',
    lastVisit: '2026-02-15',
    status: 'Active'
  },
  {
    id: 'P008',
    hospitalId: 'HOSP004',
    name: 'Susan Wilson',
    email: 'susan.wilson@email.com',
    phone: '(555) 890-1234',
    age: 49,
    gender: 'Female',
    address: '258 Willow Court, Boston, MA 02116',
    bloodType: 'O+',
    allergies: 'Aspirin',
    medicalHistory: 'Overactive bladder',
    registeredDate: '2024-03-12',
    lastVisit: '2026-03-06',
    status: 'Active'
  }
];

export const appointments: Appointment[] = [
  {
    id: 'APT001',
    hospitalId: 'HOSP001',
    patientId: 'P001',
    patientName: 'John Anderson',
    date: '2026-03-10',
    time: '09:00',
    duration: 30,
    type: 'Follow-up',
    status: 'Scheduled',
    notes: 'Post-procedure checkup',
    doctor: 'Dr. Sarah Johnson',
    room: 'Room 101'
  },
  {
    id: 'APT002',
    hospitalId: 'HOSP001',
    patientId: 'P002',
    patientName: 'Mary Smith',
    date: '2026-03-10',
    time: '10:00',
    duration: 45,
    type: 'Consultation',
    status: 'Scheduled',
    notes: 'New patient consultation',
    doctor: 'Dr. Michael Chen',
    room: 'Room 102'
  },
  {
    id: 'APT003',
    hospitalId: 'HOSP002',
    patientId: 'P003',
    patientName: 'Robert Williams',
    date: '2026-03-10',
    time: '11:30',
    duration: 30,
    type: 'Follow-up',
    status: 'Scheduled',
    notes: 'PSA review',
    doctor: 'Dr. Sarah Johnson',
    room: 'Room 201'
  },
  {
    id: 'APT004',
    hospitalId: 'HOSP002',
    patientId: 'P004',
    patientName: 'Jennifer Davis',
    date: '2026-03-10',
    time: '14:00',
    duration: 60,
    type: 'Procedure',
    status: 'Scheduled',
    notes: 'Cystoscopy',
    doctor: 'Dr. Michael Chen',
    room: 'Procedure Room B'
  }
];

export const invoices: Invoice[] = [
  {
    id: 'INV-2026-001',
    hospitalId: 'HOSP001',
    patientId: 'P001',
    patientName: 'John Anderson',
    date: '2026-03-05',
    dueDate: '2026-04-05',
    items: [
      { id: '1', description: 'Consultation', quantity: 1, unitPrice: 200, total: 200 },
      { id: '2', description: 'Ultrasound', quantity: 1, unitPrice: 350, total: 350 }
    ],
    subtotal: 550,
    tax: 44,
    discount: 0,
    total: 594,
    amountPaid: 594,
    balance: 0,
    status: 'Paid',
    paymentMethod: 'Credit Card',
    notes: 'Insurance claim submitted'
  },
  {
    id: 'INV-2026-002',
    hospitalId: 'HOSP001',
    patientId: 'P002',
    patientName: 'Mary Smith',
    date: '2026-03-08',
    dueDate: '2026-04-08',
    items: [
      { id: '1', description: 'Initial Consultation', quantity: 1, unitPrice: 250, total: 250 },
      { id: '2', description: 'Urinalysis', quantity: 1, unitPrice: 75, total: 75 }
    ],
    subtotal: 325,
    tax: 26,
    discount: 25,
    total: 326,
    amountPaid: 0,
    balance: 326,
    status: 'Pending',
    paymentMethod: '',
    notes: 'New patient discount applied'
  }
];

export const inventory: InventoryItem[] = [
  {
    id: 'INV001',
    hospitalId: 'HOSP001',
    name: 'Foley Catheter (14Fr)',
    category: 'Catheters',
    description: 'Silicone Foley catheter, 2-way',
    quantity: 45,
    unit: 'pieces',
    minStock: 20,
    maxStock: 100,
    supplier: 'MedSupply Co.',
    supplierContact: '(555) 111-2222',
    unitCost: 12.50,
    sellingPrice: 35.00,
    lastRestocked: '2026-02-15',
    status: 'In Stock'
  },
  {
    id: 'INV002',
    hospitalId: 'HOSP001',
    name: 'Nitrile Gloves (Medium)',
    category: 'PPE',
    description: 'Powder-free nitrile examination gloves',
    quantity: 8,
    unit: 'boxes',
    minStock: 10,
    maxStock: 50,
    supplier: 'HealthCare Ltd.',
    supplierContact: '(555) 222-3333',
    unitCost: 8.00,
    sellingPrice: 0,
    lastRestocked: '2026-01-20',
    status: 'Low Stock'
  }
];

// Pharmacy Data
export const medicines: Medicine[] = [
  {
    id: 'MED001',
    hospitalId: 'HOSP001',
    name: 'Amoxicillin 500mg',
    genericName: 'Amoxicillin',
    category: 'Antibiotics',
    description: 'Broad-spectrum antibiotic',
    dosageForm: 'Capsule',
    strength: '500mg',
    quantity: 150,
    unit: 'capsules',
    minStock: 50,
    supplier: 'PharmaCorp Inc.',
    unitCost: 0.25,
    sellingPrice: 1.50,
    expiryDate: '2027-06-30',
    status: 'In Stock'
  },
  {
    id: 'MED002',
    hospitalId: 'HOSP001',
    name: 'Tamsulosin 0.4mg',
    genericName: 'Tamsulosin HCl',
    category: 'Urology',
    description: 'Alpha-blocker for BPH',
    dosageForm: 'Capsule',
    strength: '0.4mg',
    quantity: 200,
    unit: 'capsules',
    minStock: 30,
    supplier: 'UroPharm Ltd.',
    unitCost: 0.45,
    sellingPrice: 2.25,
    expiryDate: '2027-08-15',
    status: 'In Stock'
  },
  {
    id: 'MED003',
    hospitalId: 'HOSP002',
    name: 'Ciprofloxacin 500mg',
    genericName: 'Ciprofloxacin',
    category: 'Antibiotics',
    description: 'Fluoroquinolone antibiotic for UTIs',
    dosageForm: 'Tablet',
    strength: '500mg',
    quantity: 25,
    unit: 'tablets',
    minStock: 40,
    supplier: 'PharmaCorp Inc.',
    unitCost: 0.60,
    sellingPrice: 3.00,
    expiryDate: '2026-12-31',
    status: 'Low Stock'
  },
  {
    id: 'MED004',
    hospitalId: 'HOSP002',
    name: 'Oxybutynin 5mg',
    genericName: 'Oxybutynin Chloride',
    category: 'Urology',
    description: 'Anticholinergic for overactive bladder',
    dosageForm: 'Tablet',
    strength: '5mg',
    quantity: 0,
    unit: 'tablets',
    minStock: 25,
    supplier: 'UroPharm Ltd.',
    unitCost: 0.35,
    sellingPrice: 1.75,
    expiryDate: '2027-03-31',
    status: 'Out of Stock'
  },
  {
    id: 'MED005',
    hospitalId: 'HOSP003',
    name: 'Finasteride 5mg',
    genericName: 'Finasteride',
    category: 'Urology',
    description: '5-alpha reductase inhibitor for BPH',
    dosageForm: 'Tablet',
    strength: '5mg',
    quantity: 100,
    unit: 'tablets',
    minStock: 30,
    supplier: 'Generic Pharma Co.',
    unitCost: 0.80,
    sellingPrice: 4.00,
    expiryDate: '2027-09-30',
    status: 'In Stock'
  }
];

export const prescriptions: Prescription[] = [
  {
    id: 'RX001',
    hospitalId: 'HOSP001',
    patientId: 'P001',
    patientName: 'John Anderson',
    doctorId: 'USER001',
    doctorName: 'Dr. Sarah Johnson',
    date: '2026-03-05',
    items: [
      {
        id: 'RX001-1',
        medicineId: 'MED001',
        medicineName: 'Amoxicillin 500mg',
        quantity: 21,
        dosage: '1 capsule',
        frequency: '3 times daily',
        duration: '7 days',
        unitPrice: 1.50,
        total: 31.50
      }
    ],
    instructions: 'Take with food. Complete full course.',
    status: 'Dispensed'
  },
  {
    id: 'RX002',
    hospitalId: 'HOSP001',
    patientId: 'P002',
    patientName: 'Mary Smith',
    doctorId: 'USER002',
    doctorName: 'Dr. Michael Chen',
    date: '2026-03-08',
    items: [
      {
        id: 'RX002-1',
        medicineId: 'MED002',
        medicineName: 'Tamsulosin 0.4mg',
        quantity: 30,
        dosage: '1 capsule',
        frequency: 'Once daily at bedtime',
        duration: '30 days',
        unitPrice: 2.25,
        total: 67.50
      }
    ],
    instructions: 'Take 30 minutes after the same meal each day.',
    status: 'Pending'
  },
  {
    id: 'RX003',
    hospitalId: 'HOSP002',
    patientId: 'P003',
    patientName: 'Robert Williams',
    doctorId: 'USER001',
    doctorName: 'Dr. Sarah Johnson',
    date: '2026-03-09',
    items: [
      {
        id: 'RX003-1',
        medicineId: 'MED003',
        medicineName: 'Ciprofloxacin 500mg',
        quantity: 20,
        dosage: '1 tablet',
        frequency: '2 times daily',
        duration: '10 days',
        unitPrice: 3.00,
        total: 60.00
      }
    ],
    instructions: 'Take with plenty of water. Avoid dairy products 2 hours before and after.',
    status: 'Pending'
  }
];

// Laboratory Data
export const labTests: LabTest[] = [
  {
    id: 'LAB001',
    hospitalId: 'HOSP001',
    patientId: 'P001',
    patientName: 'John Anderson',
    doctorId: 'USER001',
    doctorName: 'Dr. Sarah Johnson',
    testName: 'Complete Blood Count (CBC)',
    category: 'Hematology',
    dateOrdered: '2026-03-05',
    dateCompleted: '2026-03-05',
    priority: 'Routine',
    status: 'Completed',
    results: [
      { parameter: 'WBC', value: '7.5', unit: 'K/uL', referenceRange: '4.5-11.0', status: 'Normal' },
      { parameter: 'RBC', value: '4.8', unit: 'M/uL', referenceRange: '4.5-5.5', status: 'Normal' },
      { parameter: 'Hemoglobin', value: '14.2', unit: 'g/dL', referenceRange: '13.5-17.5', status: 'Normal' },
      { parameter: 'Platelets', value: '250', unit: 'K/uL', referenceRange: '150-450', status: 'Normal' }
    ],
    notes: 'All values within normal limits'
  },
  {
    id: 'LAB002',
    hospitalId: 'HOSP001',
    patientId: 'P002',
    patientName: 'Mary Smith',
    doctorId: 'USER002',
    doctorName: 'Dr. Michael Chen',
    testName: 'Urinalysis',
    category: 'Urine Analysis',
    dateOrdered: '2026-03-08',
    priority: 'Routine',
    status: 'In Progress',
    notes: 'Microscopic examination pending'
  },
  {
    id: 'LAB003',
    hospitalId: 'HOSP002',
    patientId: 'P003',
    patientName: 'Robert Williams',
    doctorId: 'USER001',
    doctorName: 'Dr. Sarah Johnson',
    testName: 'PSA (Prostate Specific Antigen)',
    category: 'Urology',
    dateOrdered: '2026-03-09',
    dateCompleted: '2026-03-09',
    priority: 'Urgent',
    status: 'Completed',
    results: [
      { parameter: 'Total PSA', value: '2.5', unit: 'ng/mL', referenceRange: '0-4.0', status: 'Normal' },
      { parameter: 'Free PSA', value: '0.4', unit: 'ng/mL', referenceRange: '>0.15', status: 'Normal' }
    ],
    notes: 'PSA levels stable, continue monitoring'
  },
  {
    id: 'LAB004',
    hospitalId: 'HOSP002',
    patientId: 'P004',
    patientName: 'Jennifer Davis',
    doctorId: 'USER002',
    doctorName: 'Dr. Michael Chen',
    testName: 'Urine Culture',
    category: 'Microbiology',
    dateOrdered: '2026-03-10',
    priority: 'Routine',
    status: 'Sample Collected',
    notes: 'Patient reports burning sensation during urination'
  },
  {
    id: 'LAB005',
    hospitalId: 'HOSP003',
    patientId: 'P006',
    patientName: 'Lisa Garcia',
    doctorId: 'USER001',
    doctorName: 'Dr. Sarah Johnson',
    testName: 'Comprehensive Metabolic Panel',
    category: 'Chemistry',
    dateOrdered: '2026-03-07',
    priority: 'Emergency',
    status: 'Ordered',
    notes: 'Pre-operative workup'
  }
];

// Radiology Data
export const radiologyScans: RadiologyScan[] = [
  {
    id: 'RAD001',
    hospitalId: 'HOSP001',
    patientId: 'P001',
    patientName: 'John Anderson',
    doctorId: 'USER001',
    doctorName: 'Dr. Sarah Johnson',
    scanType: 'Ultrasound',
    bodyPart: 'Kidneys and Bladder',
    dateOrdered: '2026-03-05',
    dateScheduled: '2026-03-06',
    dateCompleted: '2026-03-06',
    priority: 'Routine',
    status: 'Reported',
    findings: 'Normal renal size and echotexture. No hydronephrosis. Bladder wall normal. Post-void residual: 45mL.',
    impression: 'Normal renal ultrasound. Mild post-void residual.',
    radiologist: 'Dr. Jennifer Lee',
    notes: 'Patient tolerated procedure well'
  },
  {
    id: 'RAD002',
    hospitalId: 'HOSP002',
    patientId: 'P003',
    patientName: 'Robert Williams',
    doctorId: 'USER001',
    doctorName: 'Dr. Sarah Johnson',
    scanType: 'CT Scan',
    bodyPart: 'Abdomen and Pelvis',
    dateOrdered: '2026-03-08',
    dateScheduled: '2026-03-11',
    priority: 'Urgent',
    status: 'Scheduled',
    notes: 'With contrast. Check for lymphadenopathy'
  },
  {
    id: 'RAD003',
    hospitalId: 'HOSP002',
    patientId: 'P004',
    patientName: 'Jennifer Davis',
    doctorId: 'USER002',
    doctorName: 'Dr. Michael Chen',
    scanType: 'X-Ray',
    bodyPart: 'KUB (Kidneys, Ureters, Bladder)',
    dateOrdered: '2026-03-10',
    dateCompleted: '2026-03-10',
    priority: 'Routine',
    status: 'Completed',
    findings: 'No obvious radio-opaque calculi. Normal bowel gas pattern.',
    impression: 'No evidence of nephrolithiasis on plain film.',
    radiologist: 'Dr. Jennifer Lee',
    notes: 'Recommend CT if clinical suspicion remains high'
  },
  {
    id: 'RAD004',
    hospitalId: 'HOSP003',
    patientId: 'P006',
    patientName: 'Lisa Garcia',
    doctorId: 'USER001',
    doctorName: 'Dr. Sarah Johnson',
    scanType: 'MRI',
    bodyPart: 'Pelvis',
    dateOrdered: '2026-03-07',
    priority: 'Emergency',
    status: 'Ordered',
    notes: 'Rule out pelvic mass'
  },
  {
    id: 'RAD005',
    hospitalId: 'HOSP004',
    patientId: 'P007',
    patientName: 'David Martinez',
    doctorId: 'USER002',
    doctorName: 'Dr. Michael Chen',
    scanType: 'Ultrasound',
    bodyPart: 'Prostate',
    dateOrdered: '2026-03-09',
    dateScheduled: '2026-03-12',
    priority: 'Routine',
    status: 'Scheduled',
    notes: 'Transrectal ultrasound for volume measurement'
  }
];

export const dashboardStats: DashboardStats = {
  totalPatients: patients.length,
  newPatientsThisMonth: 3,
  totalAppointments: appointments.length,
  appointmentsToday: 4,
  totalRevenue: invoices.reduce((sum, inv) => sum + inv.amountPaid, 0),
  pendingInvoices: invoices.filter(inv => inv.status === 'Pending' || inv.status === 'Overdue').length,
  lowStockItems: inventory.filter(item => item.status === 'Low Stock').length,
  criticalStockItems: inventory.filter(item => item.status === 'Out of Stock').length,
  pendingPrescriptions: prescriptions.filter(rx => rx.status === 'Pending').length,
  pendingLabTests: labTests.filter(lt => lt.status === 'Ordered' || lt.status === 'Sample Collected' || lt.status === 'In Progress').length,
  pendingRadiologyScans: radiologyScans.filter(rs => rs.status === 'Ordered' || rs.status === 'Scheduled').length
};

export const monthlyRevenueData = [
  { name: 'Jan', revenue: 12500, appointments: 45 },
  { name: 'Feb', revenue: 15200, appointments: 52 },
  { name: 'Mar', revenue: 18900, appointments: 68 },
  { name: 'Apr', revenue: 16400, appointments: 58 },
  { name: 'May', revenue: 21300, appointments: 72 },
  { name: 'Jun', revenue: 19800, appointments: 65 }
];

export const appointmentTypeData = [
  { name: 'Consultation', value: 35, color: '#0d9488' },
  { name: 'Follow-up', value: 42, color: '#14b8a6' },
  { name: 'Procedure', value: 18, color: '#5eead4' },
  { name: 'Surgery', value: 5, color: '#99f6e4' }
];

export const patientAgeData = [
  { name: '18-30', count: 12 },
  { name: '31-45', count: 28 },
  { name: '46-60', count: 45 },
  { name: '60+', count: 35 }
];

// Helper functions
export const getHospitalById = (id: string): Hospital | undefined => {
  return hospitals.find(h => h.id === id);
};

export const getPatientsByHospital = (hospitalId: string): Patient[] => {
  return patients.filter(p => p.hospitalId === hospitalId);
};

export const getAppointmentsByHospital = (hospitalId: string): Appointment[] => {
  return appointments.filter(a => a.hospitalId === hospitalId);
};

export const getInvoicesByHospital = (hospitalId: string): Invoice[] => {
  return invoices.filter(i => i.hospitalId === hospitalId);
};

export const getInventoryByHospital = (hospitalId: string): InventoryItem[] => {
  return inventory.filter(i => i.hospitalId === hospitalId);
};

export const getMedicinesByHospital = (hospitalId: string): Medicine[] => {
  return medicines.filter(m => m.hospitalId === hospitalId);
};

export const getPrescriptionsByHospital = (hospitalId: string): Prescription[] => {
  return prescriptions.filter(p => p.hospitalId === hospitalId);
};

export const getLabTestsByHospital = (hospitalId: string): LabTest[] => {
  return labTests.filter(lt => lt.hospitalId === hospitalId);
};

export const getRadiologyScansByHospital = (hospitalId: string): RadiologyScan[] => {
  return radiologyScans.filter(rs => rs.hospitalId === hospitalId);
};