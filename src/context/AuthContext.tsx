'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

const CORRECT_EMAIL = 'vencedor01pro@gmail.com';
const CORRECT_PASSWORD = '11223300';

interface AuthContextType {
  isAuthenticated: boolean | undefined;
  login: (email: string, pass: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    try {
      const storedAuth = localStorage.getItem('isAuthenticated');
      setIsAuthenticated(storedAuth === 'true');
    } catch (error) {
      setIsAuthenticated(false);
    }
  }, []);

  useEffect(() => {
     if (isAuthenticated !== undefined) {
        try {
            localStorage.setItem('isAuthenticated', String(isAuthenticated));
        } catch (error) {
            console.error("Could not write to localStorage", error);
        }
     }
  }, [isAuthenticated]);


  const login = (email: string, pass: string) => {
    if (email === CORRECT_EMAIL && pass === CORRECT_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      throw new Error('Email ou senha inválidos.');
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const value = { isAuthenticated, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
