import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach JWT token to headers for protected routes
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('driveease_jwt');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authService = {
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    return response.data;
  },
  register: async (username, email, password, role = 'ROLE_USER') => {
    const response = await api.post('/auth/register', { username, email, password, role });
    return response.data;
  },
};

export const vehicleService = {
  getAll: async (status = '') => {
    const query = status ? `?status=${status}` : '';
    const response = await api.get(`/vehicles${query}`);
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/vehicles/${id}`);
    return response.data;
  },
  create: async (vehicleData) => {
    const response = await api.post('/vehicles', vehicleData);
    return response.data;
  },
};

export const bookingService = {
  create: async (bookingData) => {
    const response = await api.post('/bookings', bookingData);
    return response.data;
  },
  getAllBookings: async () => {
    const response = await api.get('/bookings');
    return response.data;
  },
  getUserBookings: async (username) => {
    const response = await api.get(`/bookings/user/${username}`);
    return response.data;
  },
  cancel: async (bookingId) => {
    const response = await api.put(`/bookings/${bookingId}/cancel`);
    return response.data;
  },
};

export default api;
