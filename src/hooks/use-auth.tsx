"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type UserRole = 'admin' | 'employee' | 'hr';
export interface User {
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // This code runs only on the client
    try {
      const storedUser = localStorage.getItem('payroll-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('payroll-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email: string, role: UserRole) => {
    const name = email.split('@')[0].replace(/[._]/g, ' ');
    const formattedName = name.split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ');
    
    let avatarImage;
    if (role === 'admin') {
      avatarImage = PlaceHolderImages.find(img => img.id === 'admin-avatar')?.imageUrl;
    } else {
      avatarImage = PlaceHolderImages.find(img => img.id === 'employee-avatar')?.imageUrl;
    }

    const newUser: User = { 
        name: formattedName, 
        email, 
        role,
        avatar: avatarImage || `https://picsum.photos/seed/${email}/100/100`
    };
    localStorage.setItem('payroll-user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('payroll-user');
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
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
