import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { usePedidos } from '../hooks/usePedidos';
import { type Pedido, type PedidoDTO } from '../types/Pedido';

const hoje = new Date().toISOString().split('T')[0];

const CadastroPedido = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const pedidoEditar = location.state?.pedido as Pedido | undefined;

  const { cadastrar, editar, loading, erro } = usePedidos(hoje);

  const [form, setForm] = useState<PedidoDTO>({
    nomeDestinatario: '',
    enderecoDestinatario: '',
    perecivel: false,
    valor: 0,
  });

  useEffect(() => {
    if (pedidoEditar) {
      setForm({
        nomeDestinatario: pedidoEditar.nomeDestinatario,
        enderecoDestinatario: pedidoEditar.enderecoDestinatario,
        perecivel: pedidoEditar.perecivel,
        valor: pedidoEditar.valor,
      });
    }
  }, [pedidoEditar]);

  const handleSubmit = async () => {
    const sucesso = pedidoEditar
      ? await editar(pedidoEditar.id, form)
      : await cadastrar(form);
    if (sucesso) navigate('/agenda');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-lg mx-auto p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          {pedidoEditar ? 'Editar Pedido' : 'Novo Pedido'}
        </h1>

        <div className="bg-white rounded-2xl shadow p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-600">
              Nome do Destinatário
            </label>
            <input
              type="text"
              value={form.nomeDestinatario}
              onChange={(e) => setForm({ ...form, nomeDestinatario: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Ex: João da Silva"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Endereço do Destinatário
            </label>
            <input
              type="text"
              value={form.enderecoDestinatario}
              onChange={(e) => setForm({ ...form, enderecoDestinatario: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Ex: Rua das Flores, 123 - Zona Rural"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Valor da Entrega</label>
            <input
              type="number"
              value={form.valor}
              onChange={(e) => setForm({ ...form, valor: parseFloat(e.target.value) })}
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="0.00"
              min={0}
              step={0.01}
            />
          </div>

          {/* Alimento perecível/não perecivel */}
          <div>
            <label className="text-sm font-medium text-gray-600">Tipo do Produto</label>
            <div className="flex gap-3 mt-2">
              <button
                onClick={() => setForm({ ...form, perecivel: false })}
                className={`flex-1 py-3 rounded-xl border-2 font-medium transition ${
                  !form.perecivel
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-500'
                }`}
              >
                🔵 Não Perecível
                <p className="text-xs font-normal mt-1">Prazo de 3 dias</p>
              </button>
              <button
                onClick={() => setForm({ ...form, perecivel: true })}
                className={`flex-1 py-3 rounded-xl border-2 font-medium transition ${
                  form.perecivel
                    ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                    : 'border-gray-200 text-gray-500'
                }`}
              >
                🟡 Perecível
                <p className="text-xs font-normal mt-1">Prazo de 2 dias</p>
              </button>
            </div>
          </div>

          {erro && <p className="text-red-500 text-sm">{erro}</p>}

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => navigate('/agenda')}
              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 font-medium"
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 font-medium disabled:opacity-50"
            >
              {loading ? 'Salvando...' : pedidoEditar ? 'Salvar Alterações' : 'Cadastrar Pedido'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CadastroPedido;