import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const ativo = (path: string) =>
    location.pathname === path
      ? 'bg-blue-600 text-white'
      : 'text-gray-600 hover:bg-gray-100';

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex items-center justify-between">
      <span className="text-xl font-bold text-blue-600">🚚 Oli Entregas</span>
      <div className="flex gap-2">
        <button
          onClick={() => navigate('/cadastro')}
          className={`px-4 py-2 rounded-lg font-medium transition ${ativo('/cadastro')}`}
        >
          Cadastro
        </button>
        <button
          onClick={() => navigate('/agenda')}
          className={`px-4 py-2 rounded-lg font-medium transition ${ativo('/agenda')}`}
        >
          Agenda
        </button>
        <button
          onClick={() => navigate('/rotas')}
          className={`px-4 py-2 rounded-lg font-medium transition ${ativo('/rotas')}`}
        >
          Rotas
        </button>
      </div>
      <button
        onClick={() => {
          localStorage.removeItem('token');
          navigate('/login');
        }}
        className="text-red-500 hover:text-red-700 font-medium"
      >
        Sair
      </button>
    </nav>
  );
};

export default Navbar;