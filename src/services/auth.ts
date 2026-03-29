import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api';

export const register = async (data: any) => {
  return axios.post(`${API_URL}/register`, data);
};

export const login = async (data: any) => {
  return axios.post(`${API_URL}/login`, data);
};

export const getUser = async () => {
  const token = localStorage.getItem('token');

  return axios.get(`${API_URL}/user`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};