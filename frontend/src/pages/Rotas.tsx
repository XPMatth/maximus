import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import PedidoCard from '../components/PedidoCard';
import { useRotas } from '../hooks/useRotas';
import { usePedidos } from '../hooks/usePedidos';

const Rotas = () => {
  const [dataSelecionada] = useState(
    new Date().toISOString().split('T')[0]
  );

  const { rotas, loading, erro, carregar, abrirMaps } = useRotas(dataSelecionada);
  const { marcarEntregue } = usePedidos(dataSelecionada);

  useEffect(() => {
    carregar();
  }, []);

  const entregues = rotas.filter((r) => r.entregue);
  const pendentes = rotas.filter((r) => !r.entregue);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Rotas do Dia</h1>

        {/* Resumo */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-2xl shadow p-4 text-center">
            <p className="text-3xl font-bold text-blue-600">{pendentes.length}</p>
            <p className="text-sm text-gray-500">Pendentes</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-4 text-center">
            <p className="text-3xl font-bold text-green-600">{entregues.length}</p>
            <p className="text-sm text-gray-500">Entregues</p>
          </div>
        </div>

        {loading && <p className="text-center text-gray-500">Carregando...</p>}
        {erro && <p className="text-center text-red-500">{erro}</p>}

        {/* Pendentes */}
        {pendentes.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">
              📦 Pendentes
            </h2>
            <div className="space-y-3">
              {pendentes.map((pedido) => (
                <div key={pedido.id}>
                  <PedidoCard
                    pedido={pedido}
                    onEntregar={async (id) => {
                      await marcarEntregue(id);
                      carregar();
                    }}
                  />
                  <button
                    onClick={() => abrirMaps(pedido.enderecoDestinatario)}
                    className="w-full mt-1 py-2 bg-blue-50 text-blue-600 rounded-xl text-sm font-medium hover:bg-blue-100 flex items-center justify-center gap-2"
                  >
                    🗺️ Abrir no Maps
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Entregues */}
        {entregues.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-3">
              ✅ Entregues
            </h2>
            <div className="space-y-3">
              {entregues.map((pedido) => (
                <PedidoCard key={pedido.id} pedido={pedido} />
              ))}
            </div>
          </div>
        )}

        {!loading && rotas.length === 0 && (
          <p className="text-center text-gray-400 py-8">
            Nenhuma entrega programada para hoje
          </p>
        )}
      </div>
    </div>
  );
};

export default Rotas;