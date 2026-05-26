import { useState, useCallback } from 'react';

interface Toast {
  mensagem: string;
  tipo: 'sucesso' | 'erro' | 'aviso';
}

export const useToast = () => {
  const [toast, setToast] = useState<Toast | null>(null);

  const mostrar = useCallback((mensagem: string, tipo: Toast['tipo'] = 'sucesso') => {
    setToast({ mensagem, tipo });
  }, []);

  const fechar = useCallback(() => {
    setToast(null);
  }, []);

  return { toast, mostrar, fechar };
};