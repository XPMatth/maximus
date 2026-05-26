import api from './api';
import { type Pedido, type PedidoDTO, type AgendaDia } from '../types/Pedido';

export const pedidoService = {
  cadastrar: async (dto: PedidoDTO): Promise<Pedido> => {
    const response = await api.post<Pedido>('/pedidos', dto);
    return response.data;
  },

  editar: async (id: number, dto: PedidoDTO): Promise<Pedido> => {
    const response = await api.put<Pedido>(`/pedidos/${id}`, dto);
    return response.data;
  },

  deletar: async (id: number): Promise<void> => {
    await api.delete(`/pedidos/${id}`);
  },

  listarPorDia: async (data: string): Promise<Pedido[]> => {
    const response = await api.get<Pedido[]>('/pedidos', { params: { data } });
    return response.data;
  },

  listarRotas: async (data: string): Promise<Pedido[]> => {
    const response = await api.get<Pedido[]>('/pedidos/rotas', { params: { data } });
    return response.data;
  },

  agenda: async (): Promise<AgendaDia[]> => {
    const response = await api.get<AgendaDia[]>('/pedidos/agenda');
    return response.data;
  },

  marcarEntregue: async (id: number): Promise<Pedido> => {
    const response = await api.patch<Pedido>(`/pedidos/${id}/entregar`);
    return response.data;
  },

  marcarDiaEntregue: async (data: string): Promise<Pedido[]> => {
    const response = await api.patch<Pedido[]>(`/pedidos/dia/${data}/entregar`);
    return response.data;
  },

  totalDia: async (data: string): Promise<number> => {
    const response = await api.get<{ totalDia: number }>('/pedidos/total-dia', { params: { data } });
    return response.data.totalDia;
  },

  valorFinal: async (id: number): Promise<number> => {
    const response = await api.get<{ valorFinal: number }>(`/pedidos/${id}/valor-final`);
    return response.data.valorFinal;
  }
};