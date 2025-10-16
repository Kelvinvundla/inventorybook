import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Role, Permission } from '../types';

const AUTH_STORAGE_KEY = 'business_auth';
const ROLES_STORAGE_KEY = 'business_roles';

interface AuthContextType {
  user: User | null;
  roles: Role[];
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (resource: string, action: string) => boolean;
  createRole: (role: Omit<Role, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateRole: (id: string, updates: Partial<Role>) => void;
  deleteRole: (id: string) => void;
  assignRole: (userId: string, roleId: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);

  useEffect(() => {
    // Load saved auth state
    const savedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    const savedRoles = localStorage.getItem(ROLES_STORAGE_KEY);
    
    if (savedAuth) {
      setUser(JSON.parse(savedAuth));
    } else {
      // Create default owner user
      const defaultOwner: User = {
        id: 'owner-1',
        name: 'Business Owner',
        email: 'owner@business.com',
        role: 'owner',
        permissions: getAllPermissions(),
        department: 'Management',
        createdAt: new Date().toISOString(),
        status: 'active'
      };
      setUser(defaultOwner);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(defaultOwner));
    }

    if (savedRoles) {
      setRoles(JSON.parse(savedRoles));
    } else {
      // Create default roles
      const defaultRoles = createDefaultRoles();
      setRoles(defaultRoles);
      localStorage.setItem(ROLES_STORAGE_KEY, JSON.stringify(defaultRoles));
    }
  }, []);

  const getAllPermissions = (): Permission[] => {
    const resources = ['dashboard', 'inventory', 'sales', 'accounts', 'reports', 'production', 'operations', 'users'];
    const actions = ['create', 'read', 'update', 'delete', 'manage'];
    
    const permissions: Permission[] = [];
    resources.forEach(resource => {
      actions.forEach(action => {
        permissions.push({
          id: `${resource}-${action}`,
          name: `${action} ${resource}`,
          resource,
          action: action as any
        });
      });
    });
    
    return permissions;
  };

  const createDefaultRoles = (): Role[] => {
    const allPermissions = getAllPermissions();
    
    return [
      {
        id: 'owner',
        name: 'Owner',
        description: 'Full access to all features',
        permissions: allPermissions,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'manager',
        name: 'Manager',
        description: 'Management access with limited admin features',
        permissions: allPermissions.filter(p => p.action !== 'delete' || p.resource !== 'users'),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'sales',
        name: 'Sales Representative',
        description: 'Sales and customer management',
        permissions: allPermissions.filter(p => 
          ['dashboard', 'sales', 'inventory'].includes(p.resource) && 
          ['read', 'create', 'update'].includes(p.action)
        ),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'production',
        name: 'Production Manager',
        description: 'Production and inventory management',
        permissions: allPermissions.filter(p => 
          ['dashboard', 'production', 'inventory', 'operations'].includes(p.resource)
        ),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate login - in real app, this would call an API
    if (email === 'owner@business.com' && password === 'admin') {
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const hasPermission = (resource: string, action: string): boolean => {
    if (!user) return false;
    if (user.role === 'owner') return true;
    
    return user.permissions.some(p => 
      p.resource === resource && (p.action === action || p.action === 'manage')
    );
  };

  const createRole = (roleData: Omit<Role, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newRole: Role = {
      ...roleData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updatedRoles = [...roles, newRole];
    setRoles(updatedRoles);
    localStorage.setItem(ROLES_STORAGE_KEY, JSON.stringify(updatedRoles));
  };

  const updateRole = (id: string, updates: Partial<Role>) => {
    const updatedRoles = roles.map(role =>
      role.id === id ? { ...role, ...updates, updatedAt: new Date().toISOString() } : role
    );
    setRoles(updatedRoles);
    localStorage.setItem(ROLES_STORAGE_KEY, JSON.stringify(updatedRoles));
  };

  const deleteRole = (id: string) => {
    const updatedRoles = roles.filter(role => role.id !== id);
    setRoles(updatedRoles);
    localStorage.setItem(ROLES_STORAGE_KEY, JSON.stringify(updatedRoles));
  };

  const assignRole = (userId: string, roleId: string) => {
    const role = roles.find(r => r.id === roleId);
    if (role && user && user.id === userId) {
      const updatedUser = { ...user, role: roleId, permissions: role.permissions };
      setUser(updatedUser);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    roles,
    login,
    logout,
    hasPermission,
    createRole,
    updateRole,
    deleteRole,
    assignRole
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};