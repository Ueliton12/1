import axios from 'axios';

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

instance.interceptors.request.use((config) => {
  let token;
  if (config.url.startsWith('/admin') || config.url.startsWith('/products')) {
    token = localStorage.getItem('adminToken');
  } else {
    token = localStorage.getItem('token') || localStorage.getItem('adminToken');
  }
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log('Enviando token:', token);
  }
  return config;
});

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      console.error('Erro de autenticação:', error.response.status);
      if (error.config.url.startsWith('/admin') || error.config.url.startsWith('/products')) {
        localStorage.removeItem('adminToken');
        window.location.href = '/admin-login';
      } else {
        localStorage.removeItem('token');
        window.location.reload();
      }
    }
    return Promise.reject(error);
  }
);

export default instance;