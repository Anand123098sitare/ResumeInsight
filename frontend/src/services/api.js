import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const API = axios.create({ baseURL: BASE });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('hiresense_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const register      = (data)      => API.post('/auth/register', data);
export const login         = (data)      => API.post('/auth/login', data);
export const analyzeResume = (formData)  => API.post('/analyze', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
});
export const getReports    = ()          => API.get('/reports');
export const getReportById = (id)        => API.get(`/reports/${id}`);

export default API;