import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

export const useRegistro = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const validar = (username: string, password: string, confirmarSenha: string) => {
    if (username.length < 3) {
      setErro('Usuário deve ter no mínimo 3 caracteres');
      return false;
    }
    if (password.length < 8) {
      setErro('Senha deve ter no mínimo 8 caracteres');
      return false;
    }
    if (password !== confirmarSenha) {
      setErro('As senhas não coincidem');
      return false;
    }
    return true;
  };

  const registrar = async (username: string, password: string, confirmarSenha: string) => {
    if (!validar(username, password, confirmarSenha)) return;
    try {
      setLoading(true);
      setErro(null);
      await authService.registrar({ username, password });
      navigate('/login');
    } catch {
      setErro('Erro ao criar usuário. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return { registrar, loading, erro };
};