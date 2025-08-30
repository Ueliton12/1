// src/context/BalanceContext.jsx
import { createContext, useState, useEffect, useContext } from 'react';
import api from '../config/axios.js';
import { AuthContext } from './AuthContext.jsx';

export const BalanceContext = createContext();

export const BalanceProvider = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);
  const [balance, setBalance] = useState(0); // Compatibilidade (USDT)
  const [balances, setBalances] = useState({}); // Múltiplas cryptos
  const [hideZero, setHideZeroInternal] = useState(false);
  const [fiatCurrency, setFiatCurrencyInternal] = useState('USD');
  const [exchangeRates, setExchangeRates] = useState({});

  const supportedCryptos = ['tether', 'bitcoin', 'bitcoin-cash', 'ethereum', 'binancecoin', 'litecoin'];
  const cryptoInfo = {
    tether: { symbol: 'USDT', name: 'Tether', icon: 'usdt.svg' },
    bitcoin: { symbol: 'BTC', name: 'Bitcoin', icon: 'btc.svg' },
    'bitcoin-cash': { symbol: 'BCH', name: 'Bitcoin Cash', icon: 'bch.svg' },
    ethereum: { symbol: 'ETH', name: 'Ethereum', icon: 'eth.svg' },
    binancecoin: { symbol: 'BNB', name: 'BNB', icon: 'bnb.svg' },
    litecoin: { symbol: 'LTC', name: 'Litecoin', icon: 'ltc.svg' },
  };

  // Mapeamento de chaves backend (minúsculas) para IDs CoinGecko
  const backendKeyToId = {
    btc: 'bitcoin',
    bch: 'bitcoin-cash',
    usdt: 'tether',
    bnb: 'binancecoin',
    ltc: 'litecoin',
    eth: 'ethereum',
  };

  // Fetch preferências
  useEffect(() => {
    if (isAuthenticated) {
      const fetchPreferences = async () => {
        try {
          const res = await api.get('/auth/preferences');
          setHideZeroInternal(res.data.hideZeroBalances ?? false);
          setFiatCurrencyInternal(res.data.fiatCurrency ?? 'USD');
        } catch (err) {
          console.error('Erro ao fetch preferências:', err);
        }
      };
      fetchPreferences();
    }
  }, [isAuthenticated]);

  // Fetch taxas
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${supportedCryptos.join(',')}&vs_currencies=${fiatCurrency.toLowerCase()}`
        );
        setExchangeRates(await response.json());
      } catch (err) {
        console.error('Erro ao fetch taxas:', err);
      }
    };
    if (isAuthenticated) fetchRates();
  }, [fiatCurrency, isAuthenticated]);

  // Refresh saldos com remapeamento
  const refreshBalance = async () => {
    if (isAuthenticated) {
      try {
        const res = await api.get('/balance');
        const { balances: fetchedBalances, hideZeroBalances, fiatCurrency: userFiat } = res.data;
        
        // Remapear chaves backend para IDs CoinGecko
        const remappedBalances = {};
        Object.keys(fetchedBalances).forEach((key) => {
          const id = backendKeyToId[key.toLowerCase()];
          if (id) {
            remappedBalances[id] = fetchedBalances[key];
          }
        });

        setBalance(remappedBalances.tether || 0); // Compatibilidade com USDT
        setBalances(remappedBalances || {});
        setHideZeroInternal(hideZeroBalances ?? false);
        setFiatCurrencyInternal(userFiat ?? 'USD');
      } catch (err) {
        console.error('Erro ao fetch saldo:', err);
        setBalance(0);
        setBalances({});
      }
    }
  };

  useEffect(() => {
    refreshBalance();
  }, [isAuthenticated]);

  // Update preferências
  const updatePreferences = async (prefs) => {
    if (isAuthenticated) {
      try {
        const res = await api.post('/auth/preferences', prefs);
        setHideZeroInternal(res.data.preferences.hideZeroBalances);
        setFiatCurrencyInternal(res.data.preferences.fiatCurrency);
        refreshBalance(); // Atualiza o saldo após mudar preferências
      } catch (err) {
        console.error('Erro ao update preferências:', err);
      }
    }
  };

  // Setters que atualizam preferências
  const setHideZero = (val) => {
    setHideZeroInternal(val);
    updatePreferences({ hideZeroBalances: val, fiatCurrency });
  };

  const setFiatCurrency = (val) => {
    setFiatCurrencyInternal(val);
    updatePreferences({ hideZeroBalances: hideZero, fiatCurrency: val });
  };

  return (
    <BalanceContext.Provider
      value={{
        balance,
        balances,
        refreshBalance,
        hideZero,
        setHideZero,
        fiatCurrency,
        setFiatCurrency,
        exchangeRates,
        cryptoInfo,
        supportedCryptos,
      }}
    >
      {children}
    </BalanceContext.Provider>
  );
};