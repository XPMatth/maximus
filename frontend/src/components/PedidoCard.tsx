import { type Pedido } from '../types/Pedido';

const formatarData = (data: string) => {
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
};

interface Props {
  pedido: Pedido;
  onEntregar?: (id: number) => void;
  onEditar?: (pedido: Pedido) => void;
  onDeletar?: (id: number) => void;
  onClick?: (pedido: Pedido) => void;
}

const PedidoCard = ({ pedido, onEntregar, onEditar, onDeletar, onClick }: Props) => {
  const hoje = new Date().toISOString().split('T')[0];
  const atrasado = !pedido.entregue && pedido.dataEntrega < hoje;

  return (
    <div
      onClick={() => onClick?.(pedido)}
      className={`p-4 rounded-xl border shadow-sm cursor-pointer transition hover:shadow-md
        ${pedido.entregue
          ? 'bg-green-50 border-green-200'
          : atrasado
          ? 'bg-red-50 border-red-200'
          : pedido.perecivel
          ? 'bg-yellow-50 border-yellow-200'
          : 'bg-white border-gray-200'
        }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold text-gray-800">{pedido.nomeDestinatario}</p>
          <p className="text-sm text-gray-500">{pedido.enderecoDestinatario}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          {pedido.perecivel && (
            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
              Perecível
            </span>
          )}
          {pedido.entregue && (
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
              Entregue
            </span>
          )}
          {atrasado && (
            <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
              Atrasado
            </span>
          )}
        </div>
      </div>

      <div className="mt-3 flex justify-between items-center">
        <div>
          <p className="text-xs text-gray-400">Prazo: {formatarData(pedido.dataEntrega)}</p>
          <p className="text-sm font-medium text-gray-700">
            R$ {pedido.valor.toFixed(2)}
          </p>
        </div>

        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
          {!pedido.entregue && onEntregar && (
            <button
              onClick={() => onEntregar(pedido.id)}
              className="text-xs bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600"
            >
              Entregar
            </button>
          )}
          {onEditar && (
            <button
              onClick={() => onEditar(pedido)}
              className="text-xs bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600"
            >
              Editar
            </button>
          )}
          {onDeletar && (
            <button
              onClick={() => onDeletar(pedido.id)}
              className="text-xs bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
            >
              Deletar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PedidoCard;