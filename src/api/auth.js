import { apiClient } from './client';

export const authApi = {
  register: (data) => apiClient.post('/auth/register', data),
  
  login: (data) => apiClient.post('/auth/login', data),
  
  sendOtp: (data) => apiClient.post('/auth/sendOtp', data),
  
  verifyOtp: (data) => apiClient.post('/auth/verifyOtp', data),
  
  getProfile: () => apiClient.get('/auth/getProfile'),
  
  refreshToken: (data) => apiClient.post('/auth/refresh', data),
  
  changePassword: (data) => apiClient.put('/auth/changePassword', data),
};