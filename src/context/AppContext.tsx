import { createContext, useContext, useState, ReactNode } from 'react';

export type Role = 'employee' | 'manager' | 'admin';
export type Quarter = 'Q1' | 'Q2' | 'Q3' | 'Q4';

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  currentQuarter: Quarter;
  setCurrentQuarter: (quarter: Quarter) => void;
  isAuthenticated: boolean;
  login: (role: Role) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<Role>('employee');
  const [currentQuarter, setCurrentQuarter] = useState<Quarter>('Q1');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (selectedRole: Role) => {
    setRole(selectedRole);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        currentQuarter,
        setCurrentQuarter,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
