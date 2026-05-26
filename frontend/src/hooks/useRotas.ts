import { useState, useCallback } from 'react';
import { pedidoService } from '../services/pedidoService';
import { type Pedido } from '../types/Pedido';

export const useRotas = (data: string) => {
  const [rotas, setRotas] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    try {
      setLoading(true);
      setErro(null);
      const pedidos = await pedidoService.listarRotas(data);
      setRotas(pedidos);
    } catch {
      setErro('Erro ao carregar rotas');
    } finally {
      setLoading(false);
    }
  }, [data]);

  const abrirMaps = (endereco: string) => {
    const enderecoFormatado = encodeURIComponent(endereco);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${enderecoFormatado}`,
      '_blank'
    );
  };

  return { rotas, loading, erro, carregar, abrirMaps };
};