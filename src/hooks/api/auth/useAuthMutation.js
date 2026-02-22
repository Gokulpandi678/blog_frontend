import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../../../api/auth';
import { storage } from '../../../utils/storage';
import toast from 'react-hot-toast';

// Login mutation
export const useLoginApi = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      const token = data?.result?.token;
      const user = data?.result;

      if (token && user) {
        storage.setToken(data?.result?.token);
      }

      navigate('/');
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong")
    }
  });
};

// Register mutation
export const useRegisterApi = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data, variables) => {
      setTimeout(() => {
        navigate(`/verify-otp`, { state: { email: variables.email } });
      }, 2000);
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong")
    }
  });
};

// Send OTP mutation
export const useSendOtpApi = () => {
  return useMutation({
    mutationFn: authApi.sendOtp,
    onSuccess: (data, variables) => {
      console.log('OTP sent successfully to:', variables.email);
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong")
    }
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
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong")
    }
  });
};

// Change password mutation
export const useChangePasswordApi = () => {
  return useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: () => {
      alert('Password changed successfully!');
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong")
    }
  });
};

// Refresh token mutation
export const useRefreshTokenApi = () => {
  return useMutation({
    mutationFn: authApi.refreshToken,
    onSuccess: (data) => {
      storage.setToken(data?.result?.token);
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong")
    }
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
      await fetch("http://localhost:9037/oauth/google/logout", {
        method: "GET",
        credentials: "include",
        redirect: "manual",
      });
      return Promise.resolve();
    },
    onSuccess: () => {
      setTimeout(() => {
        navigate('/login');
        toast.success("Logged out successfully")
      }, 1500);
    },
  });
};