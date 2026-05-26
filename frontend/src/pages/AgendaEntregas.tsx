import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PedidoCard from '../components/PedidoCard';
import PedidoModal from '../components/PedidoModal';
import Toast from '../components/Toast';
import { usePedidos } from '../hooks/usePedidos';
import { useAgenda } from '../hooks/useAgenda';
import { useToast } from '../hooks/useToast';
import { type Pedido } from '../types/Pedido';

const AgendaEntregas = () => {
  const navigate = useNavigate();
  const [dataSelecionada, setDataSelecionada] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [aba, setAba] = useState<'todos' | 'pereciveis' | 'naoPerecíveis'>('todos');
  const [pedidoSelecionado, setPedidoSelecionado] = useState<Pedido | null>(null);
  const { toast, mostrar, fechar } = useToast();

  const { pedidos, totalDia, loading, erro, sucesso, carregar, marcarEntregue, marcarDiaEntregue, deletar } = usePedidos(dataSelecionada);
  const { agenda, carregar: carregarAgenda } = useAgenda();

  useEffect(() => {
    carregar();
    carregarAgenda();
  }, [dataSelecionada]);

  useEffect(() => {
    if (erro) mostrar(erro, 'erro');
  }, [erro]);

  useEffect(() => {
    if (sucesso) mostrar(sucesso, 'sucesso');
  }, [sucesso]);

  const pedidosFiltrados = pedidos.filter((p) => {
    if (aba === 'pereciveis') return p.perecivel;
    if (aba === 'naoPerecíveis') return !p.perecivel;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto p-4">

        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Agenda de Entregas</h1>
          <button
            onClick={() => navigate('/cadastro')}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 font-medium"
          >
            + Novo Pedido
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow p-4 mb-4">
          <label className="text-sm font-medium text-gray-600">Data</label>
          <input
            type="date"
            value={dataSelecionada}
            onChange={(e) => setDataSelecionada(e.target.value)}
            className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="bg-blue-600 text-white rounded-2xl p-4 mb-4 flex justify-between items-center">
          <div>
            <p className="text-sm opacity-80">Total do dia</p>
            <p className="text-2xl font-bold">R$ {totalDia.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-80">{pedidos.length} pedidos</p>
            <button
              onClick={marcarDiaEntregue}
              className="mt-1 bg-white text-blue-600 px-3 py-1 rounded-lg text-sm font-medium hover:bg-blue-50"
            >
              Marcar todos entregues
            </button>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          {(['todos', 'pereciveis', 'naoPerecíveis'] as const).map((a) => (
            <button
              key={a}
              onClick={() => setAba(a)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
                aba === a
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {a === 'todos' ? 'Todos' : a === 'pereciveis' ? '🟡 Perecíveis' : '🔵 Não Perecíveis'}
            </button>
          ))}
        </div>

        {loading && <p className="text-center text-gray-500">Carregando...</p>}

        <div className="space-y-3">
          {pedidosFiltrados.map((pedido) => (
            <PedidoCard
              key={pedido.id}
              pedido={pedido}
              onClick={setPedidoSelecionado}
              onEntregar={marcarEntregue}
              onEditar={(p) => navigate('/cadastro', { state: { pedido: p } })}
              onDeletar={deletar}
            />
          ))}
          {!loading && pedidosFiltrados.length === 0 && (
            <p className="text-center text-gray-400 py-8">Nenhum pedido para este dia</p>
          )}
        </div>
      </div>

      <PedidoModal
        pedido={pedidoSelecionado}
        onFechar={() => setPedidoSelecionado(null)}
        onEntregar={marcarEntregue}
      />

      {toast && (
        <Toast
          mensagem={toast.mensagem}
          tipo={toast.tipo}
          onFechar={fechar}
        />
      )}
    </div>
  );
};

export default AgendaEntregas;