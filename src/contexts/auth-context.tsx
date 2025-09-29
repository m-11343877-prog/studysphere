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
import { getUser, createUser, updateUser as updateFirestoreUser } from '@/lib/firestore-service';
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
  updateUser: (newUserData: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const createNewUserFromFirebaseAuth = async (fbUser: FirebaseUser): Promise<User> => {
    const isStudent = fbUser.email?.endsWith('@moe-dl.edu.my') ?? false;
    const name = fbUser.displayName || fbUser.email?.split('@')[0] || 'New User';

    const newUser: User = {
        id: fbUser.uid,
        name: name,
        displayName: name,
        email: fbUser.email!,
        role: isStudent ? 'student' : 'teacher',
        avatarUrl: `https://picsum.photos/seed/${fbUser.uid}/200/200`,
        points: 0,
        school: "School Name", // Default school name
        aboutMe: "", // aboutMe is empty on creation
    };
    await createUser(newUser);
    return newUser;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        let appUser = await getUser(fbUser.uid);
        // If user exists in Firebase Auth but not in Firestore DB, create it.
        if (!appUser) {
            console.log("User not found in Firestore, creating new profile...");
            appUser = await createNewUserFromFirebaseAuth(fbUser);
        }
        setUser(appUser);
        setIsLoggedIn(true);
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
      // setLoading(false) is handled by the onAuthStateChanged effect
      return { success: true };
    } catch (error: any) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };
  
  const signup = async (email: string, password: string, name: string, school: string) => {
    setLoading(true);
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
        aboutMe: "",
      };
      
      await createUser(newUser);
      setUser(newUser);
      setIsLoggedIn(true);
      
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    } finally {
        setLoading(false);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setFirebaseUser(null);
    setIsLoggedIn(false);
    router.push('/login');
  };

  const updateUser = async (newUserData: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...newUserData };
    setUser(updatedUser);
    await updateFirestoreUser(user.id, newUserData);
  };
  
  if (loading) {
    return (
        <div className="flex justify-center items-center h-screen bg-background">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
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
