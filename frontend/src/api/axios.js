import axios from 'axios';

const resolveBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    const raw = import.meta.env.VITE_API_URL.replace(/\/$/, '');
    return raw.endsWith('/api') ? raw : `${raw}/api`;
  }
  return import.meta.env.DEV ? 'http://localhost:5001/api' : '/api';
};

const api = axios.create({
  baseURL: resolveBaseUrl(),
});

export default api;
