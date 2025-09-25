
'use client';

import type { User, Role, Job, Application } from '@/lib/types';
import {
  users as initialUsers,
  jobs as initialJobs,
  applications as initialApplications,
} from '@/lib/mock-data';
import {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
  useCallback,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (
    name: string,
    email: string,
    password: string,
    role: Role
  ) => Promise<boolean>;
  logout: () => void;
  updateUser: (user: User) => Promise<void>;
  // Data management
  users: User[];
  jobs: Job[];
  applications: Application[];
  addJob: (job: Job) => void;
  addApplication: (application: Application) => void;
  updateApplicationStatus: (
    appId: string,
    status: Application['status']
  ) => void;
  getStudentById: (studentId: string) => User | undefined;
  getJobById: (jobId: string) => Job | undefined;
  getCompanyByEmployerId: (employerId: string) => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper functions for localStorage
const getFromStorage = <T>(key: string): T | null => {
  if (typeof window === 'undefined') return null;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage`, error);
    return null;
  }
};

const setToStorage = <T>(key: string, value: T) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing ${key} to localStorage`, error);
  }
};


export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const [users, setUsers] = useState<User[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    // Initialize auth
    const storedUser = getFromStorage<User | null>('yuvasetu-user');
    if (storedUser) {
      setUser(storedUser);
    }
    
    // Initialize data: Check if data exists in localStorage, if not, initialize from mock files.
    let storedUsers = getFromStorage<User[]>('yuvasetu-users');
    let storedJobs = getFromStorage<Job[]>('yuvasetu-jobs');
    let storedApplications = getFromStorage<Application[]>('yuvasetu-applications');

    if (!storedUsers) {
      storedUsers = initialUsers;
      setToStorage('yuvasetu-users', storedUsers);
    }
    if (!storedJobs) {
      storedJobs = initialJobs;
      setToStorage('yuvasetu-jobs', storedJobs);
    }
    if (!storedApplications) {
      storedApplications = initialApplications;
      setToStorage('yuvasetu-applications', storedApplications);
    }

    setUsers(storedUsers);
    setJobs(storedJobs);
    setApplications(storedApplications);

    setIsLoading(false);

  }, []);

  const updateUser = async (updatedUser: User) => {
      setUsers(prev => {
          const newUsers = prev.map(u => u.id === updatedUser.id ? updatedUser : u);
          setToStorage('yuvasetu-users', newUsers);
          return newUsers;
      });
      if (user && user.id === updatedUser.id) {
          const userToStore = { ...updatedUser };
          delete userToStore.password;
          setUser(userToStore);
          setToStorage('yuvasetu-user', userToStore);
      }
  };
  
  const getStudentById = (studentId: string) => {
    return users.find(u => u.role === 'student' && u.id === studentId);
  }

  const getJobById = (jobId: string) => {
      return jobs.find(j => j.id === jobId);
  }

  const getCompanyByEmployerId = (employerId: string) => {
      const employer = users.find(u => u.id === employerId);
      return employer?.company || 'Unknown Company';
  }

  const addJob = (job: Job) => {
    setJobs(prevJobs => {
      const newJobs = [job, ...prevJobs];
      setToStorage('yuvasetu-jobs', newJobs);
      return newJobs;
    });
  };

  const addApplication = (application: Application) => {
    setApplications(prev => {
      const newApps = [...prev, application];
      setToStorage('yuvasetu-applications', newApps);
      return newApps;
    });
  };

  const updateApplicationStatus = (appId: string, status: Application['status']) => {
    setApplications(prev => {
        const newApps = prev.map(app => app.id === appId ? { ...app, status } : app);
        setToStorage('yuvasetu-applications', newApps);
        return newApps;
    });
  };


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
      setToStorage('yuvasetu-user', userToStore);
      redirectToDashboard(userToStore);
      return true;
    }
    return false;
  };

  const signup = async (
    name: string,
    email: string,
    password: string,
    role: Role
  ): Promise<boolean> => {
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
      ...(role === 'student' && { skills: [], bio: '', linkedinUrl: '', githubUrl: '', resumeUrl: '' }),
      ...(role === 'employer' && { company: `${name}'s Company` }),
    };
    
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setToStorage('yuvasetu-users', updatedUsers);

    const userToStore = { ...newUser };
    delete userToStore.password;
    setUser(userToStore);
    setToStorage('yuvasetu-user', userToStore);
    redirectToDashboard(userToStore);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('yuvasetu-user');
    router.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        updateUser,
        users,
        jobs,
        applications,
        addJob,
        addApplication,
        updateApplicationStatus,
        getStudentById,
        getJobById,
        getCompanyByEmployerId,
      }}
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
