import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../utils/queryKeys';
import { authApi } from '../../../api/auth';
import { storage } from '../../../utils/storage';


// Get user profile
export const useProfileApi = (options = {}) => {
  return useQuery({
    queryKey: queryKeys.auth.profile(),
    queryFn: authApi.getProfile,
    enabled: !!storage.getToken(),
    retry: 1,
    staleTime: 1000 * 60 * 5,
    ...options,
  });
};

// Check if user is authenticated
export const useAuthStatusApi = () => {
  const token = storage.getToken();
  const user = storage.getUser();
  
  return {
    isAuthenticated: !!token,
    user,
    token,
  };
};