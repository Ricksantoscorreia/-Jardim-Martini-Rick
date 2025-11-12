import { useState, useEffect } from 'react';

interface ModalPixProps {
  onClose: () => void;
  onConfirm: (valor: number, causa: string) => void;
}

export default function ModalPix({ onClose, onConfirm }: ModalPixProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [valor] = useState(Math.random() * 1000); // Simulação

  const handleConfirm = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onConfirm(valor, 'banheiros');
      onClose();
    }, 2000);
  };

  const copiarChavePix = () => {
    navigator.clipboard.writeText('123.456.789-00');
    alert('Chave PIX copiada!');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-5" onClick={onClose}>
      <div
        className="bg-white rounded-3xl p-10 max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Pagamento via PIX</h2>
          <button onClick={onClose} className="text-3xl text-gray-400 hover:text-gray-600">
            ×
          </button>
        </div>

        <p className="text-gray-600 mb-6 text-center">Escaneie o QR Code ou copie a chave PIX</p>

        <div className="bg-gray-100 p-6 rounded-xl mb-6 text-center">
          <svg viewBox="0 0 200 200" width="200" height="200" className="mx-auto">
            <rect width="200" height="200" fill="white" />
            <rect x="20" y="20" width="50" height="50" fill="black" />
            <rect x="130" y="20" width="50" height="50" fill="black" />
            <rect x="20" y="130" width="50" height="50" fill="black" />
            <rect x="30" y="30" width="30" height="30" fill="white" />
            <rect x="140" y="30" width="30" height="30" fill="white" />
            <rect x="30" y="140" width="30" height="30" fill="white" />
            <rect x="90" y="40" width="20" height="20" fill="black" />
            <rect x="100" y="70" width="30" height="30" fill="black" />
            <rect x="140" y="90" width="20" height="40" fill="black" />
            <rect x="80" y="130" width="40" height="20" fill="black" />
            <rect x="130" y="140" width="30" height="30" fill="black" />
          </svg>
        </div>

        <div className="mb-6">
          <p className="font-bold text-gray-800 mb-2">Chave PIX (CPF):</p>
          <div className="flex gap-2">
            <code className="flex-1 bg-gray-100 p-3 rounded-lg text-sm text-gray-800 font-mono break-all">
              123.456.789-00
            </code>
            <button
              onClick={copiarChavePix}
              className="bg-blue-500 text-white px-4 rounded-lg font-bold hover:bg-blue-600"
            >
              Copiar
            </button>
          </div>
        </div>

        <div className="mb-6 text-center">
          <p className="text-gray-600">
            <strong>Valor:</strong> R$ {valor.toFixed(2).replace('.', ',')}
          </p>
        </div>

        <p className="text-sm text-gray-600 text-center mb-6">
          Após realizar o pagamento, clique em Confirmar Doação
        </p>

        {showSuccess && (
          <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg text-center font-bold">
            ✓ Doação confirmada!
          </div>
        )}

        <button
          onClick={handleConfirm}
          className="w-full bg-green-500 text-white py-4 rounded-lg font-bold hover:bg-green-600 transition"
        >
          Confirmar Doação
        </button>
      </div>
    </div>
  );
}