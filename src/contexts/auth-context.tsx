// src/contexts/auth-context.tsx
"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { dummyUsers } from '@/lib/dummy-data';
import { User } from '@/lib/types';

interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  login: (email: string) => boolean;
  logout: () => void;
  updateUser: (newUserData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // In a real app, you'd verify a token here
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    if (loggedInUser) {
        const foundUser = dummyUsers.find(u => u.id === loggedInUser);
        if (foundUser) {
            setUser(foundUser);
            setIsLoggedIn(true);
        }
    }
  }, []);

  const login = (email: string) => {
    // This is a mock login. In a real app, you'd call an auth service.
    // For now, we'll just log in the first dummy user.
    const userToLogin = dummyUsers[0];
    setUser(userToLogin);
    setIsLoggedIn(true);
    sessionStorage.setItem('loggedInUser', userToLogin.id);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    sessionStorage.removeItem('loggedInUser');
  };

  const updateUser = (newUserData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...newUserData };
      setUser(updatedUser);
      // In a real app, you'd also update this on the server.
    }
  };


  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
