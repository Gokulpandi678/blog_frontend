import React, { createContext, useContext } from 'react';
import { useLoginApi, useLogoutApi } from '../hooks/api/auth/useAuthMutation';
import { useAuthStatusApi, useProfileApi } from '../hooks/api/auth/useAuth';
import { storage } from '../utils/storage';


const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const { isAuthenticated, user: storedUser } = useAuthStatusApi();
  const logoutMutation = useLogoutApi();
  const loginMutation = useLoginApi();
  
  // Fetch profile only if authenticated
  const { 
    data: profile, 
    isLoading, 
    error 
  } = useProfileApi({
    enabled: isAuthenticated,
  });

  // Use profile from API if available, otherwise use stored user
  const user = profile?.result || storedUser;
  if(user)
    storage.setUser(user);

  const logout = async () => {
    logoutMutation.mutate();
  };

  const login = async(data) => {
    loginMutation.mutateAsync(data);
  }

  const value = {
    user,
    isAuthenticated,
    isLoading,
    error,
    logout,
    login
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};