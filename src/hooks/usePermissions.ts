import { useCallback } from 'react';
import type { User, UserRole, Permission } from '@/types';

type PermissionAction = 'view' | 'create' | 'edit' | 'delete';

export const usePermissions = (user: User | null) => {
  const checkPermission = useCallback((
    module: string,
    action: PermissionAction
  ): boolean => {
    if (!user) return false;
    
    // Admin has all permissions
    if (user.role === 'Admin') return true;
    
    const permission = user.permissions.find(p => p.module === module);
    if (!permission) return false;
    
    switch (action) {
      case 'view':
        return permission.canView;
      case 'create':
        return permission.canCreate;
      case 'edit':
        return permission.canEdit;
      case 'delete':
        return permission.canDelete;
      default:
        return false;
    }
  }, [user]);

  const canView = useCallback((module: string): boolean => {
    return checkPermission(module, 'view');
  }, [checkPermission]);

  const canCreate = useCallback((module: string): boolean => {
    return checkPermission(module, 'create');
  }, [checkPermission]);

  const canEdit = useCallback((module: string): boolean => {
    return checkPermission(module, 'edit');
  }, [checkPermission]);

  const canDelete = useCallback((module: string): boolean => {
    return checkPermission(module, 'delete');
  }, [checkPermission]);

  const getRoleDisplayName = useCallback((role: UserRole): string => {
    const displayNames: Record<UserRole, string> = {
      'Admin': 'Administrator',
      'Doctor': 'Doctor',
      'Nurse': 'Nurse',
      'Receptionist': 'Receptionist',
      'Pharmacist': 'Pharmacist',
      'Lab Technician': 'Lab Technician',
      'Radiologist': 'Radiologist'
    };
    return displayNames[role] || role;
  }, []);

  const getRoleColor = useCallback((role: UserRole): string => {
    const colors: Record<UserRole, string> = {
      'Admin': 'bg-purple-100 text-purple-800',
      'Doctor': 'bg-blue-100 text-blue-800',
      'Nurse': 'bg-green-100 text-green-800',
      'Receptionist': 'bg-yellow-100 text-yellow-800',
      'Pharmacist': 'bg-pink-100 text-pink-800',
      'Lab Technician': 'bg-orange-100 text-orange-800',
      'Radiologist': 'bg-indigo-100 text-indigo-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  }, []);

  return {
    checkPermission,
    canView,
    canCreate,
    canEdit,
    canDelete,
    getRoleDisplayName,
    getRoleColor,
    isAdmin: user?.role === 'Admin',
    isDoctor: user?.role === 'Doctor',
    isNurse: user?.role === 'Nurse',
    isReceptionist: user?.role === 'Receptionist',
    isPharmacist: user?.role === 'Pharmacist',
    isLabTech: user?.role === 'Lab Technician',
    isRadiologist: user?.role === 'Radiologist'
  };
};