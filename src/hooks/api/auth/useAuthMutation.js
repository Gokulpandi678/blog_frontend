import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../../../api/auth';
import { storage } from '../../../utils/storage';
import { queryKeys } from '../../../utils/queryKeys';

// Login mutation
export const useLoginApi = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      const token = data?.result?.token;
      const user = data?.result;
      console.log(token && user)
      if(token && user){ 
        storage.setToken(data?.result?.token);
      }

      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile() });
      
      // Redirect to dashboard
      navigate('/');
    },
  });
};

// Register mutation
export const useRegisterApi = () => {
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data, variables) => {
      // Navigate to OTP verification page
      setTimeout(() => {
        navigate(`/verify-otp/${variables.email}`, { state: { email: variables.email } });
      }, 2000);
    },
  });
};

// Send OTP mutation
export const useSendOtpApi = () => {
  return useMutation({
    mutationFn: authApi.sendOtp,
    onSuccess: (data, variables) => {
      console.log('OTP sent successfully to:', variables.email);
    },
  });
};

// Verify OTP mutation
export const useVerifyOtpApi = () => {
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: authApi.verifyOtp,
    onSuccess: () => {
      navigate('/login', { 
        state: { message: 'Email verified successfully! Please login.' } 
      });
    },
  });
};

// Change password mutation
export const useChangePasswordApi = () => {
  return useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: () => {
      alert('Password changed successfully!');
    },
  });
};

// Refresh token mutation
export const useRefreshTokenApi = () => {
  return useMutation({
    mutationFn: authApi.refreshToken,
    onSuccess: (data) => {
      storage.setToken(data?.result?.token);
    },
  });
};

// Logout mutation
export const useLogoutApi = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: async () => {
      storage.clearAuth();
      queryClient.clear();
      return Promise.resolve();
    },
    onSuccess: () => {
      navigate('/login');
    },
  });
};