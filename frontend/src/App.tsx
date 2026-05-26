import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import CadastroPedido from './pages/CadastroPedido';
import AgendaEntregas from './pages/AgendaEntregas';
import Rotas from './pages/Rotas';
import Registro from './pages/Registro';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<CadastroPedido />} />
        <Route path="/agenda" element={<AgendaEntregas />} />
        <Route path="/rotas" element={<Rotas />} />
        <Route path="*" element={<Navigate to="/login" />} />
        <Route path="/registro" element={<Registro />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;