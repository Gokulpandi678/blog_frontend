import { apiClient } from './client';

export const authApi = {
  // Register new user
  register: (data) => apiClient.post('/auth/register', data),
  
  // Login user
  login: (data) => apiClient.post('/auth/login', data),
  
  // Send OTP
  sendOtp: (data) => apiClient.post('/auth/sendOtp', data),
  
  // Verify OTP
  verifyOtp: (data) => apiClient.post('/auth/verifyOtp', data),
  
  // Get user profile
  getProfile: () => apiClient.get('/auth/getProfile'),
  
  // Refresh token
  refreshToken: (data) => apiClient.post('/auth/refresh', data),
  
  // Change password
  changePassword: (data) => apiClient.put('/auth/changePassword', data),
};