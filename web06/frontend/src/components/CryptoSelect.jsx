// src/components/CryptoSelect.jsx
import { useState, useContext } from 'react';
import { BalanceContext } from '../context/BalanceContext.jsx';

const CryptoSelect = ({ selected, onSelect }) => {
  const { cryptoInfo, supportedCryptos } = useContext(BalanceContext);
  const [isOpen, setIsOpen] = useState(false);

  const options = supportedCryptos.map((id) => cryptoInfo[id]);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-[98px] h-[42px] bg-gray-700 rounded flex items-center p-2 transform perspective-1000 hover:rotateY-12 transition-transform duration-300" // Adicionado 3D
      >
        <img src={`/icons/${cryptoInfo[selected.toLowerCase()]?.icon || 'usdt.svg'}`} alt={selected} className="w-[20px] h-[20px] mr-2" />
        {selected}
      </button>
      {isOpen && (
        <div className="absolute bg-gray-800 rounded shadow-md mt-1 z-10">
          {options.map((opt) => (
            <button
              key={opt.symbol}
              onClick={() => { onSelect(opt.symbol); setIsOpen(false); }}
              className="w-full flex items-center p-2 hover:bg-gray-700 transform perspective-1000 hover:rotateY-12 transition-transform duration-300" // Adicionado 3D
            >
              <img src={`/icons/${opt.icon}`} alt={opt.symbol} className="w-[20px] h-[20px] mr-2" />
              {opt.symbol}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CryptoSelect;