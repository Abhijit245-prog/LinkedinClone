import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as authService from '../services/authService';
import { getToken, getUser, setToken, setUser, clearAuth } from '../utils/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    const storedUser = getUser();
    if (token && storedUser) {
      setUserState(storedUser);
    }
    setLoading(false);
  }, []);

  const signup = async (data) => {
    const result = await authService.signup(data);
    setToken(result.token);
    setUser(result.user);
    setUserState(result.user);
    return result;
  };

  const login = async (data) => {
    const result = await authService.login(data);
    setToken(result.token);
    setUser(result.user);
    setUserState(result.user);
    return result;
  };

  const logout = () => {
    clearAuth();
    setUserState(null);
  };

  const updateUser = useCallback((userData) => {
    setUser(userData);
    setUserState(userData);
  }, []);

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    signup,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
