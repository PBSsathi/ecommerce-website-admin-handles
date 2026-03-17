"use client";

import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Helper functions for cookie management
const getCookie = (name) => {
  if (typeof document === 'undefined') return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
};

const setCookie = (name, value, options = {}) => {
  if (typeof document === 'undefined') return;
  let cookieString = `${name}=${value}`;
  
  if (options.maxAge) {
    cookieString += `; max-age=${options.maxAge}`;
  }
  if (options.path) {
    cookieString += `; path=${options.path}`;
  }
  
  document.cookie = cookieString;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({ user_id: '', name: '', email: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for authentication cookie when the component mounts
    const token = getCookie('token');
    
    if (token) {
      const name = getCookie('name');
      const user_id = getCookie('user_id');
      const email = getCookie('email');
      
      if (user_id && name && email) {
        setIsAuthenticated(true);
        setUser({ user_id, name, email });
      }
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setIsAuthenticated(true);
    setUser({ user_id: userData.id, name: userData.name, email: userData.email });
    
    // Set cookies for persistence
    setCookie('token', 'authenticated', { path: '/' });
    setCookie('user_id', userData.id, { path: '/' });
    setCookie('name', userData.name, { path: '/' });
    setCookie('email', userData.email, { path: '/' });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser({ user_id: '', name: '', email: '' });

    // Clear cookies on logout
    setCookie('isAuthenticated', '', { maxAge: -1 });
    setCookie('token', '', { maxAge: -1 });
    setCookie('name', '', { maxAge: -1 });
    setCookie('user_id', '', { maxAge: -1 });
    setCookie('email', '', { maxAge: -1 });
    
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('auth-store');
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};