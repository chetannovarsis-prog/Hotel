import axios from 'axios';
import { toast } from 'react-toastify';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

let isHandlingAuthError = false;

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hotel_admin_token');

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || 'Session expired. Please log in again.';

    if (status === 401 && window.location.pathname !== '/login') {
      if (!isHandlingAuthError) {
        isHandlingAuthError = true;
        localStorage.removeItem('hotel_admin_token');
        localStorage.removeItem('hotel_admin_user');
        toast.error(message);

        window.setTimeout(() => {
          window.location.replace('/login');
        }, 150);
      }
    }

    return Promise.reject(error);
  }
);

export default api;