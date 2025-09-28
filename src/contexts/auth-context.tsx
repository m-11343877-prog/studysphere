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
import { dummyUsers, dummyPosts } from '@/lib/dummy-data';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';


interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  firebaseUser: FirebaseUser | null;
  login: (email: string, password: string) => Promise<{success: boolean, error?: string}>;
  logout: () => void;
  signup: (email: string, password: string, name: string, school: string) => Promise<{success: boolean, error?: string}>;
  updateUser: (newUserData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Seed a default user to ensure data integrity for posts
const seedInitialUser = () => {
    const cikguAhmadExists = dummyUsers.some(u => u.email === 'ahmad@gmail.com');
    if (!cikguAhmadExists) {
        const cikguAhmad: User = { 
            id: 'user-1', 
            name: 'Ahmad Farid', 
            displayName: 'Cikgu Ahmad', 
            email: 'ahmad@gmail.com', 
            avatarUrl: 'https://picsum.photos/seed/user1/200/200', 
            role: 'teacher', 
            points: 1250, 
            school: 'SMK Taman Indah', 
            aboutMe: 'Passionate Science teacher from SMK Taman Indah. Focused on making learning interactive and fun. Always looking for new ways to engage students.' 
        };
        dummyUsers.push(cikguAhmad);

        // Re-assign author for relevant posts
        dummyPosts.forEach(post => {
            if (['post-1', 'post-5'].includes(post.id)) {
                post.author = cikguAhmad;
            }
        });
    }
};

seedInitialUser();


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
        // Find user in our dummy data by email
        const appUser = dummyUsers.find(u => u.email === fbUser.email);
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
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const fbUser = userCredential.user;
      
      const appUser = dummyUsers.find(u => u.email === fbUser.email);
      if (appUser) {
        setFirebaseUser(fbUser);
        setUser(appUser);
        setIsLoggedIn(true);
      } else {
         // This case should ideally not happen if signup is the only entry point
         // But as a fallback, let's create a profile.
         const newUser: User = {
            id: fbUser.uid,
            name: fbUser.displayName || 'New User',
            displayName: fbUser.displayName || 'New User',
            email: fbUser.email!,
            avatarUrl: `https://picsum.photos/seed/${fbUser.uid}/200/200`,
            role: fbUser.email!.endsWith('@moe-dl.edu.my') ? 'student' : 'teacher',
            points: 0,
            school: 'Unknown',
            aboutMe: "",
         };
         dummyUsers.push(newUser);
         setUser(newUser);
         setIsLoggedIn(true);
      }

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
      
      // Create a new user profile
      const newUser: User = {
        id: fbUser.uid,
        name: name,
        displayName: name,
        email: email,
        avatarUrl: `https://picsum.photos/seed/${fbUser.uid}/200/200`,
        role: isStudent ? 'student' : 'teacher',
        points: 0,
        school: school,
        aboutMe: "",
      };
      
      // Add the new user to our "database"
      dummyUsers.push(newUser);
      
      // Set the new user as the current user
      setFirebaseUser(fbUser);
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
        
        // Update the user in the dummyUsers array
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
