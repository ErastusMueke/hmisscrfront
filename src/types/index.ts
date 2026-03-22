export interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  logo?: string;
  color: string;
  departments: string[];
  status: 'Active' | 'Inactive';
}

export interface Patient {
  id: string;
  hospitalId: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  bloodType: string;
  allergies: string;
  medicalHistory: string;
  registeredDate: string;
  lastVisit: string;
  status: 'Active' | 'Inactive';
}

export interface Appointment {
  id: string;
  hospitalId: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  duration: number;
  type: 'Consultation' | 'Follow-up' | 'Procedure' | 'Surgery' | 'Emergency';
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show';
  notes: string;
  doctor: string;
  room: string;
}

export interface Invoice {
  id: string;
  hospitalId: string;
  patientId: string;
  patientName: string;
  date: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  amountPaid: number;
  balance: number;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Cancelled';
  paymentMethod: string;
  notes: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface InventoryItem {
  id: string;
  hospitalId: string;
  name: string;
  category: string;
  description: string;
  quantity: number;
  unit: string;
  minStock: number;
  maxStock: number;
  supplier: string;
  supplierContact: string;
  unitCost: number;
  sellingPrice: number;
  expiryDate?: string;
  lastRestocked: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Expired';
}

// Pharmacy Types
export interface Medicine {
  id: string;
  hospitalId: string;
  name: string;
  genericName: string;
  category: string;
  description: string;
  dosageForm: string;
  strength: string;
  quantity: number;
  unit: string;
  minStock: number;
  supplier: string;
  unitCost: number;
  sellingPrice: number;
  expiryDate: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Expired';
}

export interface Prescription {
  id: string;
  hospitalId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  items: PrescriptionItem[];
  instructions: string;
  status: 'Pending' | 'Dispensed' | 'Partially Dispensed' | 'Cancelled';
}

export interface PrescriptionItem {
  id: string;
  medicineId: string;
  medicineName: string;
  quantity: number;
  dosage: string;
  frequency: string;
  duration: string;
  unitPrice: number;
  total: number;
}

// Laboratory Types
export interface LabTest {
  id: string;
  hospitalId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  testName: string;
  category: string;
  dateOrdered: string;
  dateCompleted?: string;
  priority: 'Routine' | 'Urgent' | 'Emergency';
  status: 'Ordered' | 'Sample Collected' | 'In Progress' | 'Completed' | 'Cancelled';
  results?: LabResult[];
  notes: string;
}

export interface LabResult {
  parameter: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: 'Normal' | 'Abnormal' | 'Critical';
}

// Radiology Types
export interface RadiologyScan {
  id: string;
  hospitalId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  scanType: 'X-Ray' | 'CT Scan' | 'MRI' | 'Ultrasound' | 'Mammography' | 'PET Scan';
  bodyPart: string;
  dateOrdered: string;
  dateScheduled?: string;
  dateCompleted?: string;
  priority: 'Routine' | 'Urgent' | 'Emergency';
  status: 'Ordered' | 'Scheduled' | 'In Progress' | 'Completed' | 'Reported' | 'Cancelled';
  findings?: string;
  impression?: string;
  radiologist?: string;
  notes: string;
}

// User Roles and Permissions
export type UserRole = 'Admin' | 'Doctor' | 'Nurse' | 'Receptionist' | 'Pharmacist' | 'Lab Technician' | 'Radiologist';

export interface Permission {
  module: string;
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar?: string;
  hospitalIds: string[];
  permissions: Permission[];
  isActive: boolean;
  lastLogin?: string;
}

export interface DashboardStats {
  totalPatients: number;
  newPatientsThisMonth: number;
  totalAppointments: number;
  appointmentsToday: number;
  totalRevenue: number;
  pendingInvoices: number;
  lowStockItems: number;
  criticalStockItems: number;
  pendingPrescriptions: number;
  pendingLabTests: number;
  pendingRadiologyScans: number;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}