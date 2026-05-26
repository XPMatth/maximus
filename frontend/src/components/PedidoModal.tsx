import { type Pedido } from '../types/Pedido';

interface Props {
  pedido: Pedido | null;
  onFechar: () => void;
  onEntregar?: (id: number) => void;
}

const PedidoModal = ({ pedido, onFechar, onEntregar }: Props) => {
  if (!pedido) return null;

  const hoje = new Date().toISOString().split('T')[0];
  const atrasado = !pedido.entregue && pedido.dataEntrega < hoje;
  const diasAtraso = atrasado
    ? Math.floor(
        (new Date(hoje).getTime() - new Date(pedido.dataEntrega).getTime()) /
          (1000 * 60 * 60 * 24)
      )
    : 0;
  const desconto = pedido.perecivel ? 0.4 : 0.2;
  const valorFinal = atrasado
    ? Math.max(0, pedido.valor * (1 - diasAtraso * desconto))
    : pedido.valor;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-800">Detalhes do Pedido</h2>
          <button onClick={onFechar} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-xs text-gray-400">Destinatário</p>
            <p className="font-medium text-gray-800">{pedido.nomeDestinatario}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Endereço</p>
            <p className="font-medium text-gray-800">{pedido.enderecoDestinatario}</p>
          </div>
          <div className="flex gap-4">
            <div>
              <p className="text-xs text-gray-400">Tipo</p>
              <p className="font-medium">{pedido.perecivel ? '🟡 Perecível' : '🔵 Não Perecível'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Status</p>
              <p className="font-medium">{pedido.entregue ? '✅ Entregue' : atrasado ? '🔴 Atrasado' : '🟢 No prazo'}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div>
              <p className="text-xs text-gray-400">Cadastro</p>
              <p className="font-medium">{pedido.dataCadastro}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Prazo</p>
              <p className="font-medium">{pedido.dataEntrega}</p>
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <div className="flex justify-between">
              <span className="text-gray-500">Valor original</span>
              <span className="font-medium">R$ {pedido.valor.toFixed(2)}</span>
            </div>
            {atrasado && (
              <div className="flex justify-between text-red-500">
                <span>Desconto ({diasAtraso} dia(s) × {desconto * 100}%)</span>
                <span>- R$ {(pedido.valor - valorFinal).toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-gray-800 border-t mt-2 pt-2">
              <span>Valor final</span>
              <span>R$ {valorFinal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          {!pedido.entregue && onEntregar && (
            <button
              onClick={() => { onEntregar(pedido.id); onFechar(); }}
              className="flex-1 bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 font-medium"
            >
              Marcar como Entregue
            </button>
          )}
          <button
            onClick={onFechar}
            className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-xl hover:bg-gray-200 font-medium"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PedidoModal;