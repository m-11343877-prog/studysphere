// src/contexts/auth-context.tsx
"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  type User as FirebaseUser
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { dummyUsers } from '@/lib/dummy-data';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';


interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  firebaseUser: FirebaseUser | null;
  login: (email: string, password: string) => Promise<{success: boolean, error?: string}>;
  logout: () => void;
  signup: (email: string, password: string) => Promise<{success: boolean, error?: string}>;
  updateUser: (newUserData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Simulate a logged-in user by default
  const [user, setUser] = useState<User | null>(dummyUsers.find(u => u.id === 'user-1') || null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Default to logged in
  const [loading, setLoading] = useState(false); // Set to false to avoid loading screen
  const router = useRouter();


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        // In a real app, you'd fetch the user profile from your database using fbUser.uid
        const appUser = dummyUsers.find(u => u.id === 'user-1'); 
        setUser(appUser || null);
        setIsLoggedIn(true);
      } else {
        // To maintain the simulated logged-in state for the demo, we don't clear the user here.
        // In a real app, you would set user to null and isLoggedIn to false.
        // setUser(null);
        // setIsLoggedIn(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const fbUser = userCredential.user;
      setFirebaseUser(fbUser);
      const appUser = dummyUsers.find(u => u.id === 'user-1');
      setUser(appUser || null);
      setIsLoggedIn(true);
      setLoading(false);
      return { success: true };
    } catch (error: any) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };
  
  const signup = async (email: string, password: string) => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // In a real app, you'd create a user profile in your database here.
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };


  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setIsLoggedIn(false);
    router.push('/login');
  };

  const updateUser = (newUserData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...newUserData };
      setUser(updatedUser);
      // In a real app, you'd also update this on the server.
    }
  };
  
  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>; // Or a proper splash screen
  }


  return (
    <AuthContext.Provider value={{ isLoggedIn, user, firebaseUser, login, logout, signup, updateUser }}>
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
