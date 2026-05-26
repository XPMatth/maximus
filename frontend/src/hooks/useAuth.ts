import { useState } from 'react';
import { authService } from '../services/authService';
import { type LoginDTO } from '../types/Usuario';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const login = async (data: LoginDTO) => {
    try {
      setLoading(true);
      setErro(null);
      await authService.login(data);
      return true;
    } catch {
      setErro('Usuário ou senha inválidos');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authService.logout();
  };

  return { login, logout, loading, erro };
};