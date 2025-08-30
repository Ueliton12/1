// src/components/NetworkSelect.jsx
import { useState } from 'react';

const NetworkSelect = ({ crypto, selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Opções por crypto (expanda)
  const networks = {
    USDT: [
      { name: 'Tron (TRC20)', avatar: '/icons/tron.svg' },
      { name: 'BNB Smart Chain (BEP20)', avatar: '/icons/bnb.svg' },
    ],
    BTC: [{ name: 'Bitcoin Network', avatar: '/icons/btc.svg' }],
    // Adicione mais
  };

  const options = networks[crypto] || [];

  return (
    <div className="relative w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-gray-700 rounded flex items-center p-2"
      >
        <img src={options.find((opt) => opt.name === selected)?.avatar || '/icons/bnb.svg'} alt={selected} className="w-[20px] h-[20px] mr-2" />
        {selected}
      </button>
      {isOpen && (
        <div className="absolute bg-gray-800 rounded shadow-md mt-1 z-10 w-full">
          {options.map((opt) => (
            <button
              key={opt.name}
              onClick={() => { onSelect(opt.name); setIsOpen(false); }}
              className="w-full flex items-center p-2 hover:bg-gray-700"
            >
              <img src={opt.avatar} alt={opt.name} className="w-[20px] h-[20px] mr-2" />
              {opt.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default NetworkSelect;