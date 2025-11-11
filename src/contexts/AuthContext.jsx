import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUser } from '../utils/mock';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth token/user
    const storedUser = localStorage.getItem('greenhouse_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock login - in real app this would call GET API to IoT device
      if (email === 'admin@greenhouse.com' && password === 'password') {
        const userData = mockUser;
        setUser(userData);
        localStorage.setItem('greenhouse_user', JSON.stringify(userData));
        return { success: true };
      } else {
        return { success: false, error: 'Invalid email or password' };
      }
    } catch (error) {
      return { success: false, error: 'Login system error' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('greenhouse_user');
  };

  const value = {
    user,
    loading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};