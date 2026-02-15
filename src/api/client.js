import axios from 'axios';
import { storage } from '../utils/storage';
import { authApi } from './auth';

const API_BASE_URL = 'http://localhost:9037';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = storage.getToken();
    if (token && !config.url.includes('/refresh')) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Handle token refresh
apiClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;

    const isAuthError = error.response?.status === 401;

    // IMPORTANT: only refresh if request had access token
    const hasAccessToken = originalRequest.headers?.Authorization;

    if (isAuthError && hasAccessToken && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const userId = storage.getUser()?.userId;
        if (!userId) throw new Error('No user ID');

        const response = await authApi.refreshToken({ userId });
        const token = response?.result?.token;
        storage.setToken(token);

        originalRequest.headers.Authorization = `Bearer ${response.token}`;

        return apiClient(originalRequest);
      } catch (refreshError) {
        storage.clearAuth();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
