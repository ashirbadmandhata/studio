'use client';

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from 'react';
import { useRouter } from 'next/navigation';
import {
  useUser,
  useAuth as useFirebaseAuth,
  useFirestore,
  useMemoFirebase,
} from '@/firebase';
import {
  initiateEmailSignIn,
  initiateEmailSignUp,
} from '@/firebase/non-blocking-login';
import { User, onIdTokenChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { User as AppUser, UserRole } from '@/lib/types';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  login: (email: string, pass: string, role: UserRole) => void;
  signup: (
    email: string,
    pass: string,
    name: string,
    designation: string,
    department: string,
    role: UserRole
  ) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const auth = useFirebaseAuth();
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    if (!auth) {
      return;
    }
    const unsub = onIdTokenChanged(auth, async (user) => {
      if (user) {
        const userDoc = await getDoc(doc(firestore, 'users', user.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data() as AppUser;
          setUser(userData);
        } else {
          // Handle case where user exists in Auth but not in Firestore
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, [auth, firestore]);

  const login = (email: string, pass: string, role: UserRole) => {
    initiateEmailSignIn(auth, email, pass);
  };

  const signup = (
    email: string,
    pass: string,
    name: string,
    designation: string,
    department: string,
    role: UserRole
  ) => {
    initiateEmailSignUp(auth, email, pass);
    const user = auth.currentUser;
    if (user) {
      const newUser: AppUser = {
        id: user.uid,
        name,
        email,
        designation,
        department,
        role,
        avatar: `https://i.pravatar.cc/150?u=${user.uid}`,
        dateOfJoining: new Date().toISOString(),
        salary: 0,
        status: 'Active',
      };
      setDocumentNonBlocking(doc(firestore, 'users', user.uid), newUser, {
        merge: true,
      });
    }
  };

  const logout = () => {
    auth.signOut();
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
