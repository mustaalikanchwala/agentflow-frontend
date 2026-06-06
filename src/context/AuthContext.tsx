import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setError: (err: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize and check user session from existing token
  useEffect(() => {
    const checkSession = async () => {
      const token = localStorage.getItem('token');
      // If token is literally "undefined" (due to a previous login bug) or empty, clear and return
      if (!token || token === 'undefined') {
        localStorage.removeItem('token');
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/auth/me');
        const userData = response.data?.data || response.data;
        setUser(userData);
      } catch (err: any) {
        console.error('Session restoration failed:', err);
        localStorage.removeItem('token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();

    // Listen to global 401 unauthorized events from Axios response interceptors
    const handleUnauthorized = () => {
      setUser(null);
      setError('Session expired. Please log in again.');
    };

    window.addEventListener('auth-unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('auth-unauthorized', handleUnauthorized);
    };
  }, []);

  const login = async (email: string, password: string) => {
    setError(null);
    try {
      const response = await api.post('/auth/login', { email, password });
      const payload = response.data?.data || response.data;
      const { user: userData, token } = payload;
      
      if (token) {
        localStorage.setItem('token', token);
      }
      if (userData) {
        setUser(userData);
      }
    } catch (err: any) {
      const errMsg = err.response?.data?.message || 'Login failed. Please verify credentials.';
      setError(errMsg);
      throw new Error(errMsg);
    }
  };

  const register = async (email: string, password: string) => {
    setError(null);
    try {
      const response = await api.post('/auth/register', { email, password });
      const payload = response.data?.data || response.data;
      const { user: userData, token } = payload;
      
      if (token) {
        localStorage.setItem('token', token);
      }
      if (userData) {
        setUser(userData);
      }
    } catch (err: any) {
      const errMsg = err.response?.data?.message || 'Registration failed. Try again.';
      setError(errMsg);
      throw new Error(errMsg);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setError(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout, setError }}>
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
