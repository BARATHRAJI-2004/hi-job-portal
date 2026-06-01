import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null); // 'seeker' | 'employer' | 'admin'

  const login = (email, password, selectedRole) => {
    // Mock login
    const mockUsers = {
      seeker: { name: 'Rahul Sharma', email: 'rahul@email.com', avatar: 'RS' },
      employer: { name: 'TechCorp HR', email: 'hr@techcorp.com', avatar: 'TC' },
      admin: { name: 'Admin User', email: 'admin@hijob.com', avatar: 'AD' },
    };
    setUser(mockUsers[selectedRole]);
    setRole(selectedRole);
    return true;
  };

  const logout = () => {
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
