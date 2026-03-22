import { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Dashboard } from '@/components/Dashboard';
import { Patients } from '@/components/Patients';
import { Appointments } from '@/components/Appointments';
import { Invoices } from '@/components/Invoices';
import { Inventory } from '@/components/Inventory';
import { Pharmacy } from '@/components/Pharmacy';
import { Laboratory } from '@/components/Laboratory';
import { Radiology } from '@/components/Radiology';
import { UserManagement } from '@/components/UserManagement';
import { Login } from '@/components/Login';
import { usePermissions } from '@/hooks/usePermissions';
import type { Hospital, User } from '@/types';
import {
  hospitals,
  users,
  currentUser as defaultUser,
  setCurrentUser,
  getPatientsByHospital,
  getAppointmentsByHospital,
  getInvoicesByHospital,
  getInventoryByHospital,
  getMedicinesByHospital,
  getPrescriptionsByHospital,
  getLabTestsByHospital,
  getRadiologyScansByHospital
} from '@/data/mockData';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUserState] = useState<User | null>(null);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { canView } = usePermissions(currentUser);

  // Check for saved login state
  useEffect(() => {
    const savedLogin = localStorage.getItem('clinic_logged_in');
    const savedUserId = localStorage.getItem('clinic_user_id');
    const savedHospitalId = localStorage.getItem('clinic_hospital_id');

    if (savedLogin === 'true' && savedUserId) {
      const user = users.find(u => u.id === savedUserId);
      if (user && user.isActive) {
        setCurrentUserState(user);
        setCurrentUser(user);
        setIsLoggedIn(true);

        // Auto-select hospital
        if (savedHospitalId) {
          const hospital = hospitals.find(h => h.id === savedHospitalId);
          if (hospital && user.hospitalIds?.includes(hospital.id)) {
            setSelectedHospital(hospital);
          } else {
            selectFirstHospital(user);
          }
        } else {
          selectFirstHospital(user);
        }
      }
    }
  }, []);

  // Helper function to select first available hospital
  const selectFirstHospital = (user: User) => {
    if (user.hospitalIds && user.hospitalIds.length > 0) {
      const firstHospital = hospitals.find(h => user.hospitalIds.includes(h.id));
      if (firstHospital) {
        setSelectedHospital(firstHospital);
        localStorage.setItem('clinic_hospital_id', firstHospital.id);
      }
    }
  };

  const handleLogin = (user: User) => {
    if (!user || !user.id) {
      toast.error('Invalid user data');
      return;
    }

    setCurrentUserState(user);
    setCurrentUser(user);
    setIsLoggedIn(true);
    localStorage.setItem('clinic_logged_in', 'true');
    localStorage.setItem('clinic_user_id', user.id);
    
    // Auto-select first available hospital
    selectFirstHospital(user);
    
    toast.success(`Welcome back, ${user.name}!`);
  };

  const handleSelectHospital = (hospital: Hospital) => {
    if (!hospital || !hospital.id) {
      toast.error('Invalid hospital selected');
      return;
    }

    if (!currentUser?.hospitalIds?.includes(hospital.id)) {
      toast.error('You do not have access to this hospital');
      return;
    }
    
    setSelectedHospital(hospital);
    localStorage.setItem('clinic_hospital_id', hospital.id);
    toast.success(`Switched to ${hospital.name}`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUserState(null);
    setSelectedHospital(null);
    setActivePage('dashboard');
    localStorage.removeItem('clinic_logged_in');
    localStorage.removeItem('clinic_user_id');
    localStorage.removeItem('clinic_hospital_id');
    toast.success('Logged out successfully');
  };

  const getPageTitle = () => {
    const titles: Record<string, string> = {
      'dashboard': 'Dashboard',
      'patients': 'Patients',
      'appointments': 'Appointments',
      'invoices': 'Invoices',
      'inventory': 'Inventory',
      'pharmacy': 'Pharmacy',
      'laboratory': 'Laboratory',
      'radiology': 'Radiology',
      'users': 'User Management'
    };
    return titles[activePage] || 'Dashboard';
  };

  // Get filtered data based on selected hospital
  const getFilteredData = () => {
    if (!selectedHospital || !selectedHospital.id) {
      return {
        patients: [],
        appointments: [],
        invoices: [],
        inventory: [],
        medicines: [],
        prescriptions: [],
        labTests: [],
        radiologyScans: []
      };
    }

    return {
      patients: getPatientsByHospital(selectedHospital.id),
      appointments: getAppointmentsByHospital(selectedHospital.id),
      invoices: getInvoicesByHospital(selectedHospital.id),
      inventory: getInventoryByHospital(selectedHospital.id),
      medicines: getMedicinesByHospital(selectedHospital.id),
      prescriptions: getPrescriptionsByHospital(selectedHospital.id),
      labTests: getLabTestsByHospital(selectedHospital.id),
      radiologyScans: getRadiologyScansByHospital(selectedHospital.id)
    };
  };

  const filteredData = getFilteredData();

  const renderContent = () => {
    if (!selectedHospital) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">No Hospital Selected</h2>
            <p className="text-muted-foreground">Please select a hospital to continue</p>
          </div>
        </div>
      );
    }

    // Check permissions before rendering
    if (!canView(activePage)) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2 text-red-600">Access Denied</h2>
            <p className="text-muted-foreground">You do not have permission to view this module</p>
          </div>
        </div>
      );
    }

    switch (activePage) {
      case 'dashboard':
        return <Dashboard hospital={selectedHospital} />;
      case 'patients':
        return <Patients patients={filteredData.patients} hospital={selectedHospital} />;
      case 'appointments':
        return (
          <Appointments
            appointments={filteredData.appointments}
            patients={filteredData.patients.map(p => ({ id: p.id, name: p.name }))}
            hospital={selectedHospital}
          />
        );
      case 'invoices':
        return (
          <Invoices
            invoices={filteredData.invoices}
            patients={filteredData.patients.map(p => ({ id: p.id, name: p.name }))}
            hospital={selectedHospital}
          />
        );
      case 'inventory':
        return <Inventory inventory={filteredData.inventory || []} hospital={selectedHospital} />;
      case 'pharmacy':
        return (
          <Pharmacy
            medicines={filteredData.medicines}
            prescriptions={filteredData.prescriptions}
            hospital={selectedHospital}
          />
        );
      case 'laboratory':
        return (
          <Laboratory
            labTests={filteredData.labTests}
            hospital={selectedHospital}
          />
        );
      case 'radiology':
        return (
          <Radiology
            radiologyScans={filteredData.radiologyScans}
            hospital={selectedHospital}
          />
        );
      case 'users':
        return <UserManagement users={users} hospitals={hospitals} />;
      default:
        return <Dashboard hospital={selectedHospital} />;
    }
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return (
      <>
        <Login onLogin={handleLogin} users={users} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar
        user={currentUser}
        currentHospital={selectedHospital}
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={handleLogout}
        onSwitchHospital={() => setSelectedHospital(null)}
      />

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="lg:ml-64 min-h-screen flex flex-col">
        <Header
          user={currentUser!}
          hospitals={hospitals.filter(h => currentUser?.hospitalIds?.includes(h.id))}
          currentHospital={selectedHospital}
          onSelectHospital={handleSelectHospital}
          onMenuClick={() => setIsMobileMenuOpen(true)}
          onLogout={handleLogout}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="flex-1 p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-slate-900">{getPageTitle()}</h1>
            {selectedHospital && (
              <p className="text-slate-500 mt-1">
                {selectedHospital.name} • {selectedHospital.address}
              </p>
            )}
          </div>
          {renderContent()}
        </main>
      </div>

      <Toaster />
    </div>
  );
}

export default App;