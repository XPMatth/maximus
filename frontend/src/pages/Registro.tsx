import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRegistro } from '../hooks/useRegistro';

const Registro = () => {
  const navigate = useNavigate();
  const { registrar, loading, erro } = useRegistro();
  const [form, setForm] = useState({ username: '', password: '', confirmarSenha: '' });

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <span className="text-4xl">🚚</span>
          <h1 className="text-2xl font-bold text-gray-800 mt-2">Criar Conta</h1>
          <p className="text-gray-500 text-sm">Oli Entregas</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600 font-medium">Usuário</label>
            <input
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Mínimo 3 caracteres"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 font-medium">Senha</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Mínimo 8 caracteres"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 font-medium">Confirmar Senha</label>
            <input
              type="password"
              value={form.confirmarSenha}
              onChange={(e) => setForm({ ...form, confirmarSenha: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Repita a senha"
              onKeyDown={(e) => e.key === 'Enter' && registrar(form.username, form.password, form.confirmarSenha)}
            />
          </div>

          {erro && <p className="text-red-500 text-sm text-center">{erro}</p>}

          <button
            onClick={() => registrar(form.username, form.password, form.confirmarSenha)}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 font-medium disabled:opacity-50"
          >
            {loading ? 'Criando conta...' : 'Criar Conta'}
          </button>

          <button
            onClick={() => navigate('/login')}
            className="w-full text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Já tem conta? Faça login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Registro;