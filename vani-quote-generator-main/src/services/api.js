import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
});

// Request interceptor — attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor — handle token expiry
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const signup = (data) => api.post('/api/auth/signup', data);
export const login = (data) => api.post('/api/auth/login', data);
export const getMe = () => api.get('/api/auth/me');
export const generateQuotes = (data) => api.post('/api/generate', data);
export const getHistory = () => api.get('/api/history');
export const getHistoryById = (id) => api.get(`/api/history/${id}`);
export const deleteHistory = (id) => api.delete(`/api/history/${id}`);
export const getFavorites = () => api.get('/api/favorites', {
  headers: { 'Cache-Control': 'no-cache' }
});
export const addFavorite = (quoteItemId) => api.post('/api/favorites', { quoteItemId });
export const removeFavorite = (id) => api.delete(`/api/favorites/${id}`);

export default api;
