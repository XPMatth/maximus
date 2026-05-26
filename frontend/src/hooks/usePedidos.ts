import { useState, useCallback } from 'react';
import { pedidoService } from '../services/pedidoService';
import { type Pedido, type PedidoDTO } from '../types/Pedido';

export const usePedidos = (data: string) => {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [totalDia, setTotalDia] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    try {
      setLoading(true);
      setErro(null);
      const [listaPedidos, total] = await Promise.all([
        pedidoService.listarPorDia(data),
        pedidoService.totalDia(data),
      ]);
      setPedidos(listaPedidos);
      setTotalDia(total);
    } catch {
      setErro('Não foi possível carregar os pedidos. Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  }, [data]);

  const cadastrar = async (dto: PedidoDTO) => {
    try {
      setLoading(true);
      setErro(null);
      await pedidoService.cadastrar(dto);
      setSucesso('Pedido cadastrado com sucesso!');
      await carregar();
      return true;
    } catch {
      setErro('Não foi possível cadastrar o pedido. Tente novamente.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const editar = async (id: number, dto: PedidoDTO) => {
    try {
      setLoading(true);
      setErro(null);
      await pedidoService.editar(id, dto);
      setSucesso('Pedido atualizado com sucesso!');
      await carregar();
      return true;
    } catch {
      setErro('Não foi possível editar o pedido. Tente novamente.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deletar = async (id: number) => {
    try {
      setLoading(true);
      setErro(null);
      await pedidoService.deletar(id);
      setSucesso('Pedido removido com sucesso!');
      await carregar();
      return true;
    } catch {
      setErro('Não foi possível remover o pedido. Tente novamente.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const marcarEntregue = async (id: number) => {
    try {
      setLoading(true);
      setErro(null);
      await pedidoService.marcarEntregue(id);
      setSucesso('Entrega confirmada!');
      await carregar();
      return true;
    } catch {
      setErro('Não foi possível confirmar a entrega. Tente novamente.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const marcarDiaEntregue = async () => {
    try {
      setLoading(true);
      setErro(null);
      await pedidoService.marcarDiaEntregue(data);
      setSucesso('Todas as entregas do dia confirmadas!');
      await carregar();
      return true;
    } catch {
      setErro('Não foi possível confirmar as entregas. Tente novamente.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    pedidos,
    totalDia,
    loading,
    erro,
    sucesso,
    carregar,
    cadastrar,
    editar,
    deletar,
    marcarEntregue,
    marcarDiaEntregue,
  };
};