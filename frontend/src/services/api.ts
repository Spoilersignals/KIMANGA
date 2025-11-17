import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  googleAuth: (token: string) => api.post('/auth/google', { token }),
  getCurrentUser: () => api.get('/auth/me'),
  verifyEmail: (email: string, code: string) => api.post('/auth/verify-email', { email, code }),
};

export const designAPI = {
  getAll: () => api.get('/designs'),
  getById: (id: string) => api.get(`/designs/${id}`),
  create: (data: any) => api.post('/designs', data),
  update: (id: string, data: any) => api.put(`/designs/${id}`, data),
  delete: (id: string) => api.delete(`/designs/${id}`),
};

export const orderAPI = {
  getAll: () => api.get('/orders'),
  getById: (id: string) => api.get(`/orders/${id}`),
  create: (data: any) => api.post('/orders', data),
  approve: (id: string, data: any) => api.put(`/orders/${id}/approve`, data),
  track: (id: string) => api.get(`/orders/${id}/track`),
  confirmPayment: (id: string, data: any) => api.post(`/orders/${id}/confirm-payment`, data),
};

export const garmentAPI = {
  getAll: (type?: string) => api.get('/garments', { params: { type } }),
  getById: (id: string) => api.get(`/garments/${id}`),
};

export const templateAPI = {
  getAll: (params?: any) => api.get('/templates', { params }),
  getById: (id: string) => api.get(`/templates/${id}`),
  create: (data: any) => api.post('/templates', data),
  download: (id: string) => api.post(`/templates/${id}/download`),
};

export const artistAPI = {
  getDashboard: () => api.get('/artists/dashboard'),
  updateProfile: (data: any) => api.put('/artists/profile', data),
  getOrders: () => api.get('/artists/orders'),
  getOrderById: (id: string) => api.get(`/artists/orders/${id}`),
};

export const adminAPI = {
  getUsers: (params?: any) => api.get('/admin/users', { params }),
  getOrders: (params?: any) => api.get('/admin/orders', { params }),
  updateOrderStatus: (id: string, data: any) => api.put(`/admin/orders/${id}/status`, data),
  getReports: () => api.get('/admin/reports'),
  createGarment: (data: any) => api.post('/admin/garments', data),
  updateGarment: (id: string, data: any) => api.put(`/admin/garments/${id}`, data),
  deleteGarment: (id: string) => api.delete(`/admin/garments/${id}`),
};

export const paymentAPI = {
  createIntent: (orderId: string) => api.post('/payments/create-intent', { orderId }),
  confirm: (paymentIntentId: string) => api.post('/payments/confirm', { paymentIntentId }),
  getHistory: () => api.get('/payments/history'),
};
