import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  register: async (username: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { username, email, password });
    return response.data;
  },
  login: async (email: string, password: string) => {
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);
    const response = await api.post('/auth/login', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
  me: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

export const upload = {
  file: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};

export const tasks = {
  create: async (filePath: string, fileType: 'image' | 'video') => {
    const response = await api.post('/tasks', { file_path: filePath, file_type: fileType });
    return response.data;
  },
  list: async (page = 1, pageSize = 10) => {
    const response = await api.get('/tasks', { params: { page, page_size: pageSize } });
    return response.data;
  },
  get: async (id: string) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },
};

export default api;
