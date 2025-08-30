// src/components/ProfileModal.jsx
import { useContext, useEffect, useState } from 'react';
import api from '../config/axios.js';
import { AuthContext } from '../context/AuthContext.jsx';
import { BalanceContext } from '../context/BalanceContext.jsx';

const ProfileModal = ({ onClose }) => {
  const { isAuthenticated } = useContext(AuthContext);
  const { balances, refreshBalance } = useContext(BalanceContext);
  const [user, setUser] = useState({ username: '', createdAt: new Date() });
  const [stats, setStats] = useState({ totalDeposited: 0, totalInvested: 0, totalWithdraw: 0, totalTips: 3.10, totalChuvas: 0, totalCoindrops: 16.99 }); // Placebos + calc

  useEffect(() => {
    if (isAuthenticated) {
      const fetchUser = async () => {
        const res = await api.get('/auth/me');
        setUser(res.data);
      };
      const fetchStats = async () => {
        const res = await api.get('/wallet/transactions'); // Assuma endpoint novo para soma
        const deposited = res.data.filter(tx => tx.type === 'deposit').reduce((sum, tx) => sum + tx.amount, 0);
        setStats({ ...stats, totalDeposited: deposited, totalInvested: 0, totalWithdraw: 0 }); // Atualize com reais
      };
      fetchUser();
      fetchStats();
    }
  }, [isAuthenticated]);

  const daysRegistered = Math.floor((new Date() - new Date(user.createdAt)) / (1000 * 60 * 60 * 24));

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-gray-900 p-6 rounded text-white w-96">
        <h2 className="text-xl mb-4">Perfil</h2>
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-400 transform perspective-1000 hover:rotateY-12 transition-transform duration-300">X</button>
        <div className="flex items-center mb-4">
          <img src="/avatar-placeholder.jpg" alt="Avatar" className="w-16 h-16 rounded-full mr-4" /> {/* Use user avatar */}
          <div>
            <p className="text-lg font-bold">{user.username}</p>
            <p className="text-sm text-gray-400">Usuário registrado a {daysRegistered} dias</p>
          </div>
        </div>
        <hr className="border-gray-700 mb-4" />
        <h3 className="text-lg mb-2">Estatísticas</h3>
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-gray-800 p-2 rounded text-center transform perspective-1000 hover:rotateX-12 transition-transform duration-300">
            <p>Total Depositado</p>
            <p className="font-bold">${stats.totalDeposited.toFixed(2)}</p>
          </div>
          <div className="bg-gray-800 p-2 rounded text-center transform perspective-1000 hover:rotateX-12 transition-transform duration-300">
            <p>Total Investidos</p>
            <p className="font-bold">${stats.totalInvested.toFixed(2)}</p>
          </div>
          <div className="bg-gray-800 p-2 rounded text-center transform perspective-1000 hover:rotateX-12 transition-transform duration-300">
            <p>Total em Saque</p>
            <p className="font-bold">${stats.totalWithdraw.toFixed(2)}</p>
          </div>
        </div>
        <h3 className="text-lg mb-2">Atividade</h3>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-gray-800 p-2 rounded text-center transform perspective-1000 hover:rotateX-12 transition-transform duration-300">
            <p>Total de Tips</p>
            <p className="font-bold">${stats.totalTips.toFixed(2)}</p>
          </div>
          <div className="bg-gray-800 p-2 rounded text-center transform perspective-1000 hover:rotateX-12 transition-transform duration-300">
            <p>Total de Chuvas</p>
            <p className="font-bold">${stats.totalChuvas.toFixed(2)}</p>
          </div>
          <div className="bg-gray-800 p-2 rounded text-center transform perspective-1000 hover:rotateX-12 transition-transform duration-300">
            <p>Total Coindrops</p>
            <p className="font-bold">${stats.totalCoindrops.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;