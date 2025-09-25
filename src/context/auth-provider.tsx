'use client';

import type { User, Role } from '@/lib/types';
import { users } from '@/lib/mock-data';
import {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string, role: Role) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('yuvasetu-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
      localStorage.removeItem('yuvasetu-user');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const redirectToDashboard = (user: User) => {
    switch (user.role) {
      case 'student':
        router.push('/student');
        break;
      case 'employer':
        router.push('/employer');
        break;
      case 'admin':
        router.push('/admin');
        break;
      default:
        router.push('/');
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );
    if (foundUser) {
      const userToStore = { ...foundUser };
      delete userToStore.password;
      setUser(userToStore);
      localStorage.setItem('yuvasetu-user', JSON.stringify(userToStore));
      redirectToDashboard(userToStore);
      return true;
    }
    return false;
  };
  
  const signup = async (name: string, email: string, password: string, role: Role): Promise<boolean> => {
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return false; // User already exists
    }

    const newUser: User = {
      id: `${role}-${Date.now()}`,
      name,
      email,
      password, // In a real app, you'd hash this
      role,
      avatarUrl: `https://picsum.photos/seed/${Date.now()}/100/100`,
      ...(role === 'student' && { skills: [] }),
      ...(role === 'employer' && { company: `${name}'s Company` }),
    };
    
    // This is mock data handling. In a real app, you'd post to your backend.
    users.push(newUser);

    const userToStore = { ...newUser };
    delete userToStore.password;
    setUser(userToStore);
    localStorage.setItem('yuvasetu-user', JSON.stringify(userToStore));
    redirectToDashboard(userToStore);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('yuvasetu-user');
    router.push('/');
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout }}
    >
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

export function useRequireAuth(requiredRole: Role) {
  const auth = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!auth.isLoading) {
      if (!auth.user || auth.user.role !== requiredRole) {
        router.replace(`/login?redirect=${pathname}`);
      }
    }
  }, [auth.isLoading, auth.user, requiredRole, router, pathname]);

  return auth;
}
