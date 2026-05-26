export interface Pedido {
  id: number;
  nomeDestinatario: string;
  enderecoDestinatario: string;
  perecivel: boolean;
  valor: number;
  dataCadastro: string;
  dataEntrega: string;
  diaProgramado: string;
  entregue: boolean;
  dataEntregaRealizada?: string;
}

export interface PedidoDTO {
  nomeDestinatario: string;
  enderecoDestinatario: string;
  perecivel: boolean;
  valor: number;
}

export interface AgendaDia {
  data: string;
  totalPedidos: number;
  entregues: number;
  capacidadeRestante: number;
  valorEstimado: number;
}