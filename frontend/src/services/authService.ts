import api from './api';
import { type LoginDTO } from '../types/Usuario';

export const authService = {
  login: async (data: LoginDTO): Promise<void> => {
    await api.post('/auth/login', data);
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
    window.location.href = '/login';
  },

  registrar: async (data: LoginDTO): Promise<string> => {
    const response = await api.post<string>('/usuarios/registrar', data);
    return response.data;
  },

  isAuthenticated: async (): Promise<boolean> => {
    try {
      await api.get('/pedidos/agenda');
      return true;
    } catch {
      return false;
    }
  }
};