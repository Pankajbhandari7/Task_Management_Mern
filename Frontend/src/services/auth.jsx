import api from './api';

export const signup = (email, password) => {
  return api.post('/auth/signup', { email, password });
};

export const login = (email, password) => {
  return api.post('/auth/login', { email, password });
};

export const logout = () => {
  localStorage.removeItem('token');
};
