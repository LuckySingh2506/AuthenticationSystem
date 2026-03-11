import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({ baseURL: BASE_URL });

export const registerUser = (data) =>
  api.post('/auth/signin', data);

export const loginUser = (data) =>
  api.post('/auth/login', data);

export const fetchAllUsers = (token) =>
  api.get('/users', {
    headers: { Authorization: `Bearer ${token}` },
  });

export default api;
