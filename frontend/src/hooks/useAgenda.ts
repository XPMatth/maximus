import { useState, useCallback } from 'react';
import { pedidoService } from '../services/pedidoService';
import { type AgendaDia } from '../types/Pedido';

export const useAgenda = () => {
  const [agenda, setAgenda] = useState<AgendaDia[]>([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    try {
      setLoading(true);
      setErro(null);
      const data = await pedidoService.agenda();
      setAgenda(data);
    } catch {
      setErro('Erro ao carregar agenda');
    } finally {
      setLoading(false);
    }
  }, []);

  return { agenda, loading, erro, carregar };
};