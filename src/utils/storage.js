const TOKEN_KEY = 'token';
const THEME_KEY = 'theme';
const USER_KEY = 'user';

export const storage = {
  // Access Token
  getToken: () => localStorage.getItem(TOKEN_KEY),
  setToken: (token) => localStorage.setItem(TOKEN_KEY, token),
  removeToken: () => localStorage.removeItem(TOKEN_KEY),
  
  // Refresh Token
  getTheme: () => localStorage.getItem(THEME_KEY),
  setTheme: (theme) => localStorage.setItem(THEME_KEY, theme),
  removeTheme: () => localStorage.removeItem(THEME_KEY),
  
  // User
  getUser: () => {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  },
  setUser: (user) => localStorage.setItem(USER_KEY, JSON.stringify(user)),
  removeUser: () => localStorage.removeItem(USER_KEY),
  
  // Clear all auth data
  clearAuth: () => {
    storage.removeToken();
    storage.removeTheme();
    storage.removeUser();
  }
};