// src/components/WalletModal.jsx
import { useState, useContext } from 'react';
import api from '../config/axios.js';
import { BalanceContext } from '../context/BalanceContext.jsx';
import { AuthContext } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';
import CryptoSelect from './CryptoSelect.jsx'; // Novo componente
import NetworkSelect from './NetworkSelect.jsx'; // Novo componente

const WalletModal = ({ onClose }) => {
  const { refreshBalance, balances } = useContext(BalanceContext);
  const { isAuthenticated } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('Depósito');
  const [depositType, setDepositType] = useState(null); // Para sub-opções de depósito

  // Estados para Exchange
  const [sendCrypto, setSendCrypto] = useState('USDT');
  const [sendAmount, setSendAmount] = useState('');
  const [receiveCrypto, setReceiveCrypto] = useState('BTC');
  const [agreedTerms, setAgreedTerms] = useState(false);

  // Estados para Retirar
  const [withdrawCrypto, setWithdrawCrypto] = useState('USDT');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawNetwork, setWithdrawNetwork] = useState('BNB Smart Chain (BEP20)');
  const [withdrawAddress, setWithdrawAddress] = useState('');

  // Estados para Gorjetas
  const [tipUsername, setTipUsername] = useState('');
  const [tipCrypto, setTipCrypto] = useState('USDT');
  const [tipAmount, setTipAmount] = useState('');
  const [tipPublic, setTipPublic] = useState(false);

  if (!isAuthenticated) {
    onClose();
    return null;
  }

  const handleMax = (crypto, setAmount) => {
    const key = crypto.toLowerCase();
    setAmount(balances[key] || 0);
  };

  const parseAmount = (value) => parseFloat(value.replace(',', '.')) || 0;

  const handleExchange = async () => {
    if (!agreedTerms) return toast.error('Aceite os termos');
    const amount = parseAmount(sendAmount);
    if (amount <= 0 || amount > (balances[sendCrypto.toLowerCase()] || 0)) return toast.error('Saldo insuficiente');
    try {
      await api.post('/wallet/exchange', { from: sendCrypto, to: receiveCrypto, amount });
      toast.success('Troca realizada com sucesso');
      refreshBalance();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Troca negada, saldo insuficiente');
    }
  };

  const handleWithdraw = async () => {
    const amount = parseAmount(withdrawAmount);
    if (amount < 10 || amount > (balances[withdrawCrypto.toLowerCase()] || 0)) return toast.error('Valor inválido (mínimo 10 USD)');
    try {
      await api.post('/wallet/withdraw', { amount, address: withdrawAddress, crypto: withdrawCrypto, network: withdrawNetwork });
      toast.success('Solicitação de saque criada com sucesso');
      refreshBalance();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Solicitação negada, saldo insuficiente');
    }
  };

  const handleTip = async () => {
    const amount = parseAmount(tipAmount);
    if (amount <= 0 || amount > (balances[tipCrypto.toLowerCase()] || 0)) return toast.error('Saldo insuficiente');
    try {
      await api.post('/wallet/tip', { toUsername: tipUsername, amount, crypto: tipCrypto, isPublic: tipPublic });
      toast.success(`Gorjeta enviada com sucesso para ${tipUsername}`);
      refreshBalance();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Gorjeta negada, saldo insuficiente ou usuário não existe');
    }
  };

  const tabs = ['Depósito', 'Exchange', 'Retirar', 'Enviar gorjetas'];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-gray-800 rounded text-white w-[690px] h-[420px] flex flex-row md:flex-row flex-col overflow-hidden">
        {/* Barra lateral (desktop) ou tabs topo (mobile) */}
        <div className="w-[202px] h-[420px] bg-gray-900 p-4 flex flex-col md:block hidden">
          <h2 className="text-xl font-bold mb-4">CARTEIRA</h2>
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left py-2 ${activeTab === tab ? 'bg-red-600' : 'hover:bg-gray-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>
        {/* Tabs mobile */}
        <div className="md:hidden flex bg-gray-900">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 ${activeTab === tab ? 'bg-red-600' : 'hover:bg-gray-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>
        {/* Área de formulários */}
        <div className="w-[488px] h-[420px] p-6 overflow-y-auto">
          {activeTab === 'Depósito' && (
            <div>
              <h3 className="text-lg font-bold mb-2">Depósito</h3>
              {/* Adicione o conteúdo de depósito aqui se necessário */}
            </div>
          )}
          {activeTab === 'Exchange' && (
            <div>
              <h3 className="text-lg font-bold mb-2">Exchange</h3>
              <div className="mb-2">
                <label>Você envia</label>
                <div className="flex items-center">
                  <CryptoSelect selected={sendCrypto} onSelect={setSendCrypto} />
                  <input
                    type="text"
                    value={sendAmount}
                    onChange={(e) => setSendAmount(e.target.value.replace(/[^0-9.,]/g, ''))}
                    className="ml-2 p-2 bg-gray-700 rounded flex-1"
                  />
                  <button onClick={() => handleMax(sendCrypto, setSendAmount)} className="ml-2 bg-gray-600 p-2 rounded">Máx</button>
                </div>
              </div>
              <div className="mb-2">
                <label>Você recebe</label>
                <div className="flex items-center">
                  <CryptoSelect selected={receiveCrypto} onSelect={setReceiveCrypto} />
                  <input
                    type="text"
                    value={sendAmount}
                    onChange={(e) => setSendAmount(e.target.value)}
                    className="ml-2 p-2 bg-gray-700 rounded flex-1"
                  />
                </div>
              </div>
              <label className="mb-2">
                <input type="checkbox" checked={agreedTerms} onChange={(e) => setAgreedTerms(e.target.checked)} />
                Eu li e concordo com os <a href="/terms" className="text-blue-500 underline">Termos e Condições</a>
              </label>
              <button
                onClick={handleExchange}
                className="w-full bg-red-500 text-white p-2 rounded"
              >
                Trocar
              </button>
            </div>
          )}
          {activeTab === 'Retirar' && (
            <div>
              <h3 className="text-lg font-bold mb-2">Retirar</h3>
              <div className="mb-2">
                <label>Você Saca</label>
                <div className="flex items-center">
                  <CryptoSelect selected={withdrawCrypto} onSelect={setWithdrawCrypto} />
                  <input
                    type="text"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value.replace(/[^0-9.,]/g, ''))}
                    className="ml-2 p-2 bg-gray-700 rounded flex-1"
                  />
                  <button onClick={() => handleMax(withdrawCrypto, setWithdrawAmount)} className="ml-2 bg-gray-600 p-2 rounded">Máx</button>
                </div>
              </div>
              <p className="text-sm mb-2">Valor mínimo de retirada: 10 USD</p>
              <div className="mb-2">
                <label>Rede</label>
                <NetworkSelect crypto={withdrawCrypto} selected={withdrawNetwork} onSelect={setWithdrawNetwork} />
              </div>
              <input
                type="text"
                placeholder="Endereço"
                value={withdrawAddress}
                onChange={(e) => setWithdrawAddress(e.target.value)}
                className="w-full p-2 bg-gray-700 rounded mb-2"
              />
              <button
                onClick={handleWithdraw}
                className="w-full bg-red-500 text-white p-2 rounded"
              >
                Retirar
              </button>
              <p className="text-sm mt-2">Taxa de transação: 5%</p>
            </div>
          )}
          {activeTab === 'Enviar gorjetas' && (
            <div>
              <h3 className="text-lg font-bold mb-2">Enviar gorjetas</h3>
              <input
                type="text"
                placeholder="Nome de usuário"
                value={tipUsername}
                onChange={(e) => setTipUsername(e.target.value)}
                className="w-full p-2 bg-gray-700 rounded mb-2"
              />
              <div className="flex items-center mb-2">
                <CryptoSelect selected={tipCrypto} onSelect={setTipCrypto} />
                <input
                  type="text"
                  value={tipAmount}
                  onChange={(e) => setTipAmount(e.target.value.replace(/[^0-9.,]/g, ''))}
                  className="ml-2 p-2 bg-gray-700 rounded flex-1"
                />
                <button onClick={() => handleMax(tipCrypto, setTipAmount)} className="ml-2 bg-gray-600 p-2 rounded">Máx</button>
              </div>
              <label className="mb-2">
                <input type="checkbox" checked={tipPublic} onChange={(e) => setTipPublic(e.target.checked)} />
                Torne a gorjeta pública (ela aparecerá no chat)
              </label>
              <button
                onClick={handleTip}
                className="w-full bg-red-500 text-white p-2 rounded"
              >
                Enviar gorjetas
              </button>
            </div>
          )}
        </div>
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-400">X</button>
      </div>
    </div>
  );
};

export default WalletModal;