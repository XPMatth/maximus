import { useEffect } from 'react';

interface Props {
  mensagem: string;
  tipo: 'sucesso' | 'erro' | 'aviso';
  onFechar: () => void;
}

const Toast = ({ mensagem, tipo, onFechar }: Props) => {
  useEffect(() => {
    const timer = setTimeout(onFechar, 3000);
    return () => clearTimeout(timer);
  }, [onFechar]);

  const estilos = {
    sucesso: 'bg-green-500',
    erro: 'bg-red-500',
    aviso: 'bg-yellow-500',
  };

  const icones = {
    sucesso: '✅',
    erro: '❌',
    aviso: '⚠️',
  };

  return (
    <div className={`fixed bottom-6 right-6 ${estilos[tipo]} text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-3 z-50 animate-bounce`}>
      <span>{icones[tipo]}</span>
      <span className="font-medium">{mensagem}</span>
      <button onClick={onFechar} className="ml-2 hover:opacity-70">✕</button>
    </div>
  );
};

export default Toast;