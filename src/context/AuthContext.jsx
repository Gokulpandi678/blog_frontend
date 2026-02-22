import React, { createContext } from 'react';
import { useAuthStatusApi, useProfileApi } from '../hooks/api/auth/useAuthQuery';
import { storage } from '../utils/storage';
import { useLogoutApi } from '../hooks/api/auth/useAuthMutation';


export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const { isAuthenticated, user: storedUser } = useAuthStatusApi();
    const logoutApi = useLogoutApi();

  const { 
    data: profile, 
    isLoading, 
    error 
  } = useProfileApi({
    enabled: isAuthenticated,
  });

  const user = profile?.result || storedUser;
  if(user)
    storage.setUser(user);

  const logout = () => logoutApi.mutate();

  const value = {
    user,
    isAuthenticated,
    isLoading,
    error,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};