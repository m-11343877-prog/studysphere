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
import type { User } from '@/lib/types';
import { dummyUsers, addNewUser } from '@/lib/dummy-data';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{success: boolean, error?: string}>;
  logout: () => void;
  signup: (email: string, password: string, name: string, school: string) => Promise<{success: boolean, error?: string}>;
  updateUser: (newUserData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        // In a real app, you'd fetch the user profile from a database.
        // For this prototype, we'll find the user in our dummy data.
        const appUser = dummyUsers.find((u) => u.id === fbUser.uid);
        setUser(appUser || null);
        setIsLoggedIn(!!appUser);
      } else {
        setUser(null);
        setIsLoggedIn(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // onAuthStateChanged will handle setting the user state
      setLoading(false);
      return { success: true };
    } catch (error: any) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };
  
  const signup = async (email: string, password: string, name: string, school: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const fbUser = userCredential.user;
      
      const isStudent = email.endsWith('@moe-dl.edu.my');
      
      const newUser: User = {
        id: fbUser.uid,
        name: name,
        displayName: name,
        email: fbUser.email!,
        role: isStudent ? 'student' : 'teacher',
        avatarUrl: `https://picsum.photos/seed/${fbUser.uid}/200/200`,
        points: 0,
        school: school,
        aboutMe: "", // aboutMe is empty on creation
      };
      
      addNewUser(newUser); // Add to our in-memory user list
      setUser(newUser);
      setIsLoggedIn(true);
      
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setFirebaseUser(null);
    setIsLoggedIn(false);
    router.push('/login');
  };

  const updateUser = (newUserData: Partial<User>) => {
    setUser(prevUser => {
        if (!prevUser) return null;
        const updatedUser = { ...prevUser, ...newUserData };
        // Update in our dummy data as well
        const userIndex = dummyUsers.findIndex(u => u.id === prevUser.id);
        if (userIndex !== -1) {
            dummyUsers[userIndex] = updatedUser;
        }
        return updatedUser;
    });
  };
  
  if (loading) {
    return (
        <div className="flex justify-center items-center h-screen">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    );
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, firebaseUser, loading, login, logout, signup, updateUser }}>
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
