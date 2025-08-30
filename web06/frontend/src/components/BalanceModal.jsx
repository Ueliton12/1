// src/components/BalanceModal.jsx
import { useContext, useState } from 'react';
import { BalanceContext } from '../context/BalanceContext.jsx';
import { motion } from 'framer-motion'; // Para animações
import { FaSearch } from 'react-icons/fa';
import FiatSelectionModal from './FiatSelectionModal.jsx';

const BalanceModal = ({ onMouseEnter, onMouseLeave }) => {
  const {
    balances,
    cryptoInfo,
    exchangeRates,
    fiatCurrency,
    hideZero,
    setHideZero,
    refreshBalance, // Não usado aqui, mas disponível
  } = useContext(BalanceContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFiatOpen, setIsFiatOpen] = useState(false);

  const filteredCryptos = Object.keys(balances).filter((id) => {
    const info = cryptoInfo[id];
    if (!info) return false;
    const bal = balances[id];
    if (hideZero && bal === 0) return false;
    if (
      searchQuery &&
      !info.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !info.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    return true;
  });

  const fiatToFlag = {
    USD: 'us',
    BRL: 'br',
    EUR: 'eu',
    // Adicione mais conforme necessário
  };

  return (
    <div
      className="absolute top-full right-0 bg-gray-800 p-6 rounded shadow-lg z-50 w-96 text-white"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <h2 className="text-xl mb-4">Detalhes do Saldo</h2>
      
      {/* Barra de pesquisa */}
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Buscar cripto"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full p-2 bg-gray-700 rounded pl-10"
        />
        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
      </div>
      
      {/* Lista de cryptos com animação */}
      <div className="mb-4 max-h-60 overflow-y-auto">
        {filteredCryptos.map((id) => {
          const info = cryptoInfo[id];
          const cryptoBal = balances[id];
          const rate = exchangeRates[id]?.[fiatCurrency.toLowerCase()] || 1;
          const fiatBal = cryptoBal * rate;
          return (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center space-x-2 mb-2"
            >
              <img
                src={`/icons/${info.icon}`}
                alt={info.symbol}
                className="w-5 h-5"
              />
              <span>{info.symbol}: {cryptoBal.toFixed(4)}</span>
              <span className="text-gray-400">({fiatCurrency} {fiatBal.toFixed(2)})</span>
            </motion.div>
          );
        })}
        {filteredCryptos.length === 0 && <p className="text-center text-gray-400">Nenhuma cripto encontrada.</p>}
      </div>
      
      {/* Opções com efeito 3D */}
      <div className="border-t border-gray-700 pt-4">
        <div className="flex justify-between items-center mb-2">
          <span>Ocultar 0 Saldos</span>
          <label className="relative inline-flex items-center cursor-pointer transform perspective-1000 hover:rotateX-12 transition-transform duration-300">
            <input
              type="checkbox"
              checked={hideZero}
              onChange={() => setHideZero(!hideZero)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          </label>
        </div>
        <div className="flex justify-between items-center">
          <span>Exibição em Fiat</span>
          <button onClick={() => setIsFiatOpen(true)} className="flex items-center space-x-2 transform perspective-1000 hover:rotateY-12 transition-transform duration-300">
            <img
              src={`/flags/${fiatToFlag[fiatCurrency]}.png`}
              alt={fiatCurrency}
              className="w-6 h-4"
            />
            <span>{fiatCurrency}</span>
          </button>
        </div>
      </div>
      
      {isFiatOpen && <FiatSelectionModal onClose={() => setIsFiatOpen(false)} />}
    </div>
  );
};

export default BalanceModal;