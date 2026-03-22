import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Package,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Building2,
  Pill,
  Microscope,
  Scan,
  UserCog
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { User, Hospital } from '@/types';

interface SidebarProps {
  user: User | null;
  currentHospital: Hospital | null;
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  onSwitchHospital: () => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'patients', label: 'Patients', icon: Users },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'invoices', label: 'Invoices', icon: FileText },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
  { id: 'laboratory', label: 'Laboratory', icon: Microscope },
  { id: 'radiology', label: 'Radiology', icon: Scan },
  { id: 'users', label: 'User Management', icon: UserCog },
];

export function Sidebar({
  user,
  currentHospital,
  activePage,
  onNavigate,
  onLogout,
  onSwitchHospital
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  // Safety check - if no user, render minimal sidebar or nothing
  if (!user) {
    return null;
  }

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-white border-r transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">DW</span>
              </div>
              <div>
                <h1 className="font-bold text-sm leading-tight">Dr. Wekesa</h1>
                <p className="text-xs text-muted-foreground">Clinic HMS</p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center mx-auto">
              <span className="text-white font-bold text-sm">DW</span>
            </div>
          )}
        </div>

        {/* Current Hospital */}
        {currentHospital && !collapsed && (
          <div className="p-4 border-b">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: currentHospital.color + '20' }}
              >
                <Building2 className="h-5 w-5" style={{ color: currentHospital.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{currentHospital.name}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {currentHospital.address.split(',')[0]}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              
              // Check if user has permission for this module - safely
              const userPermission = user.permissions?.find(p => p.module === item.id);
              const hasPermission = userPermission?.canView || user.role === 'Admin';
              
              if (!hasPermission) return null;

              return (
                <li key={item.id}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3",
                      collapsed && "justify-center px-2"
                    )}
                    onClick={() => onNavigate(item.id)}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t">
          <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
            <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
              <span className="text-teal-700 font-medium text-sm">
                {user.name?.split(' ').map(n => n[0]).join('') || 'U'}
              </span>
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{user.name || 'Unknown'}</p>
                <p className="text-xs text-muted-foreground truncate">{user.role || 'User'}</p>
              </div>
            )}
          </div>
          
          {!collapsed && (
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 mt-2 text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={onLogout}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          )}
        </div>

        {/* Collapse Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute -right-3 top-20 h-6 w-6 rounded-full border bg-white shadow-sm"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-3 w-3" />
          ) : (
            <ChevronLeft className="h-3 w-3" />
          )}
        </Button>
      </div>
    </aside>
  );
}