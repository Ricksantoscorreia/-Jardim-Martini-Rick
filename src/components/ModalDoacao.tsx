import { useState } from 'react';

interface ModalDoacaoProps {
  onClose: () => void;
  onContinue: () => void;
}

export default function ModalDoacao({ onClose, onContinue }: ModalDoacaoProps) {
  const [valorSelecionado, setValorSelecionado] = useState(0);
  const [valorCustomizado, setValorCustomizado] = useState('');

  const valores = [10, 25, 50, 100, 200];

  const handleContinue = () => {
    const valor = valorCustomizado ? parseFloat(valorCustomizado) : valorSelecionado;
    if (valor > 0) {
      onContinue();
    } else {
      alert('Por favor, selecione um valor para doar');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-5" onClick={onClose}>
      <div
        className="bg-white rounded-3xl p-10 max-w-2xl w-full shadow-2xl animate-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Faça sua Doação</h2>
          <button onClick={onClose} className="text-3xl text-gray-400 hover:text-gray-600">
            ×
          </button>
        </div>

        <p className="text-gray-600 mb-8">Escolha o valor que deseja doar</p>

        <div className="grid grid-cols-5 gap-3 mb-8">
          {valores.map((valor) => (
            <button
              key={valor}
              onClick={() => {
                setValorSelecionado(valor);
                setValorCustomizado('');
              }}
              className={`py-3 rounded-lg font-bold transition ${
                valorSelecionado === valor && !valorCustomizado
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              R$ {valor}
            </button>
          ))}
        </div>

        <div className="mb-8">
          <label className="block font-semibold text-gray-800 mb-2">Ou digite outro valor:</label>
          <input
            type="number"
            min="1"
            placeholder="R$ 0,00"
            value={valorCustomizado}
            onChange={(e) => {
              setValorCustomizado(e.target.value);
              setValorSelecionado(0);
            }}
            className="w-full p-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
          />
        </div>

        <div>
          <h3 className="font-bold text-gray-800 mb-4">Escolha a forma de pagamento:</h3>
          <div className="space-y-3">
            <button
              onClick={handleContinue}
              className="w-full flex items-center justify-center gap-3 p-4 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition"
            >
              <span className="text-2xl">🔐</span> PIX
            </button>
            <button
              onClick={() => alert('Funcionalidade em desenvolvimento. Use PIX!')}
              className="w-full flex items-center justify-center gap-3 p-4 bg-gray-300 text-gray-600 rounded-lg font-bold cursor-not-allowed"
            >
              <span className="text-2xl">💳</span> Cartão de Crédito
            </button>
            <button
              onClick={() => alert('Funcionalidade em desenvolvimento. Use PIX!')}
              className="w-full flex items-center justify-center gap-3 p-4 bg-gray-300 text-gray-600 rounded-lg font-bold cursor-not-allowed"
            >
              <span className="text-2xl">🅿️</span> PayPal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}