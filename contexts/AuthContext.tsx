import * as React from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
}

const mockUsers: Record<Role, User> = {
  admin: { name: 'Admin User', role: 'admin', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
  manager: { name: 'Manager User', role: 'manager', avatar: 'https://randomuser.me/api/portraits/women/2.jpg' },
  hr: { name: 'HR Specialist', role: 'hr', avatar: 'https://randomuser.me/api/portraits/men/3.jpg' },
  employee: { name: 'Employee User', role: 'employee', avatar: 'https://randomuser.me/api/portraits/women/4.jpg' },
};

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = React.useState<User | null>(() => {
    const savedRole = localStorage.getItem('userRole') as Role | null;
    return savedRole ? mockUsers[savedRole] : null;
  });

  const login = (role: Role) => {
    const userToLogin = mockUsers[role];
    if (userToLogin) {
      setUser(userToLogin);
      localStorage.setItem('userRole', role);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userRole');
  };

  React.useEffect(() => {
      if(!user) {
          login('admin'); // Default login for demo
      }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
