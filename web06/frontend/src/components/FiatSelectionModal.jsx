// src/components/FiatSelectionModal.jsx (Novo)
import { useContext } from 'react';
import { BalanceContext } from '../context/BalanceContext.jsx';

const FiatSelectionModal = ({ onClose }) => {
  const { setFiatCurrency } = useContext(BalanceContext);
  const availableFiats = ['USD', 'BRL', 'EUR']; // Adicione mais
  const fiatToFlag = {
    USD: 'us',
    BRL: 'br',
    EUR: 'eu',
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-gray-800 p-6 rounded text-white w-96">
        <h2 className="text-xl mb-4">Exibir em moeda</h2>
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-400">X</button>
        <div className="grid grid-cols-3 gap-4 mb-4">
          {availableFiats.map((fiat) => (
            <div
              key={fiat}
              onClick={() => {
                setFiatCurrency(fiat);
                onClose();
              }}
              className="flex flex-col items-center cursor-pointer hover:bg-gray-700 p-2 rounded"
            >
              <img
                src={`/flags/${fiatToFlag[fiat]}.png`}
                alt={fiat}
                className="w-12 h-8 mb-2"
              />
              <span>{fiat}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-400 text-sm">Selecione a moeda para exibir saldos convertidos.</p>
      </div>
    </div>
  );
};

export default FiatSelectionModal;