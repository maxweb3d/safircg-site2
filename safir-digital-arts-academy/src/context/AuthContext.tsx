import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => Promise<void>;
  logout: () => void;
  enrollInCourse: (courseId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('safir_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string) => {
    // Mock login
    const newUser: User = {
      id: 'u1',
      name: 'کاربر آزمایشی',
      email: email,
      role: 'student',
      enrolledCourses: [],
      progress: {},
      wishlist: [],
    };
    setUser(newUser);
    localStorage.setItem('safir_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('safir_user');
  };

  const enrollInCourse = (courseId: string) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      enrolledCourses: [...new Set([...user.enrolledCourses, courseId])],
    };
    setUser(updatedUser);
    localStorage.setItem('safir_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, enrollInCourse }}>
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
