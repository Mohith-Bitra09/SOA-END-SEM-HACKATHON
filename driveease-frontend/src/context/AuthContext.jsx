import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('driveease_jwt') || null);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('driveease_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (username, password) => {
    const data = await authService.login(username, password);
    if (data.token) {
      setToken(data.token);
      localStorage.setItem('driveease_jwt', data.token);
      const userData = {
        username: data.username,
        email: data.email,
        role: data.role
      };
      setUser(userData);
      localStorage.setItem('driveease_user', JSON.stringify(userData));
    }
    return data;
  };

  const register = async (username, email, password, role) => {
    const data = await authService.register(username, email, password, role);
    if (data.token) {
      setToken(data.token);
      localStorage.setItem('driveease_jwt', data.token);
      const userData = {
        username: data.username,
        email: data.email,
        role: data.role
      };
      setUser(userData);
      localStorage.setItem('driveease_user', JSON.stringify(userData));
    }
    return data;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('driveease_jwt');
    localStorage.removeItem('driveease_user');
  };

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated: !!token, login, register, logout }}>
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
