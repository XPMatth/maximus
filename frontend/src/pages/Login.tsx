import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const navigate = useNavigate();
  const { login, loading, erro } = useAuth();
  const [form, setForm] = useState({ username: '', password: '' });

  const handleSubmit = async () => {
    const sucesso = await login(form);
    if (sucesso) navigate('/agenda');
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <span className="text-4xl">🚚</span>
          <h1 className="text-2xl font-bold #1A365D mt-2">Oli Entregas</h1>
          <p className="#1A365D text-sm">Sistema de gestão de entregas</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600 font-medium">Usuário</label>
            <input
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Digite seu usuário"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 font-medium">Senha</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Digite sua senha"
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            />
          </div>

          {erro && (
            <p className="text-red-500 text-sm text-center">{erro}</p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 font-medium disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>

          <button
            onClick={() => navigate('/registro')}
            className="w-full text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Não tem conta? Cadastre-se
        </button>
        </div>
      </div>
    </div>
  );
};

export default Login;